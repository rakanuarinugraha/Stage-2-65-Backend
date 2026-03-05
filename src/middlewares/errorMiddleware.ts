import { Request, Response, NextFunction } from "express";

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
    console.error(`[ERROR LOG] ${req.method} ${req.url} : ${err.message}`);

    let statusCode = 500;
    let message = "Terjadi kesalahan pada server";

    if (err.message === "Poin tidak mencukupi") {
        statusCode = 400;
        message = err.message;
    } else if (err.message.includes("tidak ditemukan")) {
        statusCode = 404;
        message = err.message;
    } else if (err.message === "Jumlah poin harus lebih dari 0") {
        statusCode = 400;
        message = err.message;
    } else if (err.message === "ID User tidak valid") {
        statusCode = 400;
        message = err.message;
    }

    res.status(statusCode).json({
        success: false,
        error: message
    });
};