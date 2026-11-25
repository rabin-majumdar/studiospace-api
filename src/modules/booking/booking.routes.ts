import { Router } from "express";
import { verifyToken } from "../../middlewares/verifyToken";
import * as controller from "./booking.controller";

const router = Router();

router.get("/availability", controller.getAvailability);
router.get("/mine", verifyToken, controller.getMyBookings);
router.get("/host", verifyToken, controller.getHostBookings);
router.post("/", verifyToken, controller.createBooking);
router.patch("/:id/cancel", verifyToken, controller.cancelBooking);
router.patch("/:id/status", verifyToken, controller.updateBookingStatus);

export default router;