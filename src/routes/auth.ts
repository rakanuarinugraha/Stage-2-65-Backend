import express from "express";
import { registerUser, loginUser, registerSupplier, loginSupplier, forgotPassword, resetPassword } from "../controllers/auth";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);
router.post("/register/supplier", registerSupplier);
router.post("/login/supplier", loginSupplier);

export default router;