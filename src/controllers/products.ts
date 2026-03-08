import { Request, Response, NextFunction } from "express";
import { prisma } from "../prisma/client";
import { AppError } from "../middlewares/errorHandler";

export const getProducts = async (req: Request, res: Response, next: NextFunction) => {
    const { sortBy, order, minPrice, maxPrice, limit, offset } = req.query;

    const filters: any = {};
    if (minPrice) filters.price = { gte: parseFloat(minPrice as string) };
    if (maxPrice) filters.price = { ...(filters.price || {}), lte: parseFloat(maxPrice as string) };

    try {
        const products = await prisma.product.findMany({
            where: filters,
            orderBy: { [sortBy as string || "id"]: (order as "asc" | "desc") || "asc" },
            take: Number(limit) || 10,
            skip: Number(offset) || 0,
        });

        const total = await prisma.product.count({ where: filters });
        res.json({ message: "Filtered Data Products", data: products, total });
    } catch (error) { next(error); }
};

export const getProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const id = parseInt(req.params.id as string);
        if (isNaN(id)) throw new AppError("Invalid product id", 400);

        const product = await prisma.product.findUnique({ where: { id } });
        if (!product) throw new AppError("Product not found", 404);

        res.status(200).json({ message: "Showed Product Data", data: product });
    } catch (error) { next(error); }
};

export const createProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { name, price, description, stock } = req.body;

        if (!name || !price) throw new AppError("Name dan price wajib diisi", 400);

        const product = await prisma.product.create({
            data: { name, price: parseFloat(price), description, stock }
        });

        res.status(201).json({ message: "Product created successfully", data: product });
    } catch (error) { next(error); }
};

export const updateProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const id = parseInt(req.params.id as string);
        if (isNaN(id)) throw new AppError("Invalid product id", 400);

        const { name, price, description, stock } = req.body;

        const updatedProduct = await prisma.product.update({
            where: { id },
            data: { name, price: parseFloat(price), description, stock }
        });

        res.status(200).json({ message: "Product updated successfully", data: updatedProduct });
    } catch (error) { next(error); }
};

export const deleteProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const id = parseInt(req.params.id as string);
        if (isNaN(id)) throw new AppError("Invalid product id", 400);

        const deletedProduct = await prisma.product.delete({ where: { id } });
        res.status(200).json({ message: "Product deleted successfully", data: deletedProduct });
    } catch (error) { next(error); }
};