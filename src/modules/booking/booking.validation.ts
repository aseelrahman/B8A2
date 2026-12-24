import type { TErrorDetail } from "../../utils/AppError";
import AppError from "../../utils/AppError";
import type { TBooking } from "./booking.interface";

export const validationCreateBooking = (body: any): TBooking => {
  const { event_id, tickets_booked } = body ?? {};

  const errors: TErrorDetail[] = [];

  if (!Number.isInteger(event_id) || event_id < 1 || event_id > 2147483647) {
    errors.push({
      field: "event_id",
      message: "Valid event_id is required",
    });
  }

  if (!Number.isInteger(tickets_booked) || tickets_booked < 1) {
    errors.push({ field: "tickets_booked", message: "Must be at least 1" });
  }

  if (errors.length) {
    throw new AppError(400, "Validation Error", errors);
  }
  return { event_id, tickets_booked };
};
