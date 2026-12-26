
import express from "express";
import { syncUser } from "../controllers/userController.js";
import authMiddleware from "../middleware/authMiddleware.js";



const router = express.Router();

router.post("/test", (req, res) => {
  res.status(200).json({
    success: true,
    message: "POST user route working!",
  });
});
router.post("/sync", authMiddleware , syncUser)

export default router;