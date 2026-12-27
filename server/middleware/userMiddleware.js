import { getAuth } from "@clerk/express";
import User from "../models/User.js";

const userMiddleware = async (req, res, next) => {
  try {
    const { userId } = getAuth(req);

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized. Please sign in.",
      });
    }

    const user = await User.findOne({ clerkId: userId });

    console.log("Found user:", user);
    console.log("User active status:", user?.isActive);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found. Please sync your account.",
      });
    }

    if (!user.isActive) {
      return res.status(403).json({
        success: false,
        message: "Your account is inactive.",
      });
    }

    req.user = user;
    next();

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export default userMiddleware;