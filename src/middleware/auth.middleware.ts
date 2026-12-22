import type { NextFunction, Request, Response } from "express";
import AppError from "../utils/AppError";
import jwt from "jsonwebtoken";
import config from "../config/env";

export const auth = (req: Request, res: Response, next: NextFunction) => {
  let token = req.headers.authorization;

  if (!token) {
    throw new AppError(401, "Unauthorized");
  }

  if (token.split(" ")[0] === "Bearer") {
    token = token.split(" ")[1];
  }

  try {
    req.user = jwt.verify(token as string, config.jwt_secret) as {
      id: number;
      role: string;
    };
  } catch {
    throw new AppError(401, "Invalid or expired token");
  }
  next();
};

export const authorize = (role: string) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (req.user?.role !== role) {
      throw new AppError(403, "Forbidden");
    }
    next();
  };
};
