import SellerApplication from "../models/SellerApplication.js";

// Submit Seller Application
export const createSellerApplication = async (req, res) => {
  try {
    const { storeName, phone, address, description } = req.body;

    // Validate required fields
    if (!storeName || !phone || !address || !description) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields.",
      });
    }

    // Check existing application
    const existingApplication = await SellerApplication.findOne({
      user: req.user._id,
    });

    if (existingApplication) {
      return res.status(409).json({
        success: false,
        message: "You have already submitted a seller application.",
        application: existingApplication,
      });
    }

    const application = await SellerApplication.create({
      user: req.user._id,
      storeName,
      phone,
      address,
      description,
    });

    return res.status(201).json({
      success: true,
      message: "Seller application submitted successfully.",
      application,
    });
  } catch (error) {
    console.error("Seller Application Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Logged-in User's Application
export const getMySellerApplication = async (req, res) => {
  try {
    const application = await SellerApplication.findOne({
      user: req.user._id,
    });

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "No seller application found.",
      });
    }

    return res.status(200).json({
      success: true,
      application,
    });
  } catch (error) {
    console.error("Get Seller Application Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
