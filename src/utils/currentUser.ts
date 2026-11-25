import { Request } from "express";
import { AuthUser } from "../modules/auth/auth.types";
import { ApiError } from "./ApiError";

export const currentUser = (req: Request): AuthUser => {
    if (!req.user) throw new ApiError(401, "Unauthorized: please log in");
    return req.user;
};