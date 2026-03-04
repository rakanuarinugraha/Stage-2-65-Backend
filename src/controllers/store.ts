import { Request, Response } from "express";
import { prisma } from "../connection/client";

export const getProducts = async (req: Request, res: Response) => {
    try {
        const { minPrice, maxPrice, sortBy, order, page, limit } = req.query;

        const take = Number(limit) || 5;
        const skip = (Number(page) - 1) * take || 0;

        const products = await prisma.product.findMany({
            where: {
                price: {
                    gte: minPrice ? parseFloat(minPrice as string) : undefined,
                    lte: maxPrice ? parseFloat(maxPrice as string) : undefined,
                },
            },
            orderBy: {
                [sortBy as string || 'id']: order === 'desc' ? 'desc' : 'asc',
            },
            take,
            skip,
        });
        res.status(200).json({
            meta: { page: Number(page) || 1, limit: take },
            data: products
        });
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch products" });
    }
};

export const getOrdersSummary = async (req: Request, res: Response) => {
    try {
        const { page, limit } = req.query;
        const take = Number(limit) || 5;
        const skip = (Number(page) - 1) * take || 0;

        const summary = await prisma.order.groupBy({
            by: ['userId'],
            _sum: {
                totalAmount: true,
                quantity: true,
            },
            _count: { id: true },
            orderBy: {
                userId: 'asc'
            },
            take,
            skip,
        });

        res.status(200).json({ data: summary });
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch orders summary" });
    }
};

export const getProduct = async (req: Request, res: Response) => {
    try {
        const id = parseInt(req.params.id as string);

        if (isNaN(id)) {
            return res.status(400).json({ error: "Invalid product id" });
        }

        const products = await prisma.product.findUnique({ where: { id } });

        if (!products) {
            return res.status(404).json({ error: "Product not found" });
        }

        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch products" });
    }
};

export const createProduct = async (req: Request, res: Response) => {
    try {
        const { name, price, description, stock } = req.body;
        const product = await prisma.product.create({
            data: {name, price: parseFloat(price), description, stock},
        });

        res.status(201).json(product);
    } catch (error) {
        res.status(500).json({ error: "Failed to create products" });
    }
};

export const updateProduct = async (req: Request, res: Response) => {
    try {
        const id = parseInt(req.params.id as string);
        const { name, price, description, stock } = req.body;

        if (isNaN(id)) {
            return res.status(400).json({ error: "Invalid product id" });
        }

        const updatedProduct = await prisma.product.update({
            where: { id },
            data: { name, price: parseFloat(price), description, stock },
        });

        res.status(200).json({ message: "Product updated successfully", data: updatedProduct });
    } catch (error) {
        res.status(500).json({ error: "Failed to update product" });
    }
};

export const deleteProduct = async (req: Request, res: Response) => {
    try {
        const id = parseInt(req.params.id as string);

        if (isNaN(id)) {
            return res.status(400).json({ error: "Invalid product id" });
        }

        const deletedProduct = await prisma.product.delete({ where: { id } });

        res.status(200).json({ message: "Product deleted successfully", data: deletedProduct });
    } catch (error) {
        res.status(500).json({ error: "Failed to delete product" });
    }
};