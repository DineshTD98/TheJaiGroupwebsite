import express from "express";
import ContactInquiry from "../models/ContactInquiry.js";
import { requireAdmin } from "./requireAdmin.js";

const router = express.Router();

router.post("/", async (req, res) => {
  const inquiry = await ContactInquiry.create(req.body);
  res.status(201).json({ message: "Inquiry received", id: inquiry.id });
});

router.get("/", requireAdmin, async (_req, res) => {
  const inquiries = await ContactInquiry.find().sort({ createdAt: -1 }).lean().exec();
  res.json(inquiries);
});

export default router;
