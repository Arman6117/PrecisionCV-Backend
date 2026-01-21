import { Request, Response } from "express";
import UserModel from "../models/User.model";
import bcrypt from "bcryptjs";
import { sendTokenResponse } from "../helper/send-token-response";

export const loginController = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Please provide all required fields" });
    }
    const existingUser = await UserModel.findOne({ email });
    if (!existingUser) {
      res.status(404).json({ message: "User not found please register" });
      return;
    }
    if (!await bcrypt.compare(password, existingUser.password)) {
      res.status(401).json({ message: "Invalid credentials" });
      return;
    }
    sendTokenResponse(existingUser, 200, res);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
};
