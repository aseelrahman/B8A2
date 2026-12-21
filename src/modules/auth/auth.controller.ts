import type { Request, Response } from "express";
import { validationLogin, validationSignup } from "./auth.validation";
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

const login = async (req: Request, res: Response) => {
  const payload = validationLogin(req.body);
  const data = await authService.loginUserIntoDB(payload);

  sendResponse(res, {
    statusCode: 200,
    message: "Login successful",
    data,
  });
};

export const authController = { signup, login };
