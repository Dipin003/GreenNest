
import { useState } from "react";
import { SignIn, SignUp, useUser } from "@clerk/react";
import { Navigate } from "react-router-dom";
import { LoaderCircle } from "lucide-react";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const { isSignedIn, isLoaded } = useUser();

  // Wait for Clerk to load
  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoaderCircle className="animate-spin text-green-700" size={32} />
      </div>
    );
  }

  // Redirect already logged-in users
  if (isSignedIn) {
    return <Navigate to="/account" replace />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f5f8f3] px-4 py-10">
      <div className="w-full max-w-md flex flex-col items-center gap-6">

        {/* Heading */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-green-800">
            {isLogin ? "Welcome Back!" : "Join GreenNest!"}
          </h1>

          <p className="text-gray-500 mt-2">
            {isLogin
              ? "Login to continue your GreenNest journey."
              : "Create an account and start growing."}
          </p>
        </div>

        {/* Clerk Authentication */}
        {isLogin ? (
          <SignIn
            routing="hash"
            forceRedirectUrl="/account"
          />
        ) : (
          <SignUp
            routing="hash"
            forceRedirectUrl="/account"
          />
        )}

        {/* Switch Login / Signup */}
        <div className="text-sm text-gray-600 text-center">
          {isLogin
            ? "Don't have an account? "
            : "Already have an account? "}

          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-green-700 font-semibold hover:text-green-900"
          >
            {isLogin ? "Sign Up" : "Sign In"}
          </button>
        </div>

        <p className="text-sm text-gray-500">
          Grow your green space with GreenNest 🌱
        </p>

      </div>
    </div>
  );
};

export default Auth;
