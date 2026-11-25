import { z } from "zod";

const timeRegex = /^([01]\d|2[0-3]):[0-5]\d$/;
const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

export const createBookingSchema = z.object({
    studioId: z.string().min(1, "Studio is required"),
    date: z.string().regex(dateRegex, "Date must be in YYYY-MM-DD format"),
    startTime: z.string().regex(timeRegex, "Start time must be in HH:mm format"),
    endTime: z.string().regex(timeRegex, "End time must be in HH:mm format"),
    guests: z.coerce.number().int().positive("Guests must be at least 1").default(1),
    note: z.string().trim().max(500, "Note can be at most 500 characters").optional(),
});

export const availabilityQuerySchema = z.object({
    studioId: z.string().min(1, "studioId is required"),
    date: z.string().regex(dateRegex, "Date must be in YYYY-MM-DD format"),
});

export const updateStatusSchema = z.object({
    status: z.enum(["Confirmed", "Completed", "Cancelled"]),
});

export type CreateBookingInput = z.infer<typeof createBookingSchema>;