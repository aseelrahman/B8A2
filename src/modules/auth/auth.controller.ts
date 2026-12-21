import type { Request, Response } from "express";
import { validationSignup } from "./auth.validation";
import { authService } from "./auth.service";
import sendResponse from "../../utils/sendResponse";

const signup = async (req: Request, res: Response) => {
  const payload = validationSignup(req.body);

  const user = await authService.signupUserIntoDB(payload);

  sendResponse(res, {
    statusCode: 201,
    message: "User registered successfully",
    data: user,
  });
};

export const authController = { signup };
