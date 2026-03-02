import express from "express";
import storeController from "../controllers/storeController";

const router = express.Router();

// Routes Product (katalog)
router.get("/products", storeController.getProducts);
router.post("/products", storeController.createProduct);
router.put("/products/:id", storeController.updateProduct);
router.delete("/products/:id", storeController.deleteProduct);

// Routes Order (keranjang)
router.get("/orders", storeController.getOrders);
router.post("/orders", storeController.createOrder);
router.put("/orders/:id", storeController.updateOrder);
router.delete("/orders/:id", storeController.deleteOrder);

export default router;