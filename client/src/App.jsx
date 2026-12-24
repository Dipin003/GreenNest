import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Shop from "./pages/Shop";
// You can keep Shop if you still want a separate full shop page later

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* Everything is now on the Home page */}
        <Route path="/" element={<Home />} />
        
        {/* Optional: keep a dedicated shop page if needed */}
        <Route path="/shop" element={<Shop />} />

        <Route path="*" element={<h1>404 - Page Not Found</h1>} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;