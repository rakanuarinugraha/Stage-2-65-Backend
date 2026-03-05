import { Request, Response } from "express";
import { prisma } from "../prisma/client";

export const getProducts = async (req: Request, res:Response)=>{
    const { sortBy, order, minPrice, maxPrice, limit, offset }
        = req.query;

    const filters:any = {};
        if(minPrice) filters.price = {
            gte:parseFloat(minPrice as string)};
        if(maxPrice){
            filters.price ={
                ...(filters.price || {}),
                lte: parseFloat(maxPrice as string)
            }}
    try {
        const products = await prisma.product.findMany({
            where:filters,
            orderBy:{
                [sortBy as string || "id"]: (order as "asc" | "desc") || "asc"
            },
            take: Number(limit) || 10,
            skip: Number(offset) || 0,
        });
        const total = await prisma.product.count({ where: filters })
        res.json({message: "Filtered Data Products", data: products, page:total})
    } catch (error) {
        res.status(500).json({error: "failed to fetch data"})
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