import { Request, Response } from "express";
import { products, orders, Product, Order } from "../models/storeModel";
import { get } from "node:http";

// ==============================
// CRUD PRODUCT (KATALOG STORE)
// ==============================

const getProducts = (req: Request, res: Response) => {
    res.json(products);
};

 const createProduct = (req: Request, res: Response) => {
    const { name, price, stock } = req.body;
    const newProduct: Product = {
        id: products.length + 1,
        name,
        price,
        stock,
    };
    products.push(newProduct);
    res.status(201).json({ message: "Product berhasil ditambah", data: newProduct });
};

// Update Product
const updateProduct = (req: Request, res: Response) => {
    const id = req.params.id as string;
    const { name, price, stock } = req.body;
    const index = products.findIndex(p => p.id === parseInt(id));
    if (index !== -1) {
        products[index] = { ...products[index], name, price, stock };
        return res.json({ message: "Product berhasil diperbarui", data: products[index] });
    }
    res.status(404).json({ message: "Product tidak ditemukan" });
};

// Delete Product
const deleteProduct = (req: Request, res: Response) => {
    const id = req.params.id as string;
    const index = products.findIndex(p => p.id === parseInt(id));
    if (index === -1) {
        return res.status(404).json({ message: "Product tidak ditemukan" });
    }

    const deletedProduct = products.splice(index, 1);
    res.json({ message: "Product berhasil dihapus", data: deletedProduct[0] });
};

// ==============================
// CRUD ORDER (KERANJANG)
// ==============================

 const getOrders = (req: Request, res: Response) => {
    res.json(orders);
};

const createOrder = (req: Request, res: Response) => {
    const { productId, quantity } = req.body;
    const product = products.find(p => p.id === productId);
    if (!product) {
        return res.status(404).json({ message: "Product tidak ditemukan" });
    };

    const newOrder: Order = {
        id: orders.length + 1,
        productId,
        quantity,
        totalPrice: product.price * quantity,
    };
    orders.push(newOrder);
    res.status(201).json({ message: "Berhasil dimasukkan keranjang", data: newOrder });
};

// Update Order
const updateOrder = (req: Request, res: Response) => {
    const id = req.params.id as string;
    const { productId, quantity } = req.body;
    const index = orders.findIndex(o => o.id === parseInt(id));
    if (index === -1) {
        return res.status(404).json({ message: "Order tidak ditemukan" });
    };

    const product = products.find(p => p.id === productId);
    if (!product) {
        return res.status(404).json({ message: "Product tidak ditemukan" });
    };

    orders[index].productId = productId;
    orders[index].quantity = quantity;
    orders[index].totalPrice = product.price * quantity;

    res.json({ message: "Keranjang berhasil diperbarui", data: orders[index] });
};

// Delete Order
const deleteOrder = (req: Request, res: Response) => {
    const id = req.params.id as string;
    const index = orders.findIndex(o => o.id === parseInt(id));
    if (index === -1) {
        return res.status(404).json({ message: "Order tidak ditemukan" });
    };

    const deletedOrder = orders.splice(index, 1);
    res.json({ message: "Order berhasil dihapus dari keranjang", data: deletedOrder[0] });
};

const storeController = {
    getProducts,
    createProduct,
    updateProduct,
    deleteProduct,
    getOrders,
    createOrder,
    updateOrder,
    deleteOrder,
};

export default storeController;