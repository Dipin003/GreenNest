import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./components/Home";

import ProductDetails from "./pages/ProductDetails";
import GardeningServices from "./pages/GardeningServices";
import PlantFinder from "./pages/PlantFinder";
import About from "./pages/About";
import Wishlist from "./pages/wishList";
import Cart from "./pages/Cart";
import Shop from "./pages/Shop";

const App = () => {
  return (
    <BrowserRouter>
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
        </Routes>
      </main>

    </BrowserRouter>
  );
};

export default App;

