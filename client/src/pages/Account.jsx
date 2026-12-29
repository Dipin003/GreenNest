import { useClerk, useUser } from "@clerk/react";
import { Link, Navigate } from "react-router-dom";
import {
  UserRound,
  ShoppingBag,
  Heart,
  Store,
  Settings,
  LogOut,
  Leaf,
  ArrowRight,
  LoaderCircle,
} from "lucide-react";
import { useAuth } from "@clerk/react";

const Account = () => {
  const { user, isLoaded, isSignedIn } = useUser();
  const { signOut } = useClerk();

const { getToken } = useAuth();

const generateToken = async () => {
  try {
    const token = await getToken();
    console.log("Admin Token:", token);
  } catch (error) {
    console.error("Token Error:", error);
  }
};

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoaderCircle className="animate-spin text-green-700" size={32} />
      </div>
    );
  }

  if (!isSignedIn) {
    return <Navigate to="/auth" replace />;
  }

  const fullName = user.fullName || "GreenNest User";
  const email = user.primaryEmailAddress?.emailAddress;
  const profileImage = user.imageUrl;

  return (
    <div className="min-h-screen bg-[#f5f8f3] py-12 px-4">
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-green-900">
            My Account
          </h1>
          <p className="text-gray-500 mt-2">
            Manage your profile and GreenNest activities.
          </p>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-green-100 p-6 mb-8">
          <div className="flex flex-col sm:flex-row items-center gap-5">
            <img
              src={profileImage}
              alt="Profile"
              className="w-24 h-24 rounded-full object-cover border-4 border-green-100"
            />

            <div className="text-center sm:text-left flex-1">
              <h2 className="text-2xl font-bold text-gray-800">
                {fullName}
              </h2>

              <p className="text-gray-500 mt-1">{email}</p>

              <span className="inline-block mt-3 px-4 py-1 rounded-full bg-green-100 text-green-800 text-sm font-semibold">
                Customer Account
              </span>
            </div>

            <div className="text-green-700">
              <Leaf size={40} />
            </div>
          </div>
        </div>

        {/* Account Options */}
        <h2 className="text-xl font-bold text-gray-800 mb-5">
          Account Overview
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">

          {/* Wishlist */}
          <Link
            to="/wishlist"
            className="bg-white p-6 rounded-xl border border-green-100 hover:shadow-md transition flex items-center gap-4"
          >
            <div className="bg-red-50 p-3 rounded-xl">
              <Heart className="text-red-500" size={25} />
            </div>

            <div className="flex-1">
              <h3 className="font-semibold text-gray-800">
                My Wishlist
              </h3>
              <p className="text-sm text-gray-500">
                View your saved plants.
              </p>
            </div>

            <ArrowRight className="text-gray-400" />
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            className="bg-white p-6 rounded-xl border border-green-100 hover:shadow-md transition flex items-center gap-4"
          >
            <div className="bg-green-50 p-3 rounded-xl">
              <ShoppingBag className="text-green-700" size={25} />
            </div>

            <div className="flex-1">
              <h3 className="font-semibold text-gray-800">
                My Cart
              </h3>
              <p className="text-sm text-gray-500">
                Check your shopping cart.
              </p>
            </div>

            <ArrowRight className="text-gray-400" />
          </Link>

          {/* Profile */}
          <div className="bg-white p-6 rounded-xl border border-green-100 flex items-center gap-4">
            <div className="bg-blue-50 p-3 rounded-xl">
              <UserRound className="text-blue-600" size={25} />
            </div>

            <div className="flex-1">
              <h3 className="font-semibold text-gray-800">
                Profile Information
              </h3>
              <p className="text-sm text-gray-500">
                Your registered account details.
              </p>
            </div>
          </div>

          {/* Settings */}
          <div className="bg-white p-6 rounded-xl border border-green-100 flex items-center gap-4">
            <div className="bg-purple-50 p-3 rounded-xl">
              <Settings className="text-purple-600" size={25} />
            </div>

            <div className="flex-1">
              <h3 className="font-semibold text-gray-800">
                Account Settings
              </h3>
              <p className="text-sm text-gray-500">
                Manage your account through Clerk.
              </p>
            </div>
          </div>

        </div>

        {/* Become a Seller */}
        <div className="bg-green-800 rounded-2xl p-7 sm:p-9 text-white mb-8">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="bg-white/10 p-4 rounded-2xl">
              <Store size={42} />
            </div>

            <div className="flex-1 text-center sm:text-left">
              <h2 className="text-2xl font-bold">
                Become a GreenNest Seller
              </h2>

              <p className="text-green-100 mt-2">
                Have a nursery or sell gardening products?
                Join GreenNest and grow your business with us.
              </p>

              <p className="text-green-200 text-sm mt-3">
                Apply now and get your seller account approved by our admin team.
              </p>
            </div>

            <Link
              to="/become-seller"
              className="px-6 py-3 rounded-xl bg-white text-green-800 font-semibold hover:bg-green-100 transition flex items-center gap-2"
            >
              Apply Now
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
        {/* Sign Out */}
        <div className="flex justify-end">
          <button
            onClick={() => signOut({ redirectUrl: "/" })}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-red-50 text-red-600 font-semibold hover:bg-red-100 transition"
          >
            <LogOut size={19} />
            Sign Out
          </button>
        </div>

        <button
  onClick={generateToken}
  className="bg-green-600 text-white px-4 py-2 rounded-lg"
>
  Generate Admin Token
</button>

      </div>
    </div>
  );
};

export default Account;