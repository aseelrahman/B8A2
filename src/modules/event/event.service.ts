import { pool } from "../../config/db";
import AppError from "../../utils/AppError";
import type { TEvent } from "./event.interface";

const createEventIntoDB = async (payload: TEvent, organizerId: number) => {
  const { title, description, category, date, location, total_seats, price } =
    payload;

  const result = await pool.query(
    `
        INSERT INTO events(title, description, category, date, location, total_seats, available_seats, price, organizer_id)
        VALUES ($1, $2, $3, $4, $5, $6, $6, $7, $8)
        RETURNING *    
        `,
    [
      title,
      description,
      category,
      date,
      location,
      total_seats,
      price,
      organizerId,
    ],
  );

  return result.rows[0];
};

const getAllEventsFromDB = async (search: string) => {
  const result = await pool.query(
    `
        SELECT * FROM events
        WHERE title ILIKE $1 OR description ILIKE $1
        ORDER BY created_at DESC
        `,
    [`%${search}%`],
  );
  return result.rows;
};

const getSingleEventFromDB = async (id: number) => {
  const result = await pool.query(
    `
        SELECT e.id, e.title, e.description, e.category, e.date, e.location, e.total_seats, e.available_seats, e.price, e.organizer_id,
        json_build_object('id', u.id, 'name', u.name, 'email', u.email) AS organizer,
        e.created_at, e.updated_at
        FROM events e
        JOIN users u ON u.id = e.organizer_id
        WHERE e.id = $1
        `,
    [id],
  );

  if (!result.rows.length) {
    throw new AppError(404, "Event not found");
  }

  return result.rows[0];
};

const updateEventIntoDB = async (
  id: number,
  userId: number,
  payload: Partial<TEvent>,
) => {
  const { title, description, category, date, location, total_seats, price } =
    payload;

  const found = await pool.query(
    `
        SELECT * FROM events WHERE id = $1    
        `,
    [id],
  );
  const event = found.rows[0];

  if (!event) {
    throw new AppError(404, "Event not found");
  }
  if (event.organizer_id !== userId) {
    throw new AppError(403, "Forbidden");
  }

  const result = await pool.query(
    `
        UPDATE events
        SET title = COALESCE($1, title),
        description = COALESCE($2, description),
        category = COALESCE($3, category),
        date = COALESCE($4, date),
        location = COALESCE($5, location),
        total_seats = COALESCE($6, total_seats),
        available_seats = available_seats + COALESCE($6, total_seats) - total_seats,
        price = COALESCE($7, price),
        updated_at = NOW()
        WHERE id =$8
        AND available_seats + COALESCE($6, total_seats) - total_seats >= 0
        RETURNING *
        `,
    [title, description, category, date, location, total_seats, price, id],
  );

  if (!result.rows.length) {
    throw new AppError(400, "Total seats cannot be less than tickets sold");
  }

  return result.rows[0];
};

const deleteEventFromDB = async (id: number, userId: number) => {
  const found = await pool.query(
    `
        SELECT * FROM events WHERE id = $1
        `,
    [id],
  );

  const event = found.rows[0];

  if (!event) {
    throw new AppError(404, "Event not found");
  }
  if (event.organizer_id !== userId) {
    throw new AppError(403, "Forbidden");
  }

  const result = await pool.query(
    `
        DELETE FROM events WHERE id = $1 AND available_seats = total_seats
        RETURNING id
        `,
    [id],
  );

  if (!result.rows.length) {
    throw new AppError(400, "Cannot delete an event with confirmed bookings");
  }
  return null;
};

export const eventService = {
  createEventIntoDB,
  getAllEventsFromDB,
  getSingleEventFromDB,
  updateEventIntoDB,
  deleteEventFromDB,
};
