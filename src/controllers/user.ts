import { Request, Response } from "express";
import { prisma } from "../connection/client";

// CRUD User
export const createUser = async (req: Request, res: Response) => {
    try {
        const  { name, email } = req.body;
        const user = await prisma.user.create({
            data: { name, email },
        });
        res.status(201).json({ message: "User created successfully", data: user });
    } catch (error) {
        res.status(400).json({ error: "Failed to create user" });
    }
};

// Create Post
export const createPost = async (req: Request, res: Response) => {
    try {
        const { title, content, authorId } = req.body;
        const post = await prisma.post.create({
            data: { title, content, authorId: Number(authorId)}
        });
        res.status(201).json({ message: "Post created successfully", data: post });
    } catch (error) {
        res.status(400).json({ error: "Failed to create post" });
    }
};

// Get Users
export const getUsers = async (req: Request, res: Response) => {
    try {
        const users = await prisma.user.findMany({ include: { posts: true } });
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch users" });
    }
};

// Update Post (Thread)
export const updatePost = async (req: Request, res: Response) => {
    try {
        const id = parseInt(req.params.id as string);
        const { title, content } = req.body;
        const post = await prisma.post.update({
            where: { id },
            data: { title, content }
        });
        res.json({ message: "Thread updated", data: post });
    } catch (error) {
        res.status(404).json({ error: "Thread not found" });
    }
};

// Delete Post (Thread)
export const deletePost = async (req: Request, res: Response) => {
    try {
        const id = parseInt(req.params.id as string);
        await prisma.post.delete({ where: { id } });
        res.json({ message: "Thread deleted successfully" });
    } catch (error) {
        res.status(404).json({ error: "Thread not found" });
    }
};
