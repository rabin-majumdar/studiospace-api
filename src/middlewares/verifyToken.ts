import { NextFunction, Request, Response } from "express";
import { COOKIE_NAME, verifyJwt } from "../modules/auth/auth.service";
import { ApiError } from "../utils/ApiError";

export const verifyToken = (req: Request, _res: Response, next: NextFunction) => {
    const token = req.cookies?.[COOKIE_NAME];
    if (!token) return next(new ApiError(401, "Unauthorized: please log in"));

    try {
        req.user = verifyJwt(token);
        next();
    } catch {
        next(new ApiError(401, "Unauthorized: invalid or expired token"));
    }
};