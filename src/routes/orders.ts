import express from "express";
import { getAllOrders, getOrder, createOrder, getOrdersSummary, getOrdersSummaryByUser } from "../controllers/orders";

const router = express.Router();

router.get("/orders", getAllOrders);
router.get("/order/:id", getOrder);
router.post("/order", createOrder);
router.get("/orders/summary", getOrdersSummary);
router.get("/orders/summary/user", getOrdersSummaryByUser);

export default router;