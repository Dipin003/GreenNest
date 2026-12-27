
import express from "express";

import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import userMiddleware from "../middleware/userMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

// Public routes
router.get("/", getProducts);
router.get("/:id", getProductById);

// Protected routes
router.post(
  "/",
  authMiddleware,
  userMiddleware,
  roleMiddleware("seller", "admin"),
  createProduct
);

router.put(
  "/:id",
  authMiddleware,
  userMiddleware,
  roleMiddleware("seller", "admin"),
  updateProduct
);

router.delete(
  "/:id",
  authMiddleware,
  userMiddleware,
  roleMiddleware("seller", "admin"),
  deleteProduct
);

export default router;
