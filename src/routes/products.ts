import express from "express";
import { getProducts, getProduct, createProduct, updateProduct, deleteProduct, getSupplierProducts } from "../controllers/products";
import { protectUser, protectSupplier } from "../middlewares/auth";

const router = express.Router();

// Public access
router.get("/products", getProducts);

// User access
router.get("/product/:id", protectUser, getProduct);

// Supplier access
router.post("/products/add", protectSupplier, createProduct);       // endpoint baru
router.post("/product", protectSupplier, createProduct);            // endpoint lama
router.get("/suppliers/products", protectSupplier, getSupplierProducts);
router.put("/product/:id", protectSupplier, updateProduct);
router.delete("/product/:id", protectSupplier, deleteProduct);

export default router;