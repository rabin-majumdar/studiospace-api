import { ObjectId } from "mongodb";

export const BOOKING_STATUSES = ["Pending", "Confirmed", "Completed", "Cancelled"] as const;

export type BookingStatus = (typeof BOOKING_STATUSES)[number];

export interface Booking {
    _id?: ObjectId;
    studioId: ObjectId;
    studioTitle: string;
    studioImage: string;
    studioLocation: string;
    hostEmail: string;
    bookerEmail: string;
    bookerName: string;
    date: string;
    startTime: string;
    endTime: string;
    startMinutes: number;
    endMinutes: number;
    hours: number;
    hourlyRate: number;
    totalPrice: number;
    securityDeposit: number;
    guests: number;
    note?: string;
    status: BookingStatus;
    createdAt: Date;
    updatedAt: Date;
}