import { Request, Response } from "express";
import { posts, Post } from "../models/postModel";

const getPosts = (req: Request, res: Response) => {
    res.json(posts)
}

export default getPosts;