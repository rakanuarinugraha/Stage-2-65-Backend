import { Request, Response, NextFunction } from "express";
import { prisma } from "../prisma/client"
import { AppError } from "../middlewares/errorHandler";

type SummaryItem = {
    productName: string;
    supplierName: string;
    addedQuantity: number;
    newTotalStock: number;
};

export const updateStock = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { stock: stockItems } = req.body as any;

        if (!Array.isArray(stockItems) || stockItems.length === 0) {
            throw new AppError("Data update tidak boleh kosong", 400);
        }

        const result: SummaryItem[] = await prisma.$transaction(async (tx) => {
            const summary: SummaryItem[] = [];

            for (const item of stockItems) {
                const { productId, supplierId, quantity } = item;

                if (!quantity || quantity <= 0) {
                    throw new AppError(`Kuantitas untuk Produk ID ${productId} harus lebih dari 0`, 400);
                }

                const supplier = await tx.supplier.findUnique({ where: { id: Number(supplierId) } });
                if (!supplier) throw new AppError(`Supplier ID ${supplierId} tidak ditemukan`, 404);

                const product = await tx.product.findUnique({ where: { id: Number(productId) } });
                if (!product) throw new AppError(`Produk ID ${productId} tidak ditemukan`, 404);

                const updatedProduct = await tx.product.update({
                    where: { id: Number(productId) },
                    data: { stock: { increment: Number(quantity) } }
                });

                await tx.stock.create({
                    data: {
                        productId: Number(productId),
                        supplierId: Number(supplierId),
                        quantity: Number(quantity)
                    }
                });

                summary.push({
                    productName: updatedProduct.name,
                    supplierName: supplier.name,
                    addedQuantity: quantity,
                    newTotalStock: updatedProduct.stock
                });
            }

            return summary;
        });

        res.json({ message: "Batch update stok supplier berhasil!", data: result });
    } catch (error) { next(error); }
};