import { Request, Response } from "express";
import * as authService from "./auth.service";
export const register = async (req: Request, res: Response) => {
    try {
        const {user,token}  =await authService.registerUser(req.body);
    } catch (error) {
        
    }
};
