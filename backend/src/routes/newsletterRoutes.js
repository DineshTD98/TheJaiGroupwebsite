import express from "express";
import Newsletter from "../models/Newsletter.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const email = req.body?.email?.trim()?.toLowerCase();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ message: "Please provide a valid email address." });
    }

    const existing = await Newsletter.findOne({ email });
    if (existing) {
      return res.status(200).json({
        message: "You are already subscribed to our newsletter.",
        id: existing._id,
      });
    }

    const subscription = await Newsletter.create({ email });
    return res.status(201).json({
      message: "Subscribed successfully.",
      id: subscription._id,
    });
  } catch (error) {
    console.error("Newsletter subscription error:", error);
    return res.status(500).json({
      message: "Unable to subscribe. Please try again.",
    });
  }
});

router.get("/", async (_req, res) => {
  try {
    const subscribers = await Newsletter.find().sort({ createdAt: -1 });
    return res.json(subscribers);
  } catch (error) {
    console.error("Newsletter fetch error:", error);
    return res.status(500).json({ message: "Unable to fetch subscribers." });
  }
});

export default router;
