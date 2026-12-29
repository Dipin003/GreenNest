import { clerkClient, getAuth } from "@clerk/express";
import User from "../models/User.js";

export const syncUser = async (req, res) => {
    try {
        // Get authenticated Clerk user ID
        const { userId } = getAuth(req);

        if (!userId) {
            return res.status(401).json({
                success: false,
                message: "Clerk user ID not found.",
            });
        }

        const clerkUserId = userId;
        // Fetch user details from Clerk
        const clerkUser = await clerkClient.users.getUser(clerkUserId);

        // Get email
        const email =
            clerkUser.emailAddresses.find(
                (item) => item.id === clerkUser.primaryEmailAddressId
            )?.emailAddress;

        if (!email) {
            return res.status(400).json({
                success: false,
                message: "User email not found.",
            });
        }

        // Prepare user information
        const name =
            [clerkUser.firstName, clerkUser.lastName]
                .filter(Boolean)
                .join(" ") || email.split("@")[0];

        // Create or update MongoDB user
        const user = await User.findOneAndUpdate(
            { clerkId: clerkUserId },
            {
                $set: {
                    name,
                    email,
                    profileImage: clerkUser.imageUrl,
                },
                $setOnInsert: {
                    clerkId: clerkUserId,
                    role: "user",
                },
            },
            {
                new: true,
                upsert: true,
                runValidators: true,
                setDefaultsOnInsert: true,
            }
        );

        res.status(200).json({
            success: true,
            message: "User synced successfully",
            user,
        });
    } catch (error) {
        console.error("Sync User Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to sync user",
        });
    }
};

export const getCurrentUser = async (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      user: {
        _id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        role: req.user.role,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};