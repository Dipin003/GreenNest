
import { NavLink, Link } from "react-router-dom";
import {
  LayoutDashboard,
  Store,
  Package,
  Users,
  ShoppingBag,
  Leaf,
  Globe,
  X,
} from "lucide-react";

const menuItems = [
  { name: "Overview", path: "/admin", icon: LayoutDashboard, end: true },
  { name: "Seller Applications", path: "/admin/sellers", icon: Store },
  { name: "Products", path: "/admin/products", icon: Package },
  { name: "Users", path: "/admin/users", icon: Users },
  { name: "Orders", path: "/admin/orders", icon: ShoppingBag },
];

const AdminSidebar = ({ open, onClose }) => {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-gray-200 bg-white transition-transform duration-300 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b px-6">
          <Link to="/admin" className="flex items-center gap-2">
            <div className="rounded-xl bg-green-100 p-2">
              <Leaf className="text-green-700" size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">GreenNest</h2>
              <p className="text-xs text-gray-500">Admin Panel</p>
            </div>
          </Link>

          <button onClick={onClose} className="lg:hidden">
            <X size={22} />
          </button>
        </div>

        <nav className="flex-1 space-y-2 px-4 py-6">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
            Management
          </p>

          {menuItems.map(({ name, path, icon: Icon, end }) => (
            <NavLink
              key={path}
              to={path}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-green-100 text-green-800"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                }`
              }
            >
              <Icon size={19} />
              {name}
            </NavLink>
          ))}
        </nav>

        <div className="border-t p-4">
          <Link
            to="/"
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-gray-600 hover:bg-gray-100"
          >
            <Globe size={19} />
            Visit GreenNest Website
          </Link>
        </div>
      </aside>
    </>
  );
};

export default AdminSidebar;
