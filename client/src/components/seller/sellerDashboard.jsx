
import { Link } from "react-router-dom";
import {
  Package,
  PackageCheck,
  PackageX,
  AlertTriangle,
  Plus,
  ArrowRight,
  ShoppingBag,
  Store,
} from "lucide-react";

const SellerDashboard = () => {
  // We'll connect these statistics to MongoDB next.
  const stats = [
    {
      title: "Total Products",
      value: "—",
      icon: Package,
      color: "bg-blue-100 text-blue-700",
    },
    {
      title: "Active Products",
      value: "—",
      icon: PackageCheck,
      color: "bg-green-100 text-green-700",
    },
    {
      title: "Out of Stock",
      value: "—",
      icon: PackageX,
      color: "bg-red-100 text-red-700",
    },
    {
      title: "Low Stock",
      value: "—",
      icon: AlertTriangle,
      color: "bg-orange-100 text-orange-700",
    },
  ];

  const quickActions = [
    {
      title: "Add New Product",
      description: "Add a new plant or gardening product to your store.",
      icon: Plus,
      link: "/seller/products/new",
      button: "Add Product",
    },
    {
      title: "Manage Products",
      description: "View, edit and manage your existing products.",
      icon: Package,
      link: "/seller/products",
      button: "View Products",
    },
    {
      title: "Manage Orders",
      description: "Check customer orders and their status.",
      icon: ShoppingBag,
      link: "/seller/orders",
      button: "View Orders",
    },
    {
      title: "Store Settings",
      description: "Manage your store information and details.",
      icon: Store,
      link: "/seller/store",
      button: "Manage Store",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-sm font-medium text-green-700">
            Seller Workspace
          </p>

          <h1 className="text-2xl font-bold text-gray-800 md:text-3xl">
            Welcome to your Dashboard!
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Manage your products and grow your GreenNest store.
          </p>
        </div>

        <Link
          to="/seller/products/new"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-green-800"
        >
          <Plus size={18} />
          Add Product
        </Link>
      </div>

      {/* Statistics */}
      <section>
        <h2 className="mb-4 text-lg font-semibold text-gray-800">
          Store Overview
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-2xl border border-green-100 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">
                      {stat.title}
                    </p>

                    <h3 className="mt-2 text-3xl font-bold text-gray-800">
                      {stat.value}
                    </h3>
                  </div>

                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.color}`}
                  >
                    <Icon size={23} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Quick Actions */}
      <section>
        <h2 className="mb-4 text-lg font-semibold text-gray-800">
          Quick Actions
        </h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {quickActions.map((action) => {
            const Icon = action.icon;

            return (
              <div
                key={action.title}
                className="rounded-2xl border border-green-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-green-700">
                  <Icon size={22} />
                </div>

                <h3 className="font-semibold text-gray-800">
                  {action.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  {action.description}
                </p>

                <Link
                  to={action.link}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-green-700 hover:text-green-900"
                >
                  {action.button}
                  <ArrowRight size={16} />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recent Products */}
      <section className="rounded-2xl border border-green-100 bg-white p-5 shadow-sm md:p-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-gray-800">
              Recent Products
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Your recently added products will appear here.
            </p>
          </div>

          <Link
            to="/seller/products"
            className="inline-flex items-center gap-1 text-sm font-semibold text-green-700 hover:text-green-900"
          >
            View All
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-green-200 bg-green-50/50 px-4 py-12 text-center">
          <Package size={36} className="mb-3 text-green-600" />

          <h3 className="font-semibold text-gray-700">
            Your products will appear here
          </h3>

          <p className="mt-2 text-sm text-gray-500">
            Start adding products to your GreenNest store.
          </p>

          <Link
            to="/seller/products/new"
            className="mt-5 rounded-lg bg-green-700 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-green-800"
          >
            Add Your First Product
          </Link>
        </div>
      </section>
    </div>
  );
};

export default SellerDashboard;
