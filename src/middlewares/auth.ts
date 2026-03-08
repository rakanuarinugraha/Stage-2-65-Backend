import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { prisma } from "../prisma/client";

const JWT_SECRET = process.env.JWT_SECRET as string;

declare module "express-serve-static-core" {
    interface Request {
        user?: {
            id: number;
            email: string;
        },
        supplier?: {
            id: number;
            email: string;
        };
    }
}

export const protectUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let token;
        if (req.headers.authorization && req.headers.authorization.startsWith("Bearer ")) {
            token = req.headers.authorization.split(" ")[1];
        }

        if (!token) {
            throw new Error("Access denied, please login first");
        }

        const decode: any = jwt.verify(token, JWT_SECRET);

        const currentUser = await prisma.user.findUnique({ where: { id: decode.id } });
        if (!currentUser) {
            throw new Error("User not found");
        }

        req.user = currentUser;
        next();
    } catch (error) {
        next(error);
    }
};

export const protectSupplier = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let token;
        if (req.headers.authorization && req.headers.authorization.startsWith("Bearer ")) {
            token = req.headers.authorization.split(" ")[1];
        }

        if (!token) {
            throw new Error("Access denied, please login as supplier first");
        }

        const decode: any = jwt.verify(token, JWT_SECRET);

        const currentSupplier = await prisma.supplier.findUnique({ where: { id: decode.id } });
        if (!currentSupplier) {
            throw new Error("Supplier not found");
        }

        req.supplier = currentSupplier;
        next();
    } catch (error) {
        next(error);
    }
};