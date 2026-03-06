import { NextFunction, Request, Response } from "express";

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error(`[Error]: ${err.stack}`);
  const statusCode = res.statusCode !== 200 ? res.statusCode : 500;
  const errMessage = err.message || "Internal Server Error";

  res.status(statusCode).json({
    error: errMessage,
    success:false
  })
};
