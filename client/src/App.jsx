
import { useEffect, useRef } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import { useAuth } from "@clerk/react";
import { Toaster } from "sonner";

import api, { attachAuthInterceptor } from "./services/api";

import Navbar from "./components/Navbar";
import Home from "./components/Home";

// Public Pages
import ProductDetails from "./pages/ProductDetails";
import GardeningServices from "./pages/GardeningServices";
import PlantFinder from "./pages/PlantFinder";
import About from "./pages/About";
import Wishlist from "./pages/wishList";
import Cart from "./pages/Cart";
import Shop from "./pages/Shop";
import Auth from "./pages/Auth";
import Account from "./pages/Account";
import AddProduct from "./pages/AddProduct";
import BecomeSeller from "./pages/BecomeSeller";

// Admin Components
import AdminLayout from "./components/admin/adminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import SellerApplications from "./pages/admin/sellerApplication";

// Seller Components
import SellerLayout from "./components/seller/sellerLayout";
import SellerDashboard from "./components/seller/sellerDashboard";

// Sync Clerk User with MongoDB
const SyncUser = () => {
  const { isSignedIn, userId, getToken } = useAuth();
  const syncedUser = useRef(null);

  useEffect(() => {
    const detachInterceptor = attachAuthInterceptor(getToken);
    return () => detachInterceptor();
  }, [getToken]);

  useEffect(() => {
    const syncUserWithBackend = async () => {
      if (!isSignedIn || !userId) return;
      if (syncedUser.current === userId) return;

      syncedUser.current = userId;

      try {
        const { data } = await api.post("/api/users/sync");
        console.log("GreenNest User Sync:", data.message);
      } catch (error) {
        syncedUser.current = null;

        console.error(
          "User Sync Error:",
          error.response?.data?.message || error.message
        );
      }
    };

    syncUserWithBackend();
  }, [isSignedIn, userId, getToken]);

  return null;
};

// Hide normal Navbar inside Admin and Seller Dashboard
const SiteNavbar = () => {
  const { pathname } = useLocation();

  if (
    pathname.startsWith("/admin") ||
    pathname.startsWith("/seller")
  ) {
    return null;
  }

  return <Navbar />;
};

// Application Routes
const AppContent = () => {
  return (
    <>
      <SyncUser />

      <Toaster position="top-right" richColors closeButton />

      <SiteNavbar />

      <main>
        <Routes>
          {/* Public Website */}
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/services" element={<GardeningServices />} />
          <Route path="/plant-finder" element={<PlantFinder />} />
          <Route path="/about" element={<About />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/auth/*" element={<Auth />} />
          <Route path="/account" element={<Account />} />

          {/* Seller Application */}
          <Route
            path="/become-seller"
            element={<BecomeSeller />}
          />

          {/* Seller Dashboard */}
          <Route path="/seller" element={<SellerLayout />}>
            <Route index element={<SellerDashboard />} />

            <Route
              path="products"
              element={
                <h1 className="text-2xl font-bold text-green-800">
                  My Products — Coming Soon
                </h1>
              }
            />

            <Route
              path="products/new"
              element={<AddProduct />}
            />

            <Route
              path="products/edit/:id"
              element={
                <h1 className="text-2xl font-bold text-green-800">
                  Edit Product — Coming Soon
                </h1>
              }
            />

            <Route
              path="orders"
              element={
                <h1 className="text-2xl font-bold text-green-800">
                  Seller Orders — Coming Soon
                </h1>
              }
            />

            <Route
              path="store"
              element={
                <h1 className="text-2xl font-bold text-green-800">
                  Store Settings — Coming Soon
                </h1>
              }
            />
          </Route>

          {/* Admin Dashboard */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />

            <Route
              path="sellers"
              element={<SellerApplications />}
            />

            <Route
              path="products"
              element={
                <h1 className="text-2xl font-bold">
                  Product Management — Coming Soon
                </h1>
              }
            />

            <Route
              path="users"
              element={
                <h1 className="text-2xl font-bold">
                  User Management — Coming Soon
                </h1>
              }
            />

            <Route
              path="orders"
              element={
                <h1 className="text-2xl font-bold">
                  Order Management — Coming Soon
                </h1>
              }
            />
          </Route>
        </Routes>
      </main>
    </>
  );
};

// Main App
const App = () => {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
};

export default App;
