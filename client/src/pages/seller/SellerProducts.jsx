
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Package,
  Plus,
  RefreshCw,
  Clock,
  CheckCircle2,
  XCircle,
  IndianRupee,
  Boxes,
} from "lucide-react";
import { toast } from "sonner";
import api from "../../services/api";

const SellerProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  const fetchProducts = async () => {
    try {
      setLoading(true);

      const { data } = await api.get("/api/products/my-products");

      setProducts(data.products || []);
    } catch (error) {
      console.error("Fetch Seller Products Error:", error);
      toast.error(
        error.response?.data?.message || "Failed to load your products."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const filteredProducts =
    filter === "all"
      ? products
      : products.filter((product) => product.status === filter);

  const getStatusStyle = (status) => {
    switch (status) {
      case "approved":
        return {
          icon: CheckCircle2,
          style: "bg-green-100 text-green-700",
          label: "Approved",
        };

      case "rejected":
        return {
          icon: XCircle,
          style: "bg-red-100 text-red-700",
          label: "Rejected",
        };

      default:
        return {
          icon: Clock,
          style: "bg-yellow-100 text-yellow-700",
          label: "Pending",
        };
    }
  };

  const counts = {
    all: products.length,
    pending: products.filter((p) => p.status === "pending").length,
    approved: products.filter((p) => p.status === "approved").length,
    rejected: products.filter((p) => p.status === "rejected").length,
  };

  return (
    <div className="min-h-screen bg-[#f7f9f5] p-5 md:p-8">
      {/* Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            My Products
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage and track your submitted products.
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={fetchProducts}
            disabled={loading}
            className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>

          <Link
            to="/seller/products/new"
            className="flex items-center gap-2 rounded-lg bg-green-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-green-800"
          >
            <Plus size={17} />
            Add Product
          </Link>
        </div>
      </div>

      {/* Statistics */}
      <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          {
            label: "Total Products",
            count: counts.all,
            icon: Package,
            color: "text-blue-600",
            bg: "bg-blue-50",
          },
          {
            label: "Pending",
            count: counts.pending,
            icon: Clock,
            color: "text-yellow-600",
            bg: "bg-yellow-50",
          },
          {
            label: "Approved",
            count: counts.approved,
            icon: CheckCircle2,
            color: "text-green-600",
            bg: "bg-green-50",
          },
          {
            label: "Rejected",
            count: counts.rejected,
            icon: XCircle,
            color: "text-red-600",
            bg: "bg-red-50",
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{item.label}</p>
                  <h2 className="mt-2 text-2xl font-bold text-gray-800">
                    {item.count}
                  </h2>
                </div>

                <div className={`rounded-lg p-3 ${item.bg}`}>
                  <Icon size={22} className={item.color} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Filters */}
      <div className="mb-5 flex flex-wrap gap-2">
        {["all", "pending", "approved", "rejected"].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`rounded-full px-4 py-2 text-sm font-medium capitalize transition ${
              filter === status
                ? "bg-green-700 text-white"
                : "bg-white text-gray-600 hover:bg-green-50"
            }`}
          >
            {status} ({counts[status]})
          </button>
        ))}
      </div>

      {/* Products */}
      {loading ? (
        <div className="flex justify-center py-20">
          <RefreshCw className="animate-spin text-green-700" size={30} />
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="rounded-xl border border-gray-100 bg-white py-16 text-center">
          <Package size={45} className="mx-auto text-gray-300" />

          <h3 className="mt-4 text-lg font-semibold text-gray-700">
            No products found
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            {filter === "all"
              ? "You haven't submitted any products yet."
              : `You don't have any ${filter} products.`}
          </p>

          {filter === "all" && (
            <Link
              to="/seller/products/new"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-green-700 px-5 py-2.5 text-sm text-white hover:bg-green-800"
            >
              <Plus size={16} />
              Add Your First Product
            </Link>
          )}
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredProducts.map((product) => {
            const status = getStatusStyle(product.status);
            const StatusIcon = status.icon;

            return (
              <div
                key={product._id}
                className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition hover:shadow-md"
              >
                {/* Product Image */}
                <div className="flex h-48 items-center justify-center bg-gray-50">
                  {product.images?.[0] ? (
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <Package size={45} className="text-gray-300" />
                  )}
                </div>

                <div className="p-5">
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-semibold text-gray-800">
                        {product.name}
                      </h3>
                      <p className="mt-1 text-xs text-gray-500">
                        {product.category}
                      </p>
                    </div>

                    <span
                      className={`flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${status.style}`}
                    >
                      <StatusIcon size={13} />
                      {status.label}
                    </span>
                  </div>

                  <p className="line-clamp-2 text-sm text-gray-500">
                    {product.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4">
                    <div className="flex items-center gap-1 font-semibold text-gray-800">
                      <IndianRupee size={16} />
                      {product.price}
                    </div>

                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <Boxes size={16} />
                      Stock: {product.stock}
                    </div>
                  </div>

                  {/* Rejection Reason */}
                  {product.status === "rejected" && (
                    <div className="mt-4 rounded-lg border border-red-100 bg-red-50 p-3">
                      <p className="text-xs font-semibold text-red-700">
                        Admin's Feedback
                      </p>
                      <p className="mt-1 text-sm text-red-600">
                        {product.rejectionReason ||
                          "No rejection reason provided."}
                      </p>
                    </div>
                  )}

                  <p className="mt-4 text-xs text-gray-400">
                    Submitted:{" "}
                    {product.createdAt
                      ? new Date(product.createdAt).toLocaleDateString()
                      : "N/A"}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default SellerProducts;
