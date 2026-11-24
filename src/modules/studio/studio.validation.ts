import { z } from "zod";
import { STUDIO_CATEGORIES } from "./studio.types";

const studioFields = z.object({
    title: z.string().trim().min(3, "Title must be at least 3 characters").max(100),
    category: z.enum(STUDIO_CATEGORIES),
    hourlyRate: z.coerce.number().positive("Hourly rate must be greater than 0"),
    securityDeposit: z.coerce.number().min(0, "Deposit cannot be negative"),
    maxCapacity: z.coerce.number().int().positive("Capacity must be at least 1"),
    location: z.string().trim().min(3, "Location is required"),
    imageUrl: z.string().url("Image URL must be a valid URL"),
    gallery: z.array(z.string().url()).max(8).default([]),
    amenities: z.array(z.string().trim().min(1)).min(1, "Add at least one amenity"),
    description: z.string().trim().min(20, "Overview must be at least 20 characters"),
});

export const createStudioSchema = studioFields.extend({
    ownerEmail: z.string().email(),
    ownerName: z.string().trim().min(1),
    ownerPhoto: z.string().url().optional(),
});

export const updateStudioSchema = studioFields.partial();

export const listQuerySchema = z.object({
    category: z.enum(STUDIO_CATEGORIES).optional(),
    search: z.string().trim().optional(),
    minPrice: z.coerce.number().min(0).optional(),
    maxPrice: z.coerce.number().min(0).optional(),
    sort: z.enum(["newest", "price_asc", "price_desc", "rating"]).default("newest"),
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(50).default(12),
});

export type ListQuery = z.infer<typeof listQuerySchema>;