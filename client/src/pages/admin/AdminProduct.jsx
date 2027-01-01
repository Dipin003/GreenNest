
import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  Package,
  CheckCircle2,
  XCircle,
  Clock,
  RefreshCw,
} from "lucide-react";

import api from "../../services/api";

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [rejectingId, setRejectingId] = useState(null);
  const [rejectionReason, setRejectionReason] = useState("");
  const [processingId, setProcessingId] = useState(null);

  const fetchProducts = async () => {
    try {
      setLoading(true);

      const { data } = await api.get("/api/admin/products");

      setProducts(data.products || []);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to load products"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleApprove = async (id) => {
    try {
      setProcessingId(id);

      const { data } = await api.patch(
        `/api/admin/products/${id}/approve`
      );

      setProducts((prev) =>
        prev.map((product) =>
          product._id === id ? data.product : product
        )
      );

      toast.success("Product approved successfully!");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Approval failed"
      );
    } finally {
      setProcessingId(null);
    }
  };

  const handleReject = async () => {
    if (!rejectionReason.trim()) {
      toast.error("Please enter a rejection reason");
      return;
    }

    try {
      setProcessingId(rejectingId);

      const { data } = await api.patch(
        `/api/admin/products/${rejectingId}/reject`,
        { rejectionReason }
      );

      setProducts((prev) =>
        prev.map((product) =>
          product._id === rejectingId ? data.product : product
        )
      );

      toast.success("Product rejected successfully!");

      setRejectingId(null);
      setRejectionReason("");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Rejection failed"
      );
    } finally {
      setProcessingId(null);
    }
  };

  const filteredProducts =
    filter === "all"
      ? products
      : products.filter((product) => product.status === filter);

  const getStatusStyle = (status) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-700";
      case "rejected":
        return "bg-red-100 text-red-700";
      default:
        return "bg-amber-100 text-amber-700";
    }
  };

  return (
    <div className="space-y-7">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Product Management
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Review and manage products submitted by sellers.
          </p>
        </div>

        <button
          onClick={fetchProducts}
          className="flex items-center gap-2 rounded-xl border bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {/* Product Counts */}
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          {
            label: "Pending",
            value: products.filter((p) => p.status === "pending").length,
            icon: Clock,
            color: "text-amber-600 bg-amber-100",
          },
          {
            label: "Approved",
            value: products.filter((p) => p.status === "approved").length,
            icon: CheckCircle2,
            color: "text-green-600 bg-green-100",
          },
          {
            label: "Rejected",
            value: products.filter((p) => p.status === "rejected").length,
            icon: XCircle,
            color: "text-red-600 bg-red-100",
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-2xl border bg-white p-5 shadow-sm"
            >
              <div className={`inline-flex rounded-xl p-3 ${item.color}`}>
                <Icon size={22} />
              </div>

              <p className="mt-4 text-sm text-gray-500">{item.label}</p>
              <h2 className="mt-1 text-2xl font-bold text-gray-900">
                {item.value}
              </h2>
            </div>
          );
        })}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {["all", "pending", "approved", "rejected"].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`rounded-full px-4 py-2 text-sm font-semibold capitalize transition ${filter === status
              ? "bg-green-700 text-white"
              : "bg-white text-gray-600 border hover:bg-gray-50"
              }`}
          >
            {status === "all" ? "All Products" : status}
          </button>
        ))}
      </div>

      {/* Product List */}
      {loading ? (
        <div className="py-16 text-center text-gray-500">
          Loading products...
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="rounded-2xl border bg-white py-16 text-center">
          <Package size={40} className="mx-auto text-gray-300" />
          <h3 className="mt-4 font-semibold text-gray-800">
            No products found
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            No products available in this category.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredProducts.map((product) => (
            <div
              key={product._id}
              className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
            >
              <div className="flex flex-wrap justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">
                    {product.name}
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    {product.category}
                  </p>

                  <p className="mt-2 text-sm text-gray-600">
                    {product.description}
                  </p>
                </div>

                <span
                  className={`h-fit rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusStyle(
                    product.status
                  )}`}
                >
                  {product.status}
                </span>
              </div>

              <div className="mt-5 grid gap-3 border-t pt-4 sm:grid-cols-3">
                <div>
                  <p className="text-xs text-gray-400">Price</p>
                  <p className="font-bold text-gray-900">
                    ₹{product.price}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-400">Stock</p>
                  <p className="font-semibold text-gray-900">
                    {product.stock}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-400">Seller</p>
                  <p className="font-semibold text-gray-900">
                    {product.createdBy?.name || "Unknown"}
                  </p>
                  <p className="text-xs text-gray-500">
                    {product.createdBy?.email}
                  </p>
                </div>
              </div>

              {product.status === "rejected" && (
                <div className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
                  <strong>Rejection reason:</strong>{" "}
                  {product.rejectionReason}
                </div>
              )}

              {product.status === "pending" && (
                <div className="mt-5 flex flex-wrap gap-3 border-t pt-4">
                  <button
                    disabled={processingId === product._id}
                    onClick={() => handleApprove(product._id)}
                    className="flex items-center gap-2 rounded-xl bg-green-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-800 disabled:opacity-50"
                  >
                    <CheckCircle2 size={17} />
                    Approve
                  </button>

                  <button
                    disabled={processingId === product._id}
                    onClick={() => {
                      setRejectingId(product._id);
                      setRejectionReason("");
                    }}
                    className="flex items-center gap-2 rounded-xl bg-red-50 px-5 py-2.5 text-sm font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50"
                  >
                    <XCircle size={17} />
                    Reject
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Reject Modal */}
      {rejectingId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6">
            <h2 className="text-xl font-bold text-gray-900">
              Reject Product
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Please explain why this product is being rejected.
            </p>

            <textarea
              rows="4"
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              placeholder="Enter rejection reason..."
              className="mt-4 w-full rounded-xl border p-3 text-sm outline-none focus:border-green-600"
            />

            <div className="mt-5 flex justify-end gap-3">
              <button
                onClick={() => {
                  setRejectingId(null);
                  setRejectionReason("");
                }}
                className="rounded-xl border px-4 py-2 text-sm font-semibold text-gray-600"
              >
                Cancel
              </button>

              <button
                onClick={handleReject}
                disabled={processingId === rejectingId}
                className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"
              >
                Confirm Reject
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProducts;
