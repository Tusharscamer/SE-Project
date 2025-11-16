import express from "express";
import cors from "cors";
import morgan from "morgan";
import "express-async-errors"; // handle async errors
import authRoutes from "./routes/authRoutes.js";
import requestRoutes from "./routes/requestRoutes.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();

// Basic middlewares
app.use(cors({ origin: process.env.FRONTEND_URL || "*" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/requests", requestRoutes);

// health
app.get("/health", (req, res) => res.json({ status: "ok", env: process.env.NODE_ENV }));

// Error handler (must be last)
app.use(errorHandler);

export default app;
