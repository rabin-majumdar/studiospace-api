import { Filter, ObjectId } from "mongodb";
import { getDB } from "../../config/db";
import { ApiError } from "../../utils/ApiError";
import { AuthUser } from "../auth/auth.types";
import { Studio } from "../studio/studio.types";
import { Booking, BookingStatus } from "./booking.types";
import { CreateBookingInput } from "./booking.validation";

const bookings = () => getDB().collection<Booking>("bookings");
const studios = () => getDB().collection<Studio>("studios");

const MIN_DURATION_MINUTES = 60;

const TRANSITIONS: Record<BookingStatus, BookingStatus[]> = {
    Pending: ["Confirmed", "Cancelled"],
    Confirmed: ["Completed", "Cancelled"],
    Completed: [],
    Cancelled: [],
};

const toObjectId = (id: string, label = "id"): ObjectId => {
    if (!ObjectId.isValid(id)) throw new ApiError(400, `Invalid ${label}`);
    return new ObjectId(id);
};

const toMinutes = (time: string): number => {
    const [hours, minutes] = time.split(":").map(Number);
    return hours * 60 + minutes;
};

const isRealDate = (date: string): boolean => {
    const parsed = new Date(`${date}T00:00:00Z`);
    return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === date;
};

const todayString = () => new Date().toISOString().slice(0, 10);

const findConfirmedConflict = (
    studioId: ObjectId,
    date: string,
    startMinutes: number,
    endMinutes: number,
    excludeId?: ObjectId
) => {
    const filter: Filter<Booking> = {
        studioId,
        date,
        status: "Confirmed",
        startMinutes: { $lt: endMinutes },
        endMinutes: { $gt: startMinutes },
    };
    if (excludeId) filter._id = { $ne: excludeId };
    return bookings().findOne(filter);
};

const conflictMessage = (conflict: Booking) =>
    `This time overlaps a confirmed booking (${conflict.startTime} - ${conflict.endTime}). Please choose another slot.`;

export const createBooking = async (user: AuthUser, input: CreateBookingInput) => {
    if (!isRealDate(input.date)) throw new ApiError(400, "Invalid booking date");
    if (input.date < todayString()) throw new ApiError(400, "You cannot book a date in the past");

    const startMinutes = toMinutes(input.startTime);
    const endMinutes = toMinutes(input.endTime);
    if (endMinutes <= startMinutes) throw new ApiError(400, "End time must be after start time");
    if (endMinutes - startMinutes < MIN_DURATION_MINUTES) {
        throw new ApiError(400, "Minimum booking duration is 1 hour");
    }

    const studioId = toObjectId(input.studioId, "studio id");
    const studio = await studios().findOne({ _id: studioId });
    if (!studio) throw new ApiError(404, "Studio not found");
    if (studio.ownerEmail === user.email) {
        throw new ApiError(400, "You cannot book your own studio");
    }
    if (input.guests > studio.maxCapacity) {
        throw new ApiError(400, `This studio allows at most ${studio.maxCapacity} guests`);
    }

    const conflict = await findConfirmedConflict(studioId, input.date, startMinutes, endMinutes);
    if (conflict) throw new ApiError(409, conflictMessage(conflict));

    const hours = (endMinutes - startMinutes) / 60;
    const now = new Date();
    const doc: Booking = {
        studioId,
        studioTitle: studio.title,
        studioImage: studio.imageUrl,
        studioLocation: studio.location,
        hostEmail: studio.ownerEmail,
        bookerEmail: user.email,
        bookerName: user.name,
        date: input.date,
        startTime: input.startTime,
        endTime: input.endTime,
        startMinutes,
        endMinutes,
        hours,
        hourlyRate: studio.hourlyRate,
        totalPrice: Math.round(hours * studio.hourlyRate * 100) / 100,
        securityDeposit: studio.securityDeposit,
        guests: input.guests,
        ...(input.note ? { note: input.note } : {}),
        status: "Pending",
        createdAt: now,
        updatedAt: now,
    };

    const result = await bookings().insertOne(doc);
    return { ...doc, _id: result.insertedId };
};

export const listBookingsByBooker = (email: string) =>
    bookings().find({ bookerEmail: email }).sort({ createdAt: -1 }).toArray();

export const listBookingsByHost = (email: string) =>
    bookings().find({ hostEmail: email }).sort({ createdAt: -1 }).toArray();

export const getAvailability = async (studioId: string, date: string) => {
    const id = toObjectId(studioId, "studio id");
    const slots = await bookings()
        .find({ studioId: id, date, status: "Confirmed" })
        .project({ _id: 0, startTime: 1, endTime: 1 })
        .sort({ startMinutes: 1 })
        .toArray();
    return slots;
};

export const cancelBooking = async (id: string, bookerEmail: string) => {
    const updated = await bookings().findOneAndUpdate(
        { _id: toObjectId(id, "booking id"), bookerEmail, status: "Pending" },
        { $set: { status: "Cancelled", updatedAt: new Date() } },
        { returnDocument: "after" }
    );
    if (!updated) throw new ApiError(404, "Booking not found or it can no longer be cancelled");
    return updated;
};

export const updateStatusByHost = async (
    id: string,
    hostEmail: string,
    status: BookingStatus
) => {
    const bookingId = toObjectId(id, "booking id");
    const booking = await bookings().findOne({ _id: bookingId, hostEmail });
    if (!booking) throw new ApiError(404, "Booking not found for your studios");

    if (!TRANSITIONS[booking.status].includes(status)) {
        throw new ApiError(409, `A ${booking.status} booking cannot be changed to ${status}`);
    }

    if (status === "Confirmed") {
        const conflict = await findConfirmedConflict(
            booking.studioId,
            booking.date,
            booking.startMinutes,
            booking.endMinutes,
            bookingId
        );
        if (conflict) throw new ApiError(409, conflictMessage(conflict));
    }

    const updated = await bookings().findOneAndUpdate(
        { _id: bookingId, hostEmail, status: booking.status },
        { $set: { status, updatedAt: new Date() } },
        { returnDocument: "after" }
    );
    if (!updated) throw new ApiError(409, "Booking was changed by someone else. Please refresh.");
    return updated;
};