import type {
  Request,
  Response,
} from "express";

import BookingService
  from "../services/booking.service.js";

class BookingController {

  async create(
    req: Request,
    res: Response
  ) {

    try {

      const booking =
        await BookingService.createBooking(
          req.body
        );

      return res.status(201).json({
        message:
          "Booking created successfully",

        data: booking,
      });

    } catch (error) {

      console.error(error);

      return res.status(400).json({
        message:
          error instanceof Error
            ? error.message
            : "Failed to create booking",
      });
    }
  }
  async getMyBookings(
  req: Request,
  res: Response
) {
  try {

    const userId =
      (req as any).userId;

    const bookings =
      await BookingService.getMyBookings(
        userId
      );

    return res.status(200).json({
      data: bookings,
    });

  } catch (error) {

    return res.status(400).json({
      message:
        error instanceof Error
          ? error.message
          : "Failed to get bookings",
    });
  }

  }

  async toggleCheckIn(req: Request, res: Response) {
    try {
      const bookingId = req.params.id;
      const userId = (req as any).userId as string;

      if (typeof bookingId !== "string") {
        return res.status(400).json({ message: "A valid booking ID is required" });
      }

      const booking = await BookingService.toggleCheckIn(bookingId, userId);
      return res.status(200).json({ data: booking });
    } catch (error) {
      return res.status(400).json({
        message: error instanceof Error ? error.message : "Failed to update booking",
      });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const bookingId = req.params.id;
      const userId = (req as any).userId as string;
      if (typeof bookingId !== "string") {
        return res.status(400).json({ message: "A valid booking ID is required" });
      }
      await BookingService.deleteBooking(bookingId, userId);
      return res.status(200).json({ message: "Booking deleted successfully" });
    } catch (error) {
      return res.status(400).json({
        message: error instanceof Error ? error.message : "Failed to delete booking",
      });
    }
  }

  async getPaidReceipt(req: Request, res: Response) {
    try {
      const bookingId = req.params.id;
      if (typeof bookingId !== "string") {
        return res.status(400).json({ message: "A valid booking ID is required" });
      }

      const attendeeEmail = typeof req.query.email === "string" ? req.query.email : undefined;
      const booking = await BookingService.getPaidReceipt(bookingId, attendeeEmail);
      if (!booking) return res.status(404).json({ message: "Paid pass not found" });

      return res.status(200).json({ data: booking });
    } catch {
      return res.status(500).json({ message: "Unable to load paid pass" });
    }
  }

  async recoverPaidPasses(req: Request, res: Response) {
    const email = req.body?.email;
    const phone = req.body?.phone;
    if (typeof email !== "string" || typeof phone !== "string" || !email.trim() || !phone.trim()) {
      return res.status(400).json({ message: "Email and phone are required" });
    }

    const bookings = await BookingService.getPaidPassesByContact(email, phone);
    return res.status(200).json({ data: bookings });
  }

  async confirm(req: Request, res: Response) {
    try {
      const bookingId = req.params.id;
      const userId = (req as any).userId as string;
      if (typeof bookingId !== "string") {
        return res.status(400).json({ message: "A valid booking ID is required" });
      }
      const booking = await BookingService.confirmBooking(bookingId, userId);
      return res.status(200).json({ data: booking });
    } catch (error) {
      return res.status(400).json({
        message: error instanceof Error ? error.message : "Failed to confirm booking",
      });
    }
  }
}

export default new BookingController();