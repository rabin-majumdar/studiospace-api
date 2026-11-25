import { Request, Response } from "express";
import { asyncHandler } from "../../utils/asyncHandler";
import { currentUser } from "../../utils/currentUser";
import * as bookingService from "./booking.service";
import {
    availabilityQuerySchema,
    createBookingSchema,
    updateStatusSchema,
} from "./booking.validation";

export const createBooking = asyncHandler(async (req: Request, res: Response) => {
    const input = createBookingSchema.parse(req.body);
    const data = await bookingService.createBooking(currentUser(req), input);
    res.status(201).json({ success: true, message: "Booking request sent", data });
});

export const getMyBookings = asyncHandler(async (req: Request, res: Response) => {
    const data = await bookingService.listBookingsByBooker(currentUser(req).email);
    res.json({ success: true, data });
});

export const getHostBookings = asyncHandler(async (req: Request, res: Response) => {
    const data = await bookingService.listBookingsByHost(currentUser(req).email);
    res.json({ success: true, data });
});

export const getAvailability = asyncHandler(async (req: Request, res: Response) => {
    const { studioId, date } = availabilityQuerySchema.parse(req.query);
    const data = await bookingService.getAvailability(studioId, date);
    res.json({ success: true, data });
});

export const cancelBooking = asyncHandler(async (req: Request, res: Response) => {
    const data = await bookingService.cancelBooking(String(req.params.id), currentUser(req).email);
    res.json({ success: true, message: "Booking cancelled", data });
});

export const updateBookingStatus = asyncHandler(async (req: Request, res: Response) => {
    const { status } = updateStatusSchema.parse(req.body);
    const data = await bookingService.updateStatusByHost(
        String(req.params.id),
        currentUser(req).email,
        status
    );
    res.json({ success: true, message: `Booking ${status.toLowerCase()}`, data });
});