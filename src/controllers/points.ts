import { Request, Response, NextFunction } from "express";
import { prisma } from "../prisma/client";

export const transferPoints = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { senderId, receiverId, amount } = req.body;

        // Gunakan throw error agar ditangkap middleware
        if (!senderId || !receiverId || typeof amount !== "number" || amount <= 0) {
            throw new Error("Jumlah poin yang ditransfer harus lebih dari 0");
        }

        const result = await prisma.$transaction(async (tx) => {
            const sender = await tx.user.findUnique({ where: { id: Number(senderId) } });
            if (!sender) throw new Error("Pengirim tidak ditemukan");
            if (sender.points < amount) throw new Error("Poin tidak mencukupi");

            const receiver = await tx.user.findUnique({ where: { id: Number(receiverId) } });
            if (!receiver) throw new Error("Penerima tidak ditemukan");

            const updatedSender = await tx.user.update({
                where: { id: Number(senderId) },
                data: { points: { decrement: amount } }
            });

            const updatedReceiver = await tx.user.update({
                where: { id: Number(receiverId) },
                data: { points: { increment: amount } }
            });

            return {
                from: updatedSender.name,
                to: updatedReceiver.name,
                pointsTransferred: amount,
                remainingPoints: updatedSender.points
            };
        });

        res.status(200).json({ message: "Transfer poin berhasil!", data: result });
    } catch (error) {
        next(error); // Lempar ke Error Middleware agar seragam
    }
};

export const getUserPoints = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const id = parseInt(req.params.id as string);

        // Validasi ID (Materi d)
        if (isNaN(id)) {
            throw new Error("ID User tidak valid");
        }

        const user = await prisma.user.findUnique({
            where: { id },
            select: {
                id: true,
                name: true,
                points: true, // Ambil kolom poin (Materi a)
            }
        });

        if (!user) {
            throw new Error("User tidak ditemukan");
        }

        res.status(200).json({
            message: "Berhasil mengambil saldo poin user",
            data: user
        });
    } catch (error) {
        next(error); // Lempar ke Error Middleware
    }
};