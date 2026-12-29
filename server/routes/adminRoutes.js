
import express from "express";


import authMiddleware from "../middleware/authMiddleware.js";
import userMiddleware from "../middleware/userMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";
import {
    getSellerApplications,
    approveSellerApplication,
    rejectSellerApplication,
} from "../controllers/adminController.js";

const router = express.Router();

// Get all seller applications (Admin only)
router.get(
    "/seller-applications",
    authMiddleware,
    userMiddleware,
    roleMiddleware("admin"),
    getSellerApplications
);

// Approve seller application
router.patch(
    "/seller-applications/:id/approve",
    authMiddleware,
    userMiddleware,
    roleMiddleware("admin"),
    approveSellerApplication
);

// Reject seller application
router.patch(
    "/seller-applications/:id/reject",
    authMiddleware,
    userMiddleware,
    roleMiddleware("admin"),
    rejectSellerApplication
);

export default router;
