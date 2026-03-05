import userModel from "../users/user.model";

import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import { User } from "../../types/user.types";

export const registerUser = async (userData: User) => {
  const { name, email, password } = userData;
  const existingUser = await userModel.findOne({ email });
  if (existingUser) {
    throw new Error("User already exists with this email");
  }

  const salt = await bcrypt.genSalt(10);
  const hashedPass = await bcrypt.hash(password, salt);
  const user = await userModel.create({
    name,
    email,
    password: hashedPass,
  });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET as string, {
    expiresIn: "7d",
  });
  return { user, token };
};
