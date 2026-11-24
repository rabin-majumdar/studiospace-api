import { Request, Response } from "express";
import { asyncHandler } from "../../utils/asyncHandler";
import { ApiError } from "../../utils/ApiError";
import * as studioService from "./studio.service";
import { createStudioSchema, listQuerySchema, updateStudioSchema } from "./studio.validation";

const currentUser = (req: Request) => {
    if (!req.user) throw new ApiError(401, "Unauthorized: please log in");
    return req.user;
};

export const getStudios = asyncHandler(async (req: Request, res: Response) => {
    const query = listQuerySchema.parse(req.query);
    const { data, meta } = await studioService.listStudios(query);
    res.json({ success: true, data, meta });
});

export const getMyStudios = asyncHandler(async (req: Request, res: Response) => {
    const data = await studioService.listStudiosByOwner(currentUser(req).email);
    res.json({ success: true, data });
});

export const getStudio = asyncHandler(async (req: Request, res: Response) => {
    const data = await studioService.getStudioById(String(req.params.id));
    res.json({ success: true, data });
});

export const createStudio = asyncHandler(async (req: Request, res: Response) => {
    const user = currentUser(req);
    const input = createStudioSchema.parse(req.body);
    const data = await studioService.createStudio({
        ...input,
        ownerEmail: user.email,
        ownerName: user.name,
        ...(user.photo ? { ownerPhoto: user.photo } : {}),
    });
    res.status(201).json({ success: true, message: "Studio created successfully", data });
});

export const updateStudio = asyncHandler(async (req: Request, res: Response) => {
    const changes = updateStudioSchema.parse(req.body);
    const data = await studioService.updateStudio(
        String(req.params.id),
        currentUser(req).email,
        changes
    );
    res.json({ success: true, message: "Studio updated successfully", data });
});

export const deleteStudio = asyncHandler(async (req: Request, res: Response) => {
    await studioService.deleteStudio(String(req.params.id), currentUser(req).email);
    res.json({ success: true, message: "Studio deleted successfully" });
});