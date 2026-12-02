import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { connectDB } from "./config/db";
import { env } from "./config/env";
import { errorHandler, notFound } from "./middlewares/errorHandler";
import authRoutes from "./modules/auth/auth.routes";
import studioRoutes from "./modules/studio/studio.routes";
import bookingRoutes from "./modules/booking/booking.routes";
import { asyncHandler } from "./utils/asyncHandler";

const app = express();

app.use(cors({ origin: env.clientUrl, credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.get("/", (_req, res) => {
    res.json({ success: true, message: "StudioSpace API is running" });
});

app.use(
    "/api",
    asyncHandler(async (_req, _res, next) => {
        await connectDB();
        next();
    })
);

app.use("/api/auth", authRoutes);
app.use("/api/studios", studioRoutes);
app.use("/api/bookings", bookingRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;