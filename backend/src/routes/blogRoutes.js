import express from "express";
import mongoose from "mongoose";
import { verifyAdminPassword } from "../auth/adminPassword.js";
import AdminCredential from "../models/AdminCredential.js";
import Blog from "../models/Blog.js";
import { createAdminToken, requireAdmin } from "./requireAdmin.js";

const router = express.Router();

function serializeBlog(blog) {
  const record = blog.toObject({ versionKey: false });
  return { ...record, id: record._id.toString(), _id: undefined };
}

router.post("/admin-login", async (req, res) => {
  const { password } = req.body || {};
  const credential = await AdminCredential.findOne({ username: "admin" })
    .select("+passwordHash")
    .exec();
  if (!credential || !(await verifyAdminPassword(password, credential.passwordHash))) {
    res.status(401).json({ message: "Invalid admin password" });
    return;
  }

  res.json({ token: createAdminToken() });
});

router.get("/admin-verify", requireAdmin, (_req, res) => {
  res.json({ authenticated: true });
});

router.get("/", async (_req, res) => {
  const blogs = await Blog.find().sort({ createdAt: -1 }).exec();
  res.json(blogs.map(serializeBlog));
});

router.post("/", requireAdmin, async (req, res) => {
  const blog = await Blog.create(req.body);
  res.status(201).json(serializeBlog(blog));
});

router.delete("/:id", requireAdmin, async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    res.status(400).json({ message: "Invalid blog id" });
    return;
  }
  const blog = await Blog.findByIdAndDelete(req.params.id).exec();
  if (!blog) {
    res.status(404).json({ message: "Blog post not found" });
    return;
  }
  res.json({ message: "Blog post deleted" });
});

export default router;
