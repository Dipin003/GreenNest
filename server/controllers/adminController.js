
import SellerApplication from "../models/SellerApplication.js";
import User from "../models/User.js";

// Get all seller applications
export const getSellerApplications = async (req, res) => {
  try {
    const applications = await SellerApplication.find()
      .populate("user", "name email profileImage")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: applications.length,
      applications,
    });
  } catch (error) {
    console.error("Get Seller Applications Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch seller applications.",
    });
  }
};

// Approve seller application
export const approveSellerApplication = async (req, res) => {
  try {
    const { id } = req.params;

    const application = await SellerApplication.findById(id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Seller application not found.",
      });
    }

    if (application.status !== "pending") {
      return res.status(400).json({
        success: false,
        message: `Application is already ${application.status}.`,
      });
    }

    const user = await User.findById(application.user);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Applicant user not found.",
      });
    }

    user.role = "seller";
    await user.save();

    application.status = "approved";
    await application.save();

    return res.status(200).json({
      success: true,
      message: "Seller application approved successfully.",
      application,
    });
  } catch (error) {
    console.error("Approve Seller Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to approve seller application.",
    });
  }
};

// Reject seller application
export const rejectSellerApplication = async (req, res) => {
  try {
    const { id } = req.params;

    const application = await SellerApplication.findById(id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Seller application not found.",
      });
    }

    if (application.status !== "pending") {
      return res.status(400).json({
        success: false,
        message: `Application is already ${application.status}.`,
      });
    }

    application.status = "rejected";
    await application.save();

    return res.status(200).json({
      success: true,
      message: "Seller application rejected successfully.",
      application,
    });
  } catch (error) {
    console.error("Reject Seller Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to reject seller application.",
    });
  }
};
