import express from "express";
import { getAllUsers } from "../controllers/users";
import { transferPoints, getUserPoints } from "../controllers/points";

const router = express.Router();

router.get("/users", getAllUsers);

router.get("/users/points/:id", getUserPoints);
router.post("/users/transfer-points", transferPoints);

export default router;
