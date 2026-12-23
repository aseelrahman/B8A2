import type { TErrorDetail } from "../../utils/AppError";
import AppError from "../../utils/AppError";
import type { TEvent } from "./event.interface";

export const validationCreateEvent = (body: any): TEvent => {
  const { title, description, category, date, location, total_seats, price } =
    body ?? {};
  const errors: TErrorDetail[] = [];

  if (typeof title !== "string" || !title.trim() || title.length > 255) {
    errors.push({
      field: "title",
      message: "Title is required (max 255 characters)",
    });
  }
  if (typeof description !== "string" || !description.trim()) {
    errors.push({
      field: "description",
      message: "Description is required",
    });
  }
  if (
    typeof category !== "string" ||
    !category.trim() ||
    category.length > 255
  ) {
    errors.push({
      field: "category",
      message: "Category is required (max 255 characters)",
    });
  }
  if (typeof date !== "string" || Number.isNaN(Date.parse(date))) {
    errors.push({ field: "date", message: "Valid date is required" });
  }
  if (typeof location !== "string" || !location.trim()) {
    errors.push({ field: "location", message: "Location is required" });
  }

  if (!Number.isInteger(total_seats) || total_seats < 1)
    errors.push({ field: "total_seats", message: "Must be at least 1" });

  if (typeof price !== "number" || price < 0)
    errors.push({ field: "price", message: "Must be 0 or greater" });

  if (errors.length) {
    throw new AppError(400, "Validation Error", errors);
  }

  return {
    title,
    description,
    category,
    date: new Date(date),
    location,
    total_seats,
    price,
  };
};

export const validateEventId = (value: unknown): number => {
  const id = Number(value);

  if (!Number.isInteger(id) || id < 1 || id > 2147483647) {
    throw new AppError(400, "Validation Error", [
      { field: "id", message: "Invalid id" },
    ]);
  }

  return id;
};

export const validationUpdateEvent = (body: any): Partial<TEvent> => {
  const { title, description, category, date, location, total_seats, price } =
    body ?? {};
  const payload: Partial<TEvent> = {};
  const errors: TErrorDetail[] = [];

  if (title !== undefined) {
    if (typeof title !== "string" || !title.trim() || title.length > 255)
      errors.push({
        field: "title",
        message: "Title must be 1-255 characters",
      });
    else payload.title = title;
  }

  if (description !== undefined) {
    if (typeof description !== "string" || !description.trim())
      errors.push({
        field: "description",
        message: "Description cannot be empty",
      });
    else payload.description = description;
  }

  if (category !== undefined) {
    if (
      typeof category !== "string" ||
      !category.trim() ||
      category.length > 255
    )
      errors.push({
        field: "category",
        message: "Category must be 1-255 characters",
      });
    else payload.category = category;
  }

  if (date !== undefined) {
    if (typeof date !== "string" || Number.isNaN(Date.parse(date)))
      errors.push({ field: "date", message: "Valid date is required" });
    else payload.date = new Date(date);
  }

  if (location !== undefined) {
    if (typeof location !== "string" || !location.trim())
      errors.push({ field: "location", message: "Location cannot be empty" });
    else payload.location = location;
  }

  if (total_seats !== undefined) {
    if (!Number.isInteger(total_seats) || total_seats < 1)
      errors.push({ field: "total_seats", message: "Must be at least 1" });
    else payload.total_seats = total_seats;
  }

  if (price !== undefined) {
    if (typeof price !== "number" || price < 0)
      errors.push({ field: "price", message: "Must be 0 or greater" });
    else payload.price = price;
  }

  if (errors.length) {
    throw new AppError(400, "Validation Error", errors);
    }

    if (!Object.keys(payload).length) { 
        throw new AppError(400, "At least one field is required to update")
    }

  return payload;
};
