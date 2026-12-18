import cors from "cors";
import express from "express";
import mongoose from "mongoose";
import blogRoutes from "./routes/blogRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import newsletterRoutes from "./routes/newsletterRoutes.js";

export function createApp() {
  const app = express();
  // Production origins are always allowed so the live site works even if
  // FRONTEND_URL is not set on the server.
  const allowedOrigins = [
    "https://thejaigroup.com",
    "https://www.thejaigroup.com",
    ...(
      process.env.FRONTEND_URL || "http://localhost:5173,http://127.0.0.1:5173"
    )
      .split(",")
      .map((origin) => origin.trim())
      .filter(Boolean),
  ];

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

  // The frontend calls axios with baseURL "/api" and paths like "/tjg/contact",
  // so live requests arrive as /api/tjg/... (or /tjg/... if the MilesWeb proxy
  // strips the /api prefix). Local dev (Vite proxy) uses /tjg/...
  // Mount every route under all of these so each setup works.
  const prefixes = ["/api/tjg", "/tjg", "/api"];

  for (const prefix of prefixes) {
    app.get(`${prefix}/health`, (_req, res) => {
      const connected = mongoose.connection.readyState === 1;
      res.status(connected ? 200 : 503).json({
        status: connected ? "ok" : "unavailable",
        database: connected ? "connected" : "disconnected",
      });
    });
    app.use(`${prefix}/blogs`, blogRoutes);
    app.use(`${prefix}/contact`, contactRoutes);
    app.use(`${prefix}/newsletter`, newsletterRoutes);
  }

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
