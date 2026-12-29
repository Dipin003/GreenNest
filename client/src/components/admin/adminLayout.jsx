
import { useCallback, useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { Menu, LoaderCircle, Leaf } from "lucide-react";
import { useUser } from "@clerk/react";
import { toast } from "sonner";

import api from "../../services/api";
import AdminSidebar from "./adminSidebar";

const AdminLayout = () => {
  const { user, isLoaded } = useUser();

  const [open, setOpen] = useState(false);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [accessDenied, setAccessDenied] = useState(false);

  const fetchApplications = useCallback(async () => {
    try {
      const { data } = await api.get(
        "/api/admin/seller-applications"
      );

      setApplications(data.applications || []);
      setAccessDenied(false);
    } catch (error) {
      const status = error.response?.status;

      if (status === 403) {
        setAccessDenied(true);
      } else if (status === 401) {
        toast.error("Please sign in to continue.");
      } else {
        toast.error("Unable to load admin data.");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isLoaded && user) {
      fetchApplications();
    } else if (isLoaded && !user) {
      setLoading(false);
    }
  }, [isLoaded, user, fetchApplications]);

  if (!isLoaded || loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f5f8f3]">
        <LoaderCircle className="animate-spin text-green-700" size={36} />
      </div>
    );
  }

  if (!user) return <Navigate to="/auth" replace />;
  if (accessDenied) return <Navigate to="/" replace />;

  return (
    <div className="min-h-screen bg-[#f5f8f3]">
      <AdminSidebar open={open} onClose={() => setOpen(false)} />

      <div className="min-h-screen lg:pl-72">
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b bg-white px-5 sm:px-8">
          <button
            onClick={() => setOpen(true)}
            className="rounded-lg p-2 hover:bg-gray-100 lg:hidden"
          >
            <Menu size={24} />
          </button>

          <div className="flex items-center gap-2 lg:hidden">
            <Leaf className="text-green-700" />
            <span className="font-bold">GreenNest Admin</span>
          </div>

          <div className="ml-auto flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm font-semibold text-gray-800">
                {user.fullName || "Administrator"}
              </p>
              <p className="text-xs text-green-700">Administrator</p>
            </div>

            <img
              src={user.imageUrl}
              alt="Admin"
              className="h-10 w-10 rounded-full object-cover"
            />
          </div>
        </header>

        <main className="p-5 sm:p-8">
          <Outlet
            context={{
              applications,
              refreshApplications: fetchApplications,
            }}
          />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
