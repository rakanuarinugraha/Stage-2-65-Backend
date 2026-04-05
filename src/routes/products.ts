import express from "express";
import { getProducts, getProduct, createProduct, updateProduct, deleteProduct, getSupplierProducts, uploadProductImage } from "../controllers/products";
import { protectUser, protectSupplier } from "../middlewares/auth";

const router = express.Router();

// Public access
router.get("/products", getProducts);

// User access
router.get("/product/:id", protectUser, getProduct);

// Supplier access
router.post("/products/add", protectSupplier, createProduct);      
router.post("/product", protectSupplier, createProduct);            
router.get("/suppliers/products", protectSupplier, getSupplierProducts);
router.put("/product/:id", protectSupplier, updateProduct);
router.delete("/product/:id", protectSupplier, deleteProduct);
router.post("/product/:id/image", protectSupplier, uploadProductImage);

export default router;