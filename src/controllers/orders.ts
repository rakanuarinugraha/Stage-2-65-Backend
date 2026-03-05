import { Request, Response } from "express";
import { prisma } from "../prisma/client";

export const getAllOrders = async (req: Request, res:Response)=>{
    try {
        const orders = await prisma.order.findMany({
            include: {
                user: true,
                product: true
            }
        })
        res.json({message:"Showed All Data Orders", data: orders})
    } catch (error) {
        res.status(500).json({error: "failed to fetch orders"})
    }
};

export const getOrder = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const order = await prisma.order.findUnique({
            where: { id: Number(id) },
            include: {
                user: true,
                product: true
            }
        });

        if (!order) {
            return res.status(404).json({ error: "Order not found" });
        }

        res.json({ message: "Showed Order Data by ID", data: order });
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch order" });
    }
};

export const createOrder = async (req: Request, res: Response) => {
    try {
        const { userId, productId, quantity } = req.body;

        if (!userId || !productId || !quantity) {
            return res.status(400).json({ error: "Missing required fields" });
        }

        const result = await prisma.$transaction(async (tx) => {
            const product = await tx.product.findUnique({
                where: { id: Number(productId) }
            });

            if (!product) throw new Error("Product not found");
            if (product.stock < quantity) throw new Error("Insufficient stock");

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
                    totalAmount: totalAmount
                },
                include: { user: true, product: true }
            });
        });

        res.status(201).json({ message: "Order created successfully", data: result });
    } catch (error: any) {
        res.status(400).json({ error: error.message || "Failed to create order" });
    }
};

export const getOrdersSummary = async (req: Request, res: Response) => {
    try {
        const summary = await prisma.order.groupBy({
            by: ['userId'],
            _sum: {
                totalAmount: true,
                quantity: true,
            },
            _count: {
                id: true,
            },
            orderBy: {
                userId: 'asc'
            }
        });

        res.json({ 
            message: "Showed Orders Summary per User", 
            data: summary 
        });
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch orders summary" });
    }
};

export const getOrdersSummaryByUser = async (req: Request, res: Response) => {
  try {
    const orderSummary = await prisma.order.groupBy({
      by: ["userId"],
      _sum: {
        totalAmount: true,
        quantity: true,
      },
      _count: {
        id: true,
      },
      orderBy: {
        userId: "asc",
      },
    });

    const userIds = orderSummary.map((item) => item.userId);

    const users = await prisma.user.findMany({
      where: {
        id: { in: userIds },
      },
      select: {
        id: true,
        name: true,
        email: true,
      },
    });

    const userMap = new Map(users.map((user) => [user.id, user]));

    const result = orderSummary.map((item) => {
      const userData = userMap.get(item.userId);
      return {
        user: userData || { id: item.userId, name: "Unknown", email: "N/A" },
        totalSpent: item._sum.totalAmount || 0,
        totalItems: item._sum.quantity || 0,
        orderCount: item._count.id,
      };
    });

    res.status(200).json({
      message: "Successfully retrieved detailed orders summary per user.",
      data: result,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to get detailed orders summary" });
  }
};