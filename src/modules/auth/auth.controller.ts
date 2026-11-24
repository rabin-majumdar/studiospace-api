import { Request, Response } from "express";
import { asyncHandler } from "../../utils/asyncHandler";
import { ApiError } from "../../utils/ApiError";
import * as authService from "./auth.service";

export const createSession = asyncHandler(async (req: Request, res: Response) => {
    const user = await authService.fetchBetterAuthUser(req.headers.cookie ?? "");
    const token = authService.signToken(user);
    res
        .cookie(authService.COOKIE_NAME, token, authService.cookieOptions)
        .json({ success: true, message: "Session started", data: user });
});

export const getMe = (req: Request, res: Response) => {
    if (!req.user) throw new ApiError(401, "Unauthorized: please log in");
    res.json({ success: true, data: req.user });
};

export const logout = (_req: Request, res: Response) => {
    const { maxAge, ...clearOptions } = authService.cookieOptions;
    res
        .clearCookie(authService.COOKIE_NAME, clearOptions)
        .json({ success: true, message: "Logged out successfully" });
};