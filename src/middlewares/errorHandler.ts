import { NextFunction, Request, Response } from "express";
import { ApiError } from "../utils/ApiError";

export const notFound = (req: Request, res: Response) => {
    res.status(404).json({ success: false, message: `Route not found: ${req.originalUrl}` });
};

export const errorHandler = (
    err: Error,
    _req: Request,
    res: Response,
    _next: NextFunction
) => {
    const statusCode = err instanceof ApiError ? err.statusCode : 500;
    res.status(statusCode).json({
        success: false,
        message: err.message || "Internal server error",
    });
};