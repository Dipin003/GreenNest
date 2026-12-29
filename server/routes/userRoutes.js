
import express from "express";
import { getCurrentUser, syncUser } from "../controllers/userController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import userMiddleware from "../middleware/userMiddleware.js";



const router = express.Router();

router.post("/test", (req, res) => {
  res.status(200).json({
    success: true,
    message: "POST user route working!",
  });
});
router.post("/sync", authMiddleware , syncUser)

router.get("/me", authMiddleware, userMiddleware, getCurrentUser);

export default router;