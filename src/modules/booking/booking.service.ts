import { pool } from "../../config/db";
import AppError from "../../utils/AppError";
import type { TBooking } from "./booking.interface";

const createBookingIntoDB = async (payload: TBooking, userId: number) => {
  const { event_id, tickets_booked } = payload;
  const found = await pool.query(
    `
        SELECT * FROM events WHERE id =$1
        `,
    [event_id],
  );
  const event = found.rows[0];

  if (!event) {
    throw new AppError(404, "Event not found");
  }
  if (event.organizer_id === userId) {
    throw new AppError(403, "You cannot book your own event");
  }
  if (event.date <= new Date()) {
    throw new AppError(400, "Event has already passed");
  }

  const totalPrice = Number(event.price) * tickets_booked;

  const updated = await pool.query(
    `
        UPDATE events
        SET available_seats = available_seats - $1, updated_at = NOW()
        WHERE id = $2 AND available_seats >= $1
        RETURNING id
        `,
    [tickets_booked, event_id],
  );

  if (!updated.rows.length) {
    throw new AppError(400, "Insufficient available seats for this event");
  }

  const result = await pool.query(
    `
        INSERT INTO bookings(event_id, attendee_id, tickets_booked, total_price)
        VALUES ($1, $2, $3, $4)
        RETURNING *
        `,
    [event_id, userId, tickets_booked, totalPrice.toFixed(2)],
  );
  return result.rows[0];
};

const getMyBookingsFromDB = async (userId: number) => {
  const result = await pool.query(
    `
        SELECT b.id,
        json_build_object('id', e.id, 'title', e.title, 'date', e.date, 'location', e.location) as event,
        b.tickets_booked, b.total_price, b.status, b.created_at
        FROM bookings b
        JOIN events e ON e.id = b.event_id
        WHERE b.attendee_id = $1
        ORDER BY b.created_at DESC
        `,
    [userId],
  );

  return result.rows.map((booking) => ({
    ...booking,
    event: { ...booking.event, date: new Date(booking.event.date) },
  }));
};

const cancelBookingIntoDB = async (id: number, userId: number) => {
  const found = await pool.query(
    `
            SELECT b.attendee_id, b.status, e.date AS event_date
            FROM bookings b
            JOIN events e ON e.id = b.event_id
            WHERE b.id = $1
        `,
    [id],
  );
  const booking = found.rows[0];

  if (!booking) {
    throw new AppError(404, "Booking not found");
  }
  if (booking.attendee_id !== userId) {
    throw new AppError(403, "Forbidden");
  }
  if (booking.status === "cancelled") {
    throw new AppError(409, "Booking is already cancelled");
  }
  if (booking.event_date <= new Date()) {
    throw new AppError(400, "Event has already passed");
  }

  const result = await pool.query(
    `
        UPDATE bookings
        SET status = 'cancelled', updated_at = NOW()
        WHERE id = $1 AND status = 'confirmed'
        RETURNING *
        `,
    [id],
  );
  const cancelled = result.rows[0];

  if (!cancelled) {
    throw new AppError(409, "Booking is already cancelled");
  }

  await pool.query(
    `
        UPDATE events
        SET available_seats = available_seats + $1, updated_at = NOW()
        WHERE id = $2
        `,
    [cancelled.tickets_booked, cancelled.event_id],
  );

  return cancelled;
};

export const bookingService = {
  createBookingIntoDB,
  getMyBookingsFromDB,
  cancelBookingIntoDB,
};
