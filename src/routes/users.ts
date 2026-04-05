import express from "express";
import { getAllUsers, uploadProfilePicture } from "../controllers/users";
import { transferPoints, getUserPoints } from "../controllers/points";
import { protectUser } from "../middlewares/auth";
import { upload } from "../middlewares/upload";

const router = express.Router();

router.get("/users", getAllUsers);
router.get("/users/points/:id", getUserPoints);
router.post("/users/transfer-points", transferPoints);
router.post("/upload-profile-picture", protectUser, upload.single("image"), uploadProfilePicture);

export default router;