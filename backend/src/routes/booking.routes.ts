import { Router } from "express";

import BookingController
  from "../controller/booking.controller.js";

import AuthMiddleware
  from "../middleware/auth.middleware.js";

const router = Router();


// Guest booking
router.post(
  "/",
  BookingController.create
);


// Organizer bookings
router.get(
  "/my",
  AuthMiddleware.authenticate,
  BookingController.getMyBookings
);

router.post("/recover", BookingController.recoverPaidPasses);

router.get("/:id/receipt", BookingController.getPaidReceipt);

router.patch(
  "/:id/check-in",
  AuthMiddleware.authenticate,
  BookingController.toggleCheckIn
);

router.patch(
  "/:id/confirm",
  AuthMiddleware.authenticate,
  BookingController.confirm
);

router.delete(
  "/:id",
  AuthMiddleware.authenticate,
  BookingController.delete
);

export default router;