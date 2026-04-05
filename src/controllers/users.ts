import { Request, Response, NextFunction } from "express";
import { prisma } from "../prisma/client";
import { AppError } from "../middlewares/errorHandler";

export const getAllUsers = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const users = await prisma.user.findMany();
        res.status(200).json({ message: "Successfully retrieved all users.", data: users });
    } catch (error) { next(error); }
};

export const uploadProfilePicture = async (req: Request, res: Response, next: NextFunction) => {
    try {
        if (!req.file) throw new AppError("File gambar wajib diupload", 400);

        const userId = (req as any).user?.id;

        const updatedUser = await prisma.user.update({
            where: { id: userId },
            data: { profilePicture: req.file.filename }
        });

        res.status(200).json({
            message: "Profile picture berhasil diupload",
            filename: req.file.filename,
            data: updatedUser
        });
    } catch (error) { next(error); }
};