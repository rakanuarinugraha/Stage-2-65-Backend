import { Request, Response } from "express";
import { prisma } from "../connection/client";

export const getProducts = async (req: Request, res: Response) => {
    try {
        const products = await prisma.product.findMany();
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch products" });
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
        const { name, price, description } = req.body;
        const product = await prisma.product.create({
            data: {name, price: parseFloat(price), description},
        });

        res.status(201).json(product);
    } catch (error) {
        res.status(500).json({ error: "Failed to create products" });
    }
};

export const updateProduct = async (req: Request, res: Response) => {
    try {
        const id = parseInt(req.params.id as string);
        const { name, price, description } = req.body;

        if (isNaN(id)) {
            return res.status(400).json({ error: "Invalid product id" });
        }

        const updatedProduct = await prisma.product.update({
            where: { id },
            data: { name, price: parseFloat(price), description },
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