import express from "express";
import { updateStock } from "../controllers/suppliers";
import { protectSupplier } from "../middlewares/auth";

const router = express.Router();

router.post("/suppliers/stock", protectSupplier, updateStock);

export default router;