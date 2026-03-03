import express from "express";
import { createUser, createPost, getUsers, updatePost, deletePost } from "../controllers/user";

const router = express.Router();

router.get('/users', getUsers);
router.post('/user', createUser);
router.post('/post', createPost);
router.put('/post/:id', updatePost);
router.delete('/post/:id', deletePost);

export default router;