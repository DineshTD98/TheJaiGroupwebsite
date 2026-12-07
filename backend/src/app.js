import cors from "cors";
import express from "express";
import mongoose from "mongoose";
import blogRoutes from "./routes/blogRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import newsletterRoutes from "./routes/newsletterRoutes.js";

export function createApp() {
  const app = express();
  const allowedOrigins = (
    process.env.FRONTEND_URL || "http://localhost:5173,http://127.0.0.1:5173"
  )
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

    app.use((req, res, next) => {
  console.log("INCOMING REQUEST:", req.method, req.url);
  next();
});

  app.use(
    cors({
      origin(origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
          callback(null, true);
          return;
        }
        callback(Object.assign(new Error("Origin is not allowed"), { status: 403 }));
      },
    }),
  );
  app.use(express.json({ limit: "16mb" }));

  app.get("/api/health", (_req, res) => {
  const connected = mongoose.connection.readyState === 1;

  res.status(connected ? 200 : 503).json({
    status: connected ? "ok" : "unavailable",
    database: connected ? "connected" : "disconnected",
  });
});

  app.get("/api/health", (_req, res) => {
    const connected = mongoose.connection.readyState === 1;
    res.status(connected ? 200 : 503).json({
      status: connected ? "ok" : "unavailable",
      database: connected ? "connected" : "disconnected",
    });
  });

  app.use("/api/blogs", blogRoutes);
  app.use("/api/contact", contactRoutes);
  app.use("/api/newsletter", newsletterRoutes);

  app.use((_req, res) => {
    res.status(404).json({ message: "Route not found" });
  });

  app.use((error, _req, res, _next) => {
    console.error("Request failed:", error);
    const status =
      error.status ||
      error.statusCode ||
      (error.name === "ValidationError" || error.name === "CastError" ? 400 : 500);
    const message = status >= 500 ? "Internal server error" : error.message;
    res.status(status).json({ message });
  });

  return app;
}
