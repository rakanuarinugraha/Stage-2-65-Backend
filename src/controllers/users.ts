import { Request, Response, NextFunction } from "express";
import { prisma } from "../prisma/client";

export const getAllUsers = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const users = await prisma.user.findMany();
        res.status(200).json({ message: "Successfully retrieved all users.", data: users });
    } catch (error) {
        next(error);
    }
};
