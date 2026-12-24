import type { Request, Response } from "express";
import { validationCreateBooking } from "./booking.validation";
import { bookingService } from "./booking.service";
import sendResponse from "../../utils/sendResponse";
import { validateEventId } from "../event/event.validation";

const createBooking = async (req: Request, res: Response) => {
  const payload = validationCreateBooking(req.body);
  const booking = await bookingService.createBookingIntoDB(
    payload,
    req.user!.id,
  );

  sendResponse(res, {
    statusCode: 201,
    message: "Tickets booked successfully",
    data: booking,
  });
};

const getMyBookings = async (req: Request, res: Response) => {
  const bookings = await bookingService.getMyBookingsFromDB(req.user!.id);

  sendResponse(res, {
    statusCode: 200,
    message: "Bookings retrieved successfully",
    data: bookings,
  });
};

const cancelBooking = async (req: Request, res: Response) => {
  const id = validateEventId(req.params.id);
  const booking = await bookingService.cancelBookingIntoDB(id, req.user!.id);

  sendResponse(res, {
    statusCode: 200,
    message: "Booking cancelled successfully",
    data: booking,
  });
};

export const bookingController = {
  createBooking,
  getMyBookings,
  cancelBooking,
};
