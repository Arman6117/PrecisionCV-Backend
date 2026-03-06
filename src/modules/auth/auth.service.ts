import userModel from "../users/user.model";

import bcrypt from "bcryptjs";

import { User } from "../../types/user.types";
import { generateToken } from "../../helper/generate-token";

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

  const token = generateToken(user._id.toString());
  return { user, token };
};

export const loginUser = async (email: string, password: string) => {
  const user = await userModel.findOne({ email });
  if (!user) throw new Error("Invalid email");

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new Error("Invalid Password");

  const token = generateToken(user._id.toString());
  return { user, token };
};

export const getUserProfile = async (userId: string) => {
  const user = await userModel.findById(userId).select("-password");
  if (!user) throw new Error("User not found");
  return user;
};
