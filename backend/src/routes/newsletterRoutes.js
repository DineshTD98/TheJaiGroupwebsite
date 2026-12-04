import express from "express";
import NewsletterSubscriber from "../models/NewsletterSubscriber.js";
import { requireAdmin } from "./requireAdmin.js";

const router = express.Router();

router.post("/", async (req, res) => {
  const email = typeof req.body?.email === "string" ? req.body.email.trim().toLowerCase() : "";
  if (!email) {
    res.status(400).json({ message: "A valid email address is required" });
    return;
  }

  try {
    const existing = await NewsletterSubscriber.findOne({ email }).exec();
    if (existing) {
      res.json({ message: "Subscription received" });
      return;
    }
    await NewsletterSubscriber.create({ email });
  } catch (error) {
    if (error.code !== 11000) throw error;
    const existing = await NewsletterSubscriber.findOne({ email }).exec();
    if (!existing) throw error;
  }

  res.status(201).json({ message: "Subscription received" });
});

router.get("/", requireAdmin, async (_req, res) => {
  const subscribers = await NewsletterSubscriber.find()
    .sort({ createdAt: -1 })
    .select("email createdAt")
    .lean()
    .exec();
  res.json(subscribers);
});

export default router;
