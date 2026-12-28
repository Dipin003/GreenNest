import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Store,
  Leaf,
  ArrowLeft,
  Send,
  LoaderCircle,
  Clock,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";
import api from "../services/api";

const BecomeSeller = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(true);
  const [application, setApplication] = useState(null);

  const [formData, setFormData] = useState({
    storeName: "",
    phone: "",
    address: "",
    description: "",
  });

  // Check existing seller application
  useEffect(() => {
    const checkApplication = async () => {
      try {
        const { data } = await api.get(
          "/api/seller-applications/my-application"
        );

        setApplication(data.application);
      } catch (error) {
        if (error.response?.status !== 404) {
          toast.error(
            error.response?.data?.message ||
              "Failed to check application status."
          );
        }
      } finally {
        setChecking(false);
      }
    };

    checkApplication();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Submit seller application
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const { data } = await api.post(
        "/api/seller-applications",
        formData
      );

      setApplication(data.application);

      toast.success(
        data.message || "Seller application submitted successfully!"
      );
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to submit seller application."
      );

      // If application already exists, show its status
      if (error.response?.data?.application) {
        setApplication(error.response.data.application);
      }
    } finally {
      setLoading(false);
    }
  };

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f5f8f3]">
        <LoaderCircle
          size={35}
          className="animate-spin text-green-700"
        />
      </div>
    );
  }

  // Show application status
  if (application) {
    const statusConfig = {
      pending: {
        title: "Application Under Review",
        description:
          "Your seller application has been submitted successfully. Our admin team will review it soon.",
        icon: Clock,
        color: "text-yellow-700",
        bg: "bg-yellow-50",
      },
      approved: {
        title: "Application Approved!",
        description:
          "Congratulations! Your seller application has been approved. You can now start selling on GreenNest.",
        icon: CheckCircle2,
        color: "text-green-700",
        bg: "bg-green-50",
      },
      rejected: {
        title: "Application Rejected",
        description:
          "Unfortunately, your seller application was rejected. Please contact our admin team for more information.",
        icon: XCircle,
        color: "text-red-700",
        bg: "bg-red-50",
      },
    };

    const status = statusConfig[application.status] || statusConfig.pending;
    const StatusIcon = status.icon;

    return (
      <div className="min-h-screen bg-[#f5f8f3] px-4 py-10">
        <div className="max-w-2xl mx-auto">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-600 hover:text-green-700 mb-8"
          >
            <ArrowLeft size={18} />
            Back
          </button>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
            <div className={`w-16 h-16 mx-auto rounded-2xl flex items-center justify-center ${status.bg}`}>
              <StatusIcon size={32} className={status.color} />
            </div>

            <h1 className="text-2xl font-bold text-gray-800 mt-5">
              {status.title}
            </h1>

            <p className="text-gray-500 mt-3">
              {status.description}
            </p>

            <div className="text-left bg-gray-50 rounded-xl p-5 mt-8 space-y-3">
              <h3 className="font-semibold text-gray-800">
                Application Details
              </h3>

              <p className="text-sm text-gray-600">
                <strong>Store Name:</strong> {application.storeName}
              </p>

              <p className="text-sm text-gray-600">
                <strong>Contact:</strong> {application.phone}
              </p>

              <p className="text-sm text-gray-600">
                <strong>Status:</strong>{" "}
                <span className="capitalize font-semibold">
                  {application.status}
                </span>
              </p>
            </div>

            {application.status === "approved" && (
              <button
                onClick={() => navigate("/seller/products/new")}
                className="mt-6 w-full bg-green-700 hover:bg-green-800 text-white font-semibold py-3 rounded-lg"
              >
                Add Your First Product
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f8f3] px-4 py-10">
      <div className="max-w-3xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 hover:text-green-700 mb-6"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        {/* Heading */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto bg-green-100 rounded-2xl flex items-center justify-center mb-4">
            <Store size={30} className="text-green-700" />
          </div>

          <h1 className="text-3xl font-bold text-gray-800">
            Become a GreenNest Seller
          </h1>

          <p className="text-gray-500 mt-2">
            Share your plants and gardening products with our community.
          </p>
        </div>

        {/* Application Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 space-y-6"
        >
          <div>
            <h2 className="text-xl font-semibold text-gray-800">
              Seller Application
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Provide your details to apply for a seller account.
            </p>
          </div>

          {/* Store Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Store / Nursery Name
            </label>

            <input
              type="text"
              name="storeName"
              value={formData.storeName}
              onChange={handleChange}
              placeholder="e.g. Green Garden Nursery"
              required
              className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Contact Number
            </label>

            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter your contact number"
              pattern="[0-9]{10}"
              maxLength={10}
              required
              className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
            />
          </div>

          {/* Address */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Store Address
            </label>

            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter your nursery or business address"
              rows="3"
              required
              className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 resize-none"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              About Your Business
            </label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Tell us about your nursery, plants, or gardening products..."
              rows="4"
              required
              className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 resize-none"
            />
          </div>

          {/* Approval Notice */}
          <div className="bg-green-50 border border-green-100 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <Leaf size={20} className="text-green-700 mt-1" />

              <div>
                <h3 className="font-semibold text-green-800">
                  Application Review
                </h3>

                <p className="text-sm text-green-700 mt-1">
                  Your application will be reviewed by our admin team.
                  You can start selling after your application is approved.
                </p>
              </div>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-700 hover:bg-green-800 disabled:bg-green-400 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2 transition-colors"
          >
            {loading ? (
              <>
                <LoaderCircle size={19} className="animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                <Send size={18} />
                Submit Application
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default BecomeSeller;