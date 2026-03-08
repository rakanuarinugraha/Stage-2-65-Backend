import express from "express";
import { getProducts, getProduct, createProduct, updateProduct, deleteProduct } from "../controllers/products";
import { protectUser, protectSupplier } from "../middlewares/auth";

const router = express.Router();

// Public access
router.get("/products", getProducts);

// User access
router.get("/product/:id", protectUser, getProduct);

// Supplier access
router.post("/product", protectSupplier, createProduct);
router.put("/product/:id", protectSupplier, updateProduct);
router.delete("/product/:id", protectSupplier, deleteProduct);

export default router;