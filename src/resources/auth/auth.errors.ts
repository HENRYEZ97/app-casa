import { Prisma } from "../../../generated/prisma/client.js";
import { type Response } from "express";
import { StatusCodes } from "http-status-codes";

export function handleError(err: unknown, res: Response) {
  console.error(err);

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === "P2002") {
      res.status(StatusCodes.CONFLICT).json({
        error: "Conflict",
        message: "A record with this unique value already exists.",
      });
      return;
    }

    if (err.code === "P2025") {
      res.status(StatusCodes.NOT_FOUND).json({
        error: "Not Found",
        message: "Record not found.",
      });
      return;
    }

    if (err.code === "P2003") {
      res.status(StatusCodes.BAD_REQUEST).json({
        error: "Invalid Reference",
        message: "Related record does not exist.",
      });
      return;
    }
  }

  if (err instanceof Prisma.PrismaClientValidationError) {
    res.status(StatusCodes.BAD_REQUEST).json({
      error: "Validation Error",
      message: "The data provided is invalid.",
    });
    return;
  }

  if (err instanceof Prisma.PrismaClientUnknownRequestError) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      error: "Database Error",
      message: "An unexpected database error occurred.",
    });
    return;
  }

  res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
    error: "Internal Server Error",
    message: "Something went wrong. Please try again later.",
  });
}
