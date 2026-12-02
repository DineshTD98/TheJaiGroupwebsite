import express from "express";
import Contact from "../models/Contact.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { name, email, company, corridor, subject, message } = req.body;
    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return res.status(400).json({
        message: "Name, email, and message are required.",
      });
    }

    const inquiry = await Contact.create({
      name,
      email,
      company,
      corridor,
      subject,
      message,
    });

    return res.status(201).json({
      message: "Inquiry received successfully.",
      id: inquiry._id,
    });
  } catch (error) {
    console.error("Contact submission error:", error);
    return res.status(500).json({
      message: "Unable to send your inquiry. Please try again.",
    });
  }
});

router.get("/", async (_req, res) => {
  try {
    const inquiries = await Contact.find().sort({ createdAt: -1 });
    return res.json(inquiries);
  } catch (error) {
    console.error("Contact fetch error:", error);
    return res.status(500).json({ message: "Unable to fetch inquiries." });
  }
});

export default router;
