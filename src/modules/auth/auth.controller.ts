import { NextFunction, Request, Response } from "express";
import * as authService from "./auth.service";

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",

  maxAge: 7 * 24 * 60 * 60 * 1000,
};
export const register = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { user, token } = await authService.registerUser(req.body);
    res
      .cookie("token", token, cookieOptions)
      .status(201)
      .json({
        success: true,
        data: { id: user._id, name: user.name, email: user.email },
      });
  } catch (error) {
    next(error);
  }
};
