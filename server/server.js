import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import { clerkMiddleware } from "@clerk/express";
import userRoutes from './routes/userRoutes.js';
import productRoutes from "./routes/productRoutes.js";
import sellerApplicationRoutes from "./routes/sellerApplicationRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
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
app.use(express.json());
app.use(clerkMiddleware());

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch((error) => console.log("MongoDB Error:", error.message));


// Routes
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/seller-applications", sellerApplicationRoutes);
app.use("/api/admin", adminRoutes);
// Test Route
app.get("/", (req, res) => {
  res.send("Welcome to GreenNest API 🌱");
});

// Start Server
app.listen(PORT, () => {
  console.log(`GreenNest Server running on port ${PORT}`);
});