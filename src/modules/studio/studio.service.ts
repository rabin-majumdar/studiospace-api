import { Filter, ObjectId, Sort } from "mongodb";
import { getDB } from "../../config/db";
import { ApiError } from "../../utils/ApiError";
import { Studio } from "./studio.types";
import { ListQuery } from "./studio.validation";

const studios = () => getDB().collection<Studio>("studios");

const toObjectId = (id: string): ObjectId => {
    if (!ObjectId.isValid(id)) throw new ApiError(400, "Invalid studio id");
    return new ObjectId(id);
};

const escapeRegex = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const SORTS: Record<ListQuery["sort"], Sort> = {
    newest: { createdAt: -1 },
    price_asc: { hourlyRate: 1 },
    price_desc: { hourlyRate: -1 },
    rating: { rating: -1, createdAt: -1 },
};

export const listStudios = async (query: ListQuery) => {
    const filter: Filter<Studio> = {};

    if (query.category) filter.category = query.category;

    if (query.search) {
        const regex = new RegExp(escapeRegex(query.search), "i");
        filter.$or = [{ title: regex }, { location: regex }];
    }

    if (query.minPrice !== undefined || query.maxPrice !== undefined) {
        const price: { $gte?: number; $lte?: number } = {};
        if (query.minPrice !== undefined) price.$gte = query.minPrice;
        if (query.maxPrice !== undefined) price.$lte = query.maxPrice;
        filter.hourlyRate = price;
    }

    const skip = (query.page - 1) * query.limit;

    const [data, total] = await Promise.all([
        studios().find(filter).sort(SORTS[query.sort]).skip(skip).limit(query.limit).toArray(),
        studios().countDocuments(filter),
    ]);

    return {
        data,
        meta: {
            total,
            page: query.page,
            limit: query.limit,
            totalPages: Math.ceil(total / query.limit),
        },
    };
};

export const getStudioById = async (id: string) => {
    const studio = await studios().findOne({ _id: toObjectId(id) });
    if (!studio) throw new ApiError(404, "Studio not found");
    return studio;
};

export const listStudiosByOwner = (ownerEmail: string) =>
    studios().find({ ownerEmail }).sort({ createdAt: -1 }).toArray();

export const createStudio = async (
    input: Omit<Studio, "_id" | "rating" | "reviewCount" | "createdAt" | "updatedAt">
) => {
    const now = new Date();
    const doc: Studio = { ...input, rating: 0, reviewCount: 0, createdAt: now, updatedAt: now };
    const result = await studios().insertOne(doc);
    return { ...doc, _id: result.insertedId };
};

export const updateStudio = async (id: string, ownerEmail: string, changes: Partial<Studio>) => {
    const updated = await studios().findOneAndUpdate(
        { _id: toObjectId(id), ownerEmail },
        { $set: { ...changes, updatedAt: new Date() } },
        { returnDocument: "after" }
    );
    if (!updated) throw new ApiError(404, "Studio not found or you do not own this listing");
    return updated;
};

export const deleteStudio = async (id: string, ownerEmail: string) => {
    const result = await studios().deleteOne({ _id: toObjectId(id), ownerEmail });
    if (result.deletedCount === 0) {
        throw new ApiError(404, "Studio not found or you do not own this listing");
    }
};