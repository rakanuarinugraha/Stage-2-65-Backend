import express from "express";
import { getProducts, createProduct, getProduct, updateProduct, deleteProduct, getOrdersSummary } from "../controllers/store";

const router = express.Router();

router.get('/products', getProducts);
router.get('/orders', getOrdersSummary);
router.get('/product/:id', getProduct);
router.post('/product', createProduct);
router.put('/product/:id', updateProduct);
router.delete('/product/:id', deleteProduct);

export default router;