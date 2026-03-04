import express from "express";
import { createUser, createPost, getUsers, updatePost, deletePost, getPosts, getCommentsByPost, getCommentsSummary } from "../controllers/user";

const router = express.Router();

// User
router.get('/users', getUsers);
router.post('/user', createUser);

// Create & Get Posts
router.get('/posts', getPosts);
router.post('/post', createPost);

// Edit Post
router.put('/post/:id', updatePost);
router.delete('/post/:id', deletePost);

// Comments
router.get('/post/:id/comments', getCommentsByPost);
router.get('/post/:id/comments/summary', getCommentsSummary);

export default router;