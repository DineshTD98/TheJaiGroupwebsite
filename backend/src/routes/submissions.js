import { Router } from "express";
import ContactInquiry from "../models/ContactInquiry.js";
import NewsletterSubscriber from "../models/NewsletterSubscriber.js";

const router = Router();
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isString(value) {
  return typeof value === "string";
}

router.post("/contact", async (req, res, next) => {
  const { name, email, company = "", corridor = "", subject = "", message } = req.body ?? {};
  const errors = {};

  if (!isString(name) || !name.trim() || name.trim().length > 120) {
    errors.name = "Name is required and must be 120 characters or fewer.";
  }
  if (!isString(email) || email.length > 254 || !emailPattern.test(email.trim())) {
    errors.email = "A valid email address is required.";
  }
  if (!isString(message) || !message.trim() || message.trim().length > 5000) {
    errors.message = "Message is required and must be 5,000 characters or fewer.";
  }
  for (const [field, value, maxLength] of [
    ["company", company, 160],
    ["corridor", corridor, 120],
    ["subject", subject, 200],
  ]) {
    if (!isString(value) || value.length > maxLength) {
      errors[field] = `${field} must be ${maxLength} characters or fewer.`;
    }
  }

  if (Object.keys(errors).length) {
    return res.status(400).json({ message: "Please check the submitted fields.", errors });
  }

  try {
    const inquiry = await ContactInquiry.create({ name, email, company, corridor, subject, message });
    return res.status(201).json({
      message: "Your inquiry was received.",
      id: inquiry.id,
    });
  } catch (error) {
    return next(error);
  }
});

router.post("/newsletter", async (req, res, next) => {
  const email = req.body?.email;
  if (!isString(email) || email.length > 254 || !emailPattern.test(email.trim())) {
    return res.status(400).json({ message: "A valid email address is required." });
  }

  try {
    const subscriber = await NewsletterSubscriber.create({ email });
    return res.status(201).json({
      message: "You have been subscribed.",
      id: subscriber.id,
    });
  } catch (error) {
    if (error?.code === 11000) {
      return res.status(409).json({ message: "This email address is already subscribed." });
    }
    return next(error);
  }
});

export default router;
