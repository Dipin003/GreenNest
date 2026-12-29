
import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import { Check, X, LoaderCircle, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import api from "../../services/api";

const SellerApplications = () => {
  const { applications, refreshApplications } = useOutletContext();
  const [processingId, setProcessingId] = useState(null);

  const handleAction = async (id, action) => {
    try {
      setProcessingId(id);

      const { data } = await api.patch(
        `/api/admin/seller-applications/${id}/${action}`
      );

      toast.success(data.message);
      await refreshApplications();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Something went wrong."
      );
    } finally {
      setProcessingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Seller Applications
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Review and manage seller registration requests.
          </p>
        </div>

        <button
          onClick={refreshApplications}
          className="flex items-center gap-2 rounded-xl border bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-6 py-4">Applicant</th>
                <th className="px-6 py-4">Store Details</th>
                <th className="px-6 py-4">Contact</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {applications.map((application) => (
                <tr key={application._id}>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      {application.user?.profileImage ? (
                        <img
                          src={application.user.profileImage}
                          alt=""
                          className="h-10 w-10 rounded-full object-cover"
                        />
                      ) : (
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 font-semibold text-green-700">
                          {application.user?.name?.[0] || "U"}
                        </div>
                      )}

                      <div>
                        <p className="font-semibold text-gray-800">
                          {application.user?.name || "Unknown"}
                        </p>
                        <p className="text-xs text-gray-500">
                          {application.user?.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-5">
                    <p className="font-semibold text-gray-800">
                      {application.storeName}
                    </p>
                    <p className="mt-1 max-w-48 truncate text-xs text-gray-500">
                      {application.address}
                    </p>
                  </td>

                  <td className="px-6 py-5 text-sm text-gray-600">
                    {application.phone}
                  </td>

                  <td className="px-6 py-5">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                        application.status === "approved"
                          ? "bg-green-100 text-green-700"
                          : application.status === "rejected"
                          ? "bg-red-100 text-red-700"
                          : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {application.status}
                    </span>
                  </td>

                  <td className="px-6 py-5">
                    {application.status === "pending" ? (
                      <div className="flex items-center gap-2">
                        <button
                          disabled={processingId === application._id}
                          onClick={() =>
                            handleAction(application._id, "approve")
                          }
                          className="flex items-center gap-1 rounded-lg bg-green-600 px-3 py-2 text-xs font-semibold text-white hover:bg-green-700 disabled:opacity-50"
                        >
                          {processingId === application._id ? (
                            <LoaderCircle size={14} className="animate-spin" />
                          ) : (
                            <Check size={14} />
                          )}
                          Approve
                        </button>

                        <button
                          disabled={processingId === application._id}
                          onClick={() =>
                            handleAction(application._id, "reject")
                          }
                          className="flex items-center gap-1 rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50"
                        >
                          <X size={14} />
                          Reject
                        </button>
                      </div>
                    ) : (
                      <span className="text-xs text-gray-400">
                        No action available
                      </span>
                    )}
                  </td>
                </tr>
              ))}

              {applications.length === 0 && (
                <tr>
                  <td
                    colSpan="5"
                    className="px-6 py-12 text-center text-sm text-gray-500"
                  >
                    No seller applications found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SellerApplications;
