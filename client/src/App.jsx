
import { useEffect, useRef } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useAuth } from "@clerk/react";

import api, { attachAuthInterceptor } from "./services/api";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import { Toaster } from "sonner";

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

const SyncUser = () => {
  const { isSignedIn, userId, getToken } = useAuth();
  const syncedUser = useRef(null);

  // Automatically attach Clerk token to Axios requests
  useEffect(() => {
    const detachInterceptor = attachAuthInterceptor(getToken);

    return () => detachInterceptor();
  }, [getToken]);

  // Sync Clerk user with MongoDB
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

const App = () => {
  return (
    <BrowserRouter>
      <SyncUser />

      <Toaster position="top-right" richColors closeButton />

      <Navbar />

      <main>
        <Routes>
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
          <Route path="/seller/products/new" element={<AddProduct />} />
          <Route path="/become-seller" element={<BecomeSeller />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
};

export default App;
