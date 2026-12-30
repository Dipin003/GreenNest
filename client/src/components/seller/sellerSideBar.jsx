
import { NavLink, Link } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  PlusCircle,
  ShoppingCart,
  Store,
  Leaf,
  X,
} from "lucide-react";

const menuItems = [
  {
    name: "Dashboard",
    path: "/seller",
    icon: LayoutDashboard,
    end: true,
  },
  {
    name: "My Products",
    path: "/seller/products",
    icon: Package,
  },
  {
    name: "Add Product",
    path: "/seller/products/new",
    icon: PlusCircle,
  },
  {
    name: "Orders",
    path: "/seller/orders",
    icon: ShoppingCart,
  },
  {
    name: "My Store",
    path: "/seller/store",
    icon: Store,
  },
];

const SellerSidebar = ({ open, onClose }) => {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-64 flex-col
        border-r border-green-100 bg-white transition-transform duration-300
        lg:translate-x-0
        ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex h-20 items-center justify-between border-b border-green-100 px-6">
          <Link to="/" className="flex items-center gap-2">
            <Leaf className="text-green-700" size={27} />
            <span className="text-xl font-bold text-green-800">
              GreenNest
            </span>
          </Link>

          <button onClick={onClose} className="lg:hidden">
            <X size={22} />
          </button>
        </div>

        <div className="px-5 py-6">
          <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-gray-400">
            Seller Panel
          </p>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.end}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                      isActive
                        ? "bg-green-100 text-green-800"
                        : "text-gray-600 hover:bg-green-50 hover:text-green-800"
                    }`
                  }
                >
                  <Icon size={19} />
                  {item.name}
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto border-t border-green-100 p-5">
          <Link
            to="/"
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-gray-600 hover:bg-green-50 hover:text-green-800"
          >
            <Leaf size={19} />
            Visit GreenNest
          </Link>
        </div>
      </aside>
    </>
  );
};

export default SellerSidebar;
