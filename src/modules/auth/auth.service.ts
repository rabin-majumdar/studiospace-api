import jwt from "jsonwebtoken";
import { env } from "../../config/env";
import { ApiError } from "../../utils/ApiError";
import { AuthUser } from "./auth.types";

export const COOKIE_NAME = "studiospace_token";

export const cookieOptions = {
    httpOnly: true,
    secure: env.nodeEnv === "production",
    sameSite: "lax" as const,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: "/",
};

export const signToken = (user: AuthUser): string =>
    jwt.sign(user, env.jwtSecret, { expiresIn: "7d" });

export const verifyJwt = (token: string): AuthUser => {
    const decoded = jwt.verify(token, env.jwtSecret);
    if (typeof decoded === "string" || typeof decoded.email !== "string") {
        throw new ApiError(401, "Invalid token");
    }
    return {
        email: decoded.email,
        name: typeof decoded.name === "string" ? decoded.name : "",
        photo: typeof decoded.photo === "string" ? decoded.photo : undefined,
    };
};

export const fetchBetterAuthUser = async (cookieHeader: string): Promise<AuthUser> => {
    if (!cookieHeader) throw new ApiError(401, "Not authenticated");

    const response = await fetch(`${env.clientUrl}/api/auth/get-session`, {
        headers: { cookie: cookieHeader },
    });
    if (!response.ok) throw new ApiError(401, "Not authenticated");

    const session = (await response.json()) as {
        user?: { email?: string; name?: string; image?: string | null };
    } | null;

    if (!session?.user?.email) throw new ApiError(401, "Not authenticated");

    return {
        email: session.user.email,
        name: session.user.name ?? "",
        photo: session.user.image ?? undefined,
    };
};