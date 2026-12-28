import express from "express";

import {
  createSellerApplication,
  getMySellerApplication,
} from "../controllers/sellerApplicationController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import userMiddleware from "../middleware/userMiddleware.js";

const router = express.Router();

// Submit seller application
router.post("/", authMiddleware, userMiddleware, createSellerApplication);

// Get logged-in user's application
router.get("/my-application", authMiddleware, userMiddleware, getMySellerApplication);

export default router;