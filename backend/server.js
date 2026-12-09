import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import { rateLimit } from "express-rate-limit";
import connectDB from "./config/db.js";
import taskRoutes from "./routes/taskRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const frontendDirectory = path.resolve(currentDirectory, "../frontend/dist");

if (process.env.NODE_ENV === "production") {
  app.set("trust proxy", 1);
} else {
  app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
}

app.use(express.json({ limit: "10kb" }));
app.use("/api", rateLimit({
  windowMs: 60 * 1000,
  limit: 100,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { message: "Too many requests. Try again in a minute." }
}));

app.get("/api/health", (request, response) => {
  response.status(200).json({ status: "ok", message: "API is running" });
});

app.use("/api/tasks", taskRoutes);
app.use("/api", (request, response) => {
  response.status(404).json({ message: "API route not found" });
});

if (process.env.NODE_ENV === "production") {
  app.use(express.static(frontendDirectory));
  app.get("*", (request, response) => {
    response.sendFile(path.join(frontendDirectory, "index.html"));
  });
} else {
  app.use((request, response) => {
    response.status(404).json({ message: "Route not found" });
  });
}

app.use((error, request, response, next) => {
  if (error.name === "ValidationError" || error.name === "CastError") {
    return response.status(400).json({ message: error.message });
  }

  console.error(error);
  response.status(500).json({ message: "An unexpected server error occurred" });
});

async function startServer() {
  try {
    await connectDB();
    app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
  } catch (error) {
    console.error(`Database connection failed: ${error.message}`);
    console.error("Check MONGO_URI in backend/.env.");
    process.exit(1);
  }
}

startServer();
