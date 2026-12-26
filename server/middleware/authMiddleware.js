import { getAuth } from "@clerk/express";

const authMiddleware = (req, res, next) => {
  const { userId } = getAuth(req);

    console.log("Clerk user ID:", auth.userId);
  console.log("Clerk auth status:", auth.status);

  if (!userId) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized. Please sign in.",
    });
  }

  next();
};

export default authMiddleware;