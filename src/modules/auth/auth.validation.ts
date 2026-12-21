import type { TErrorDetail } from "../../utils/AppError";
import AppError from "../../utils/AppError";

export const validationSignup = (body: any) => {
  const { name, email, password, role = "attendee" } = body ?? {};
  const errors: TErrorDetail[] = [];

  if (typeof name !== "string" || !name.trim())
    errors.push({ field: "name", message: "Name is required" });

  if (typeof email !== "string" || !email.includes("@"))
    errors.push({ field: "email", message: "Valid email is required" });

  if (typeof password !== "string" || !password)
    errors.push({ field: "password", message: "Password is required" });

  if (!["attendee", "organizer"].includes(role))
    errors.push({ field: "role", message: "Invalid role" });

  if (errors.length) throw new AppError(400, "Validation Error", errors);

  return { name, email, password, role };
};

export const validationLogin = (body: any) => {
  const { email, password } = body ?? {};
  const errors: TErrorDetail[] = [];

  if (typeof email !== "string" || !email.includes("@"))
    errors.push({ field: "email", message: "Valid email is required" });

  if (typeof password !== "string" || !password)
    errors.push({ field: "password", message: "Password is required" });

  if (errors.length) throw new AppError(400, "Validation Error", errors);

  return { email, password };
};
