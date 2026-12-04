import "dotenv/config";
import mongoose from "mongoose";
import { createApp } from "./app.js";

async function startServer() {
  const missingConfig = ["MONGODB_URI", "ADMIN_PASSWORD"].filter(
    (key) => !process.env[key]?.trim(),
  );
  if (missingConfig.length) {
    throw new Error(`Missing required environment variables: ${missingConfig.join(", ")}`);
  }

  await mongoose.connect(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 10000,
  });

  console.log(

  `MongoDB connected: ${mongoose.connection.host}/${mongoose.connection.name}`

);

  const port = Number(process.env.PORT) || 5001;
  const server = createApp().listen(port, () => {
    console.log(`The Jai Group API listening on port ${port}`);
  });

  const shutdown = (signal) => {
    console.log(`${signal} received; closing API server`);
    server.close(async (error) => {
      if (error) {
        console.error("Failed to close API server:", error);
        process.exitCode = 1;
      }
      try {
        await mongoose.disconnect();
      } catch (disconnectError) {
        console.error("Failed to disconnect from MongoDB:", disconnectError);
        process.exitCode = 1;
      }
    });
  };

  process.once("SIGINT", () => shutdown("SIGINT"));
  process.once("SIGTERM", () => shutdown("SIGTERM"));
}

startServer().catch((error) => {
  console.error("Backend startup failed:", error);
  process.exitCode = 1;
});
