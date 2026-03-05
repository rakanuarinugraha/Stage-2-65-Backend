import { request, response, NextFunction } from "express";
import { prisma } from "../prisma/client"

export const updateStock = async (req: any, res: any, next: NextFunction) => {
  try {
    const { stock } = req.body; 

    if (!Array.isArray(stock) || stock.length === 0) {
        throw new Error("Data update tidak boleh kosong");
    }

    const result = await prisma.$transaction(async (tx) => {
      const summary = [];

      for (const item of stock) {
        const { productId, supplierId, quantity } = item;

        if (!quantity || quantity <= 0) {
            throw new Error(`Kuantitas untuk Produk ID ${productId} harus lebih dari 0`);
        }

        const supplier = await tx.supplier.findUnique({ where: { id: Number(supplierId) } });
        if (!supplier) throw new Error(`Supplier ID ${supplierId} tidak ditemukan`);

        const product = await tx.product.findUnique({ where: { id: Number(productId) } });
        if (!product) throw new Error(`Produk ID ${productId} tidak ditemukan`);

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

    return res.json({
      message: "Batch update stok supplier berhasil!",
      data: result
    });

  } catch (error) {
    next(error);
  }
};