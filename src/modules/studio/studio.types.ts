import { ObjectId } from "mongodb";

export const STUDIO_CATEGORIES = [
    "Photo Studio",
    "Film Stage",
    "Podcast Lounge",
    "Music Suite",
    "Workshop",
] as const;

export type StudioCategory = (typeof STUDIO_CATEGORIES)[number];

export interface Studio {
    _id?: ObjectId;
    title: string;
    category: StudioCategory;
    hourlyRate: number;
    securityDeposit: number;
    maxCapacity: number;
    location: string;
    imageUrl: string;
    gallery: string[];
    amenities: string[];
    description: string;
    ownerEmail: string;
    ownerName: string;
    ownerPhoto?: string;
    rating: number;
    reviewCount: number;
    createdAt: Date;
    updatedAt: Date;
}