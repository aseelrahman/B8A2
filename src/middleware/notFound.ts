import type { NextFunction, Request, RequestHandler, Response } from "express";
import AppError from "../utils/AppError";

const notFound: RequestHandler = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  next(new AppError(404, "Route not found"));
};

export default notFound;
