import type { Request, Response } from "express";
import { validationCreateBooking } from "./booking.validation";
import { bookingService } from "./booking.service";
import sendResponse from "../../utils/sendResponse";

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

export const bookingController = { createBooking };
