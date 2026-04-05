import { Request, Response, NextFunction } from "express";
import { Prisma } from "@prisma/client";
import { JsonWebTokenError, TokenExpiredError, NotBeforeError } from "jsonwebtoken";

export class AppError extends Error {
    statusCode: number;
    constructor(message: string, statusCode: number) {
        super(message);
        this.statusCode = statusCode;
        this.name = "AppError";
    }
}

export const errorHandler = (
    err: any,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    console.error(`[ERROR] ${err.name}: ${err.message}`);

    // AppError (custom error kita)
    if (err instanceof AppError) {
        return res.status(err.statusCode).json({
            status: "error",
            message: err.message,
        });
    }

    // Validation error (Joi)
    if (err.name === "ValidationError" || err.isJoi) {
        return res.status(400).json({
            status: "error",
            message: err.message,
        });
    }

    // JWT Errors
    if (err instanceof TokenExpiredError) {
        return res.status(401).json({
            status: "error",
            message: "Token sudah kadaluarsa, silakan login kembali",
        });
    }
    if (err instanceof JsonWebTokenError || err instanceof NotBeforeError) {
        return res.status(401).json({
            status: "error",
            message: "Token tidak valid",
        });
    }

    // Prisma Errors
    if (err instanceof Prisma.PrismaClientKnownRequestError) {
        if (err.code === "P2002") {
            return res.status(409).json({
                status: "error",
                message: "Data sudah ada (duplikat)",
            });
        }
        if (err.code === "P2025") {
            return res.status(404).json({
                status: "error",
                message: "Data tidak ditemukan",
            });
        }
        return res.status(400).json({
            status: "error",
            message: "Database error",
        });
    }

    if (err instanceof Prisma.PrismaClientValidationError) {
        return res.status(400).json({
            status: "error",
            message: "Data yang dikirim tidak valid",
        });
    }

    // Generic errors dengan statusCode manual (cara lama)
    if (err.statusCode) {
        return res.status(err.statusCode).json({
            status: "error",
            message: err.message,
        });
    }

    // Fallback: 500 Internal Server Error
    return res.status(500).json({
        status: "error",
        message: "Terjadi kesalahan pada server",
    });
};