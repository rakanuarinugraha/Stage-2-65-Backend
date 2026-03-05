import { Request, Response, NextFunction } from "express";

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
    // Log error ke terminal untuk kebutuhan debug kamu
    console.error(`[ERROR LOG] ${req.method} ${req.url} : ${err.message}`);

    // Default status: 500 (Internal Server Error)
    let statusCode = 500;
    let message = "Terjadi kesalahan pada server";

    // --- Custom Validation & Exception Handling (Materi d & Eksplorasi d) ---
    if (err.message === "Poin tidak mencukupi") {
        statusCode = 400; // Bad Request
        message = err.message;
    } else if (err.message.includes("tidak ditemukan")) {
        statusCode = 404; // Not Found
        message = err.message;
    } else if (err.message === "Jumlah poin harus lebih dari 0") {
        statusCode = 400;
        message = err.message;
    } else if (err.message === "ID User tidak valid") {
        statusCode = 400;
        message = err.message;
    }

    // Mengirim respon JSON yang seragam (Eksplorasi d)
    res.status(statusCode).json({
        success: false,
        error: message
    });
};