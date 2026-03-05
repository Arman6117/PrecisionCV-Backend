import { Response } from "express";
import jwt from "jsonwebtoken";
import { User } from "../types/user.types";
export const sendTokenResponse = (
  user: User,
  status: number,
  res: Response
) => {
  const options = {
    expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), //7 days
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict" as const,
  };
  jwt.sign(
    { id: user._id },
    process.env.JWT_SECRET as string,
    { expiresIn: "7d" },
    (err, token) => {
      if (err) throw err;
      res
        .status(status)
        .cookie("token", token, options)
        .json({
          success: true,
          user: {
            id: user._id,
            name: user.name,
            email: user.email,
          },
        });
    }
  );
};
