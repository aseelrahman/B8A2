import bcrypt from "bcryptjs";
import type { TUser } from "./auth.interface";
import { pool } from "../../config/db";
import AppError from "../../utils/AppError";

const signupUserIntoDB = async (payload: TUser) => {
  const { name, email, password, role } = payload;

  const user = await pool.query(
    `
      SELECT * FROM users WHERE email = $1
      `,
    [email],
  );

  if (user.rows.length) {
    throw new AppError(409, "Email already registered");
  }
  const hashed = await bcrypt.hash(password, 10);
  const result = await pool.query(
    `
        INSERT INTO users(name,email,password,role)
        VALUES ($1, $2, $3, $4)
        RETURNING id, name, email, role, created_at, updated_at
        `,
    [name, email, hashed, role],
  );

  return result.rows[0];
};

export const authService = { signupUserIntoDB };
