
import { useEffect, useRef } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useAuth } from "@clerk/clerk-react";
import axios from "axios";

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

const SyncUser = () => {
  const { isSignedIn, userId, getToken } = useAuth();
  const syncedUser = useRef(null);

  useEffect(() => {
    const syncUserWithBackend = async () => {
      if (!isSignedIn || !userId) return;
      if (syncedUser.current === userId) return;

      syncedUser.current = userId;

      try {
        const token = await getToken();

        const { data } = await axios.post(
          `${import.meta.env.VITE_API_URL}/api/users/sync`,
          {},
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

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
        </Routes>
      </main>
    </BrowserRouter>
  );
};

export default App;
