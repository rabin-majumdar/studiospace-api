import { Request, Response } from "express";
import { asyncHandler } from "../../utils/asyncHandler";
import { ApiError } from "../../utils/ApiError";
import * as studioService from "./studio.service";
import { createStudioSchema, listQuerySchema, updateStudioSchema } from "./studio.validation";

const requireOwnerEmail = (req: Request): string => {
    const email = req.query.ownerEmail;
    if (typeof email !== "string" || !email) throw new ApiError(400, "ownerEmail is required");
    return email;
};

export const getStudios = asyncHandler(async (req: Request, res: Response) => {
    const query = listQuerySchema.parse(req.query);
    const { data, meta } = await studioService.listStudios(query);
    res.json({ success: true, data, meta });
});

export const getMyStudios = asyncHandler(async (req: Request, res: Response) => {
    const data = await studioService.listStudiosByOwner(requireOwnerEmail(req));
    res.json({ success: true, data });
});

export const getStudio = asyncHandler(async (req: Request, res: Response) => {
    const data = await studioService.getStudioById(String(req.params.id));
    res.json({ success: true, data });
});

export const createStudio = asyncHandler(async (req: Request, res: Response) => {
    const input = createStudioSchema.parse(req.body);
    const data = await studioService.createStudio(input);
    res.status(201).json({ success: true, message: "Studio created successfully", data });
});

export const updateStudio = asyncHandler(async (req: Request, res: Response) => {
    const changes = updateStudioSchema.parse(req.body);
    const data = await studioService.updateStudio(
        String(req.params.id),
        requireOwnerEmail(req),
        changes
    );
    res.json({ success: true, message: "Studio updated successfully", data });
});

export const deleteStudio = asyncHandler(async (req: Request, res: Response) => {
    await studioService.deleteStudio(String(req.params.id), requireOwnerEmail(req));
    res.json({ success: true, message: "Studio deleted successfully" });
});