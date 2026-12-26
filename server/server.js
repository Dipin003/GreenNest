import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import { clerkMiddleware } from "@clerk/express";
import userRoutes from './routes/userRoutes.js';
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// Middlewares
app.use(clerkMiddleware());
app.use(express.json());

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch((error) => console.log("MongoDB Error:", error.message));

app.use("/api/users", userRoutes);

// Test Route
app.get("/", (req, res) => {
  res.send("Welcome to GreenNest API 🌱");
});

// Start Server
app.listen(PORT, () => {
  console.log(`GreenNest Server running on port ${PORT}`);
});