
import { useState } from "react";
import {
  ArrowLeft,
  Heart,
  ShoppingCart,
  Star,
  Truck,
  ShieldCheck,
  Leaf,
  Plus,
  Minus,
  Check,
  Share2,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

const ProductDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] = useState("description");
  const [isWishlisted, setIsWishlisted] = useState(false);

  // Temporary product data. Later, fetch this from your backend.
  const product = {
    id: id || "1",
    name: "Monstera Deliciosa",
    category: "Indoor Plants",
    price: 599,
    originalPrice: 899,
    rating: 4.8,
    reviews: 124,
    stock: 15,
    description:
      "Bring nature into your home with the beautiful Monstera Deliciosa. Known for its unique split leaves, this tropical plant adds a refreshing and elegant touch to any indoor space.",
    images: [
      "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=900",
      "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=900",
      "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=900",
    ],
    features: [
      "Air purifying plant",
      "Easy to maintain",
      "Perfect for indoor spaces",
      "Beautiful tropical foliage",
    ],
  };

  const discount = Math.round(
    ((product.originalPrice - product.price) /
      product.originalPrice) *
      100
  );

  const handleAddToCart = () => {
    // Connect this to your Zustand cart store.
    console.log("Added to cart:", product, quantity);
  };

  return (
    <div className="min-h-screen bg-[#f8faf7] text-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Breadcrumb */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-green-700 mb-8"
        >
          <ArrowLeft size={18} />
          Back to Shop
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">

          {/* Product Images */}
          <div>
            <div className="relative bg-white rounded-3xl overflow-hidden">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-[380px] sm:h-[520px] object-cover"
              />

              <span className="absolute top-5 left-5 bg-green-700 text-white text-xs font-semibold px-4 py-2 rounded-full">
                {discount}% OFF
              </span>

              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className="absolute top-5 right-5 bg-white p-3 rounded-full shadow hover:scale-105 transition"
              >
                <Heart
                  size={20}
                  className={
                    isWishlisted
                      ? "fill-red-500 text-red-500"
                      : "text-gray-600"
                  }
                />
              </button>
            </div>

            {/* Thumbnail Images */}
            <div className="grid grid-cols-3 gap-4 mt-4">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`rounded-xl overflow-hidden border-2 ${
                    selectedImage === index
                      ? "border-green-700"
                      : "border-transparent"
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-24 object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Information */}
          <div className="flex flex-col">
            <p className="text-green-700 text-sm font-semibold uppercase tracking-wider">
              {product.category}
            </p>

            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-3">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mt-4">
              <div className="flex text-yellow-500">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={17}
                    fill="currentColor"
                  />
                ))}
              </div>
              <span className="font-semibold text-sm">
                {product.rating}
              </span>
              <span className="text-gray-400 text-sm">
                ({product.reviews} Reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mt-7">
              <span className="text-3xl font-bold text-green-800">
                ₹{product.price}
              </span>
              <span className="text-lg text-gray-400 line-through">
                ₹{product.originalPrice}
              </span>
              <span className="text-sm text-green-700 font-semibold">
                Save {discount}%
              </span>
            </div>

            <p className="text-gray-500 leading-7 mt-6">
              {product.description}
            </p>

            {/* Stock */}
            <div className="flex items-center gap-2 mt-6 text-sm">
              <Check size={17} className="text-green-600" />
              <span className="text-green-700 font-medium">
                In Stock ({product.stock} available)
              </span>
            </div>

            {/* Quantity */}
            <div className="mt-7">
              <p className="font-semibold text-sm mb-3">Quantity</p>

              <div className="flex items-center border border-gray-200 rounded-xl w-fit bg-white">
                <button
                  onClick={() =>
                    setQuantity(Math.max(1, quantity - 1))
                  }
                  className="p-3 hover:text-green-700"
                >
                  <Minus size={17} />
                </button>

                <span className="w-12 text-center font-semibold">
                  {quantity}
                </span>

                <button
                  onClick={() =>
                    setQuantity(Math.min(product.stock, quantity + 1))
                  }
                  className="p-3 hover:text-green-700"
                >
                  <Plus size={17} />
                </button>
              </div>
            </div>

            {/* Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
              <button
                onClick={handleAddToCart}
                className="flex items-center justify-center gap-2 bg-green-700 hover:bg-green-800 text-white py-4 rounded-xl font-semibold transition"
              >
                <ShoppingCart size={19} />
                Add to Cart
              </button>

              <button
                onClick={() => navigate("/cart")}
                className="border-2 border-green-700 text-green-700 hover:bg-green-50 py-4 rounded-xl font-semibold transition"
              >
                Buy Now
              </button>
            </div>

            {/* Benefits */}
            <div className="grid grid-cols-3 gap-3 mt-9 border-t border-gray-200 pt-7">
              <div className="text-center">
                <Truck className="mx-auto text-green-700" size={24} />
                <p className="text-xs font-medium mt-2">
                  Safe Delivery
                </p>
              </div>

              <div className="text-center">
                <ShieldCheck className="mx-auto text-green-700" size={24} />
                <p className="text-xs font-medium mt-2">
                  Quality Assured
                </p>
              </div>

              <div className="text-center">
                <Leaf className="mx-auto text-green-700" size={24} />
                <p className="text-xs font-medium mt-2">
                  Fresh Plants
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Product Description Tabs */}
        <div className="mt-20 bg-white rounded-3xl p-6 sm:p-10">
          <div className="flex gap-8 border-b border-gray-200">
            {["description", "features"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 capitalize font-semibold text-sm ${
                  activeTab === tab
                    ? "text-green-700 border-b-2 border-green-700"
                    : "text-gray-400"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {activeTab === "description" ? (
            <p className="text-gray-500 leading-8 mt-7 max-w-3xl">
              {product.description}
              {" "}This plant is a wonderful choice for plant lovers
              looking to add greenery and natural beauty to their homes.
            </p>
          ) : (
            <ul className="grid sm:grid-cols-2 gap-4 mt-7">
              {product.features.map((feature, index) => (
                <li
                  key={index}
                  className="flex items-center gap-3 text-gray-600"
                >
                  <Check size={18} className="text-green-700" />
                  {feature}
                </li>
              ))}
            </ul>
          )}
        </div>

      </div>
    </div>
  );
};

export default ProductDetails;
