
import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth, useUser } from "@clerk/react";
import { Menu, Leaf } from "lucide-react";
import { toast } from "sonner";

import api from "../../services/api";
import SellerSidebar from "./sellerSidebar";

const SellerLayout = () => {
  const { isLoaded, isSignedIn } = useAuth();
  const { user } = useUser();

  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!isLoaded) return;

    if (!isSignedIn) {
      setLoading(false);
      return;
    }

    const checkSellerAccess = async () => {
      try {
        const { data } = await api.get("/api/users/me");

        if (data.success && data.user?.role === "seller") {
          setAuthorized(true);
        } else {
          setAuthorized(false);
        }
      } catch (error) {
        console.error(
          "Seller access error:",
          error.response?.data?.message || error.message
        );

        toast.error("Unable to verify seller access.");
        setAuthorized(false);
      } finally {
        setLoading(false);
      }
    };

    checkSellerAccess();
  }, [isLoaded, isSignedIn]);

  if (!isLoaded || loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f5f8f3]">
        <div className="text-center">
          <Leaf className="mx-auto mb-3 animate-pulse text-green-700" size={38} />
          <p className="text-sm text-gray-500">
            Loading seller dashboard...
          </p>
        </div>
      </div>
    );
  }

  if (!isSignedIn) {
    return <Navigate to="/auth" replace />;
  }

  if (!authorized) {
    return <Navigate to="/account" replace />;
  }

  return (
    <div className="min-h-screen bg-[#f5f8f3]">
      <SellerSidebar open={open} onClose={() => setOpen(false)} />

      <div className="min-h-screen lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-green-100 bg-white px-5 md:px-8">
          <button
            onClick={() => setOpen(true)}
            className="rounded-lg p-2 text-gray-600 hover:bg-green-50 lg:hidden"
          >
            <Menu size={23} />
          </button>

          <div className="hidden lg:block">
            <h1 className="font-semibold text-gray-800">
              Seller Dashboard
            </h1>
            <p className="text-xs text-gray-500">
              Manage your GreenNest store
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm font-semibold text-gray-800">
                {user?.fullName || "Seller"}
              </p>
              <p className="text-xs text-green-700">Seller Account</p>
            </div>

            {user?.imageUrl && (
              <img
                src={user.imageUrl}
                alt="Seller profile"
                className="h-9 w-9 rounded-full object-cover"
              />
            )}
          </div>
        </header>

        <main className="p-5 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default SellerLayout;
