
import { Link, useOutletContext } from "react-router-dom";
import {
  Users,
  Store,
  Clock,
  CheckCircle2,
  ArrowUpRight,
  Package,
  ShoppingBag,
} from "lucide-react";

const AdminDashboard = () => {
  const { applications } = useOutletContext();

  const pending = applications.filter(
    (item) => item.status === "pending"
  ).length;

  const approved = applications.filter(
    (item) => item.status === "approved"
  ).length;

  const rejected = applications.filter(
    (item) => item.status === "rejected"
  ).length;

  const stats = [
    {
      title: "Total Applications",
      value: applications.length,
      icon: Store,
      color: "bg-blue-100 text-blue-700",
    },
    {
      title: "Pending Requests",
      value: pending,
      icon: Clock,
      color: "bg-amber-100 text-amber-700",
    },
    {
      title: "Approved Sellers",
      value: approved,
      icon: CheckCircle2,
      color: "bg-green-100 text-green-700",
    },
    {
      title: "Rejected Applications",
      value: rejected,
      icon: Users,
      color: "bg-red-100 text-red-700",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
          Dashboard Overview
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Welcome to your GreenNest administration panel.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className={`rounded-xl p-3 ${stat.color}`}>
                  <Icon size={23} />
                </div>
              </div>

              <p className="mt-5 text-sm text-gray-500">
                {stat.title}
              </p>

              <h2 className="mt-1 text-3xl font-bold text-gray-900">
                {stat.value}
              </h2>
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              Recent Seller Applications
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Latest requests from potential GreenNest sellers.
            </p>
          </div>

          <Link
            to="/admin/sellers"
            className="flex items-center gap-2 text-sm font-semibold text-green-700 hover:text-green-800"
          >
            View all <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="mt-6 space-y-4">
          {applications.slice(0, 5).length === 0 ? (
            <p className="py-8 text-center text-sm text-gray-500">
              No seller applications yet.
            </p>
          ) : (
            applications.slice(0, 5).map((application) => (
              <div
                key={application._id}
                className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4 last:border-0"
              >
                <div>
                  <h3 className="font-semibold text-gray-800">
                    {application.storeName}
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    {application.user?.name || "Unknown applicant"}
                  </p>
                </div>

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
              </div>
            ))
          )}
        </div>
      </div>

      <div>
        <h2 className="mb-4 text-lg font-bold text-gray-900">
          More Management Tools
        </h2>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border bg-white p-6">
            <Package className="text-green-700" size={27} />
            <h3 className="mt-4 font-bold">Product Management</h3>
            <p className="mt-2 text-sm text-gray-500">
              Review product listings and manage marketplace inventory.
            </p>
            <p className="mt-4 text-xs font-semibold text-gray-400">
              Product management coming next
            </p>
          </div>

          <div className="rounded-2xl border bg-white p-6">
            <ShoppingBag className="text-green-700" size={27} />
            <h3 className="mt-4 font-bold">Order Management</h3>
            <p className="mt-2 text-sm text-gray-500">
              Monitor customer orders and manage order statuses.
            </p>
            <p className="mt-4 text-xs font-semibold text-gray-400">
              Order management coming later
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
