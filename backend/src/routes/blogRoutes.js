import express from "express";
import Blog from "../models/Blog.js";

const router = express.Router();

const serializeBlog = (doc) => ({
  id: doc._id.toString(),
  title: doc.title,
  formatType: doc.formatType || "post",
  category: doc.category,
  author: doc.author,
  authorRole: doc.authorRole,
  authorInitials: doc.authorInitials,
  readTime: doc.readTime,
  date: doc.date,
  image: doc.image,
  summary: doc.summary,
  content: doc.content || "",
  attachment: doc.attachment?.dataUrl
    ? {
        fileName: doc.attachment.fileName || "",
        mimeType: doc.attachment.mimeType || "",
        fileSize: doc.attachment.fileSize || 0,
        dataUrl: doc.attachment.dataUrl || "",
      }
    : null,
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
      formatType = "post",
      category,
      author,
      authorRole,
      authorInitials,
      readTime,
      date,
      image,
      summary,
      content,
      attachment,
      tags,
    } = req.body;

    const normalizedType = ["post", "pdf", "document"].includes(formatType) ? formatType : "post";
    const hasAttachment = Boolean(attachment?.dataUrl);

    if (!title?.trim() || !summary?.trim() || !author?.trim()) {
      return res.status(400).json({
        message: "Title, author, and summary are required.",
      });
    }

    if (normalizedType === "post" && !content?.trim()) {
      return res.status(400).json({
        message: "Article content is required for written posts.",
      });
    }

    if ((normalizedType === "pdf" || normalizedType === "document") && !hasAttachment) {
      return res.status(400).json({
        message: `Please upload a ${normalizedType === "pdf" ? "PDF" : "document"} file.`,
      });
    }

    const post = await Blog.create({
      title,
      formatType: normalizedType,
      category,
      author,
      authorRole,
      authorInitials,
      readTime,
      date,
      image,
      summary,
      content: content || "",
      attachment: hasAttachment
        ? {
            fileName: attachment.fileName || "",
            mimeType: attachment.mimeType || "",
            fileSize: Number(attachment.fileSize) || 0,
            dataUrl: attachment.dataUrl,
          }
        : undefined,
      tags: Array.isArray(tags) ? tags : [],
      isUserUploaded: true,
    });

    return res.status(201).json(serializeBlog(post));
  } catch (error) {
    console.error("Blog publish error:", error);
    return res.status(500).json({ message: "Unable to publish blog item." });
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
