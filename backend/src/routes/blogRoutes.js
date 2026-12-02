import express from "express";
import Blog from "../models/Blog.js";

const router = express.Router();

const serializeBlog = (doc) => ({
  id: doc._id.toString(),
  title: doc.title,
  category: doc.category,
  author: doc.author,
  authorRole: doc.authorRole,
  authorInitials: doc.authorInitials,
  readTime: doc.readTime,
  date: doc.date,
  image: doc.image,
  summary: doc.summary,
  content: doc.content,
  tags: doc.tags,
  isUserUploaded: doc.isUserUploaded,
  createdAt: doc.createdAt,
});

router.get("/", async (_req, res) => {
  try {
    const posts = await Blog.find().sort({ createdAt: -1 });
    return res.json(posts.map(serializeBlog));
  } catch (error) {
    console.error("Blog fetch error:", error);
    return res.status(500).json({ message: "Unable to fetch blog posts." });
  }
});

router.post("/", async (req, res) => {
  try {
    const {
      title,
      category,
      author,
      authorRole,
      authorInitials,
      readTime,
      date,
      image,
      summary,
      content,
      tags,
    } = req.body;

    if (!title?.trim() || !summary?.trim() || !content?.trim() || !author?.trim()) {
      return res.status(400).json({
        message: "Title, author, summary, and content are required.",
      });
    }

    const post = await Blog.create({
      title,
      category,
      author,
      authorRole,
      authorInitials,
      readTime,
      date,
      image,
      summary,
      content,
      tags: Array.isArray(tags) ? tags : [],
      isUserUploaded: true,
    });

    return res.status(201).json(serializeBlog(post));
  } catch (error) {
    console.error("Blog publish error:", error);
    return res.status(500).json({ message: "Unable to publish blog post." });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Blog.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Blog post not found." });
    }
    return res.json({ message: "Blog post deleted.", id: req.params.id });
  } catch (error) {
    console.error("Blog delete error:", error);
    return res.status(500).json({ message: "Unable to delete blog post." });
  }
});

export default router;
