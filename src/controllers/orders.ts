import { Request, Response, NextFunction } from "express";
import { prisma } from "../prisma/client";
import { AppError } from "../middlewares/errorHandler";

export const getAllOrders = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const orders = await prisma.order.findMany({
            include: { user: true, product: true }
        });
        res.json({ message: "Showed All Data Orders", data: orders });
    } catch (error) { next(error); }
};

export const getOrder = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const order = await prisma.order.findUnique({
            where: { id: Number(id) },
            include: { user: true, product: true }
        });

        if (!order) throw new AppError("Order not found", 404);

        res.json({ message: "Showed Order Data by ID", data: order });
    } catch (error) { next(error); }
};

export const createOrder = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { userId, productId, quantity } = req.body;

        if (!userId || !productId || !quantity) {
            throw new AppError("Missing required fields", 400);
        }

        const result = await prisma.$transaction(async (tx) => {
            const product = await tx.product.findUnique({ where: { id: Number(productId) } });

            if (!product) throw new AppError("Product not found", 404);
            if (product.stock < quantity) throw new AppError("Insufficient stock", 400);

            const totalAmount = product.price * quantity;

            await tx.product.update({
                where: { id: Number(productId) },
                data: { stock: { decrement: quantity } }
            });

            return await tx.order.create({
                data: {
                    userId: Number(userId),
                    productId: Number(productId),
                    quantity: Number(quantity),
                    totalAmount
                },
                include: { user: true, product: true }
            });
        });

        res.status(201).json({ message: "Order created successfully", data: result });
    } catch (error) { next(error); }
};

export const getOrdersSummary = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const summary = await prisma.order.groupBy({
            by: ["userId"],
            _sum: { totalAmount: true, quantity: true },
            _count: { id: true },
            orderBy: { userId: "asc" }
        });

        res.json({ message: "Showed Orders Summary per User", data: summary });
    } catch (error) { next(error); }
};

export const getOrdersSummaryByUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const orderSummary = await prisma.order.groupBy({
            by: ["userId"],
            _sum: { totalAmount: true, quantity: true },
            _count: { id: true },
            orderBy: { userId: "asc" }
        });

        const userIds = orderSummary.map((item) => item.userId);
        const users = await prisma.user.findMany({
            where: { id: { in: userIds } },
            select: { id: true, name: true, email: true }
        });

        const userMap = new Map(users.map((user) => [user.id, user]));

        const result = orderSummary.map((item) => ({
            user: userMap.get(item.userId) || { id: item.userId, name: "Unknown", email: "N/A" },
            totalSpent: item._sum.totalAmount || 0,
            totalItems: item._sum.quantity || 0,
            orderCount: item._count.id
        }));

        res.status(200).json({ message: "Successfully retrieved detailed orders summary per user.", data: result });
    } catch (error) { next(error); }
};