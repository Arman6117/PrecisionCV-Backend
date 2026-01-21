import bcrypt from "bcryptjs";

import { Request, Response } from "express";
import UserModel from "../models/User.model";
import { sendTokenResponse } from "../helper/send-token-response";

export const registerController = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ message: "Please provide all required fields" });
    }

    let user = await UserModel.findOne({ email });

    if (user) {
      return res.status(400).json({ message: "User already exists" });
    }
    user = new UserModel({ name, email, password });

    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(password, salt);

    await user.save();
    sendTokenResponse(user, 201, res);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
};
