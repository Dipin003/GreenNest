
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { ArrowLeft, Leaf, Plus, LoaderCircle } from "lucide-react";
import api from "../services/api";

const AddProduct = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    stock: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const productData = {
        ...formData,
        price: Number(formData.price),
        stock: Number(formData.stock),
      };

      const { data } = await api.post("/api/products", productData);

      toast.success(data.message || "Product added successfully!");

      setFormData({
        name: "",
        description: "",
        price: "",
        category: "",
        stock: "",
      });

      navigate("/shop");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to add product."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f8f3] px-4 py-10">
      <div className="max-w-3xl mx-auto">

        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 hover:text-green-700 mb-6"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        {/* Heading */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-green-100 p-3 rounded-xl">
              <Leaf className="text-green-700" size={25} />
            </div>

            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                Add New Product
              </h1>
              <p className="text-gray-500 text-sm">
                Add a new plant or gardening product to your store.
              </p>
            </div>
          </div>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 space-y-6"
        >
          {/* Product Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Product Name
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Monstera Deliciosa"
              required
              className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Description
            </label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your product..."
              rows="4"
              required
              className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 resize-none"
            />
          </div>

          {/* Price and Stock */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Price (₹)
              </label>

              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="799"
                min="0"
                step="0.01"
                required
                className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Stock Quantity
              </label>

              <input
                type="number"
                name="stock"
                value={formData.stock}
                onChange={handleChange}
                placeholder="20"
                min="0"
                step="1"
                required
                className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
              />
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Category
            </label>

            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
              className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 bg-white"
            >
              <option value="">Select Category</option>
              <option value="Indoor Plants">Indoor Plants</option>
              <option value="Outdoor Plants">Outdoor Plants</option>
              <option value="Succulents">Succulents</option>
              <option value="Flowering Plants">Flowering Plants</option>
              <option value="Seeds">Seeds</option>
              <option value="Pots & Planters">Pots & Planters</option>
              <option value="Gardening Tools">Gardening Tools</option>
              <option value="Fertilizers">Fertilizers</option>
            </select>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-700 hover:bg-green-800 disabled:bg-green-400 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2 transition-colors"
          >
            {loading ? (
              <>
                <LoaderCircle size={19} className="animate-spin" />
                Adding Product...
              </>
            ) : (
              <>
                <Plus size={19} />
                Add Product
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;
