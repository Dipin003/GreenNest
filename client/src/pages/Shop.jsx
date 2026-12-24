
import { useMemo, useState } from "react";
import {
  Search,
  SlidersHorizontal,
  ShoppingBag,
  Heart,
  Star,
  ArrowUpRight,
  Leaf,
  ChevronDown,
  X,
  Sprout,
  Flower2,
  TreeDeciduous,
  Shovel,
  Package,
} from "lucide-react";

const categories = [
  { name: "All Plants", icon: Sprout },
  { name: "Indoor Plants", icon: Leaf },
  { name: "Outdoor Plants", icon: TreeDeciduous },
  { name: "Flowering Plants", icon: Flower2 },
  { name: "Gardening Tools", icon: Shovel },
  { name: "Pots & Planters", icon: Package },
];

const products = [
  {
    id: 1,
    name: "Monstera Deliciosa",
    category: "Indoor Plants",
    price: 899,
    oldPrice: 1199,
    rating: 4.9,
    reviews: 128,
    tag: "Bestseller",
    image:
      "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=700&q=85",
    description: "A beautiful tropical plant with iconic split leaves.",
  },
  {
    id: 2,
    name: "Peace Lily",
    category: "Indoor Plants",
    price: 549,
    oldPrice: 699,
    rating: 4.8,
    reviews: 96,
    tag: "Popular",
    image:
      "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?auto=format&fit=crop&w=700&q=85",
    description: "Elegant white blooms with beautiful green foliage.",
  },
  {
    id: 3,
    name: "Snake Plant",
    category: "Indoor Plants",
    price: 399,
    oldPrice: 499,
    rating: 4.9,
    reviews: 210,
    tag: "Easy Care",
    image:
      "https://images.unsplash.com/photo-1593482892290-f54927ae2b7e?auto=format&fit=crop&w=700&q=85",
    description: "A hardy plant that adds a modern touch to your home.",
  },
  {
    id: 4,
    name: "Pink Rose Plant",
    category: "Flowering Plants",
    price: 349,
    oldPrice: 449,
    rating: 4.7,
    reviews: 84,
    tag: "New Arrival",
    image:
      "https://images.unsplash.com/photo-1494972308805-463bc619d34e?auto=format&fit=crop&w=700&q=85",
    description: "Bring a lovely splash of color to your garden.",
  },
  {
    id: 5,
    name: "Areca Palm",
    category: "Indoor Plants",
    price: 699,
    oldPrice: 899,
    rating: 4.8,
    reviews: 112,
    tag: "Trending",
    image:
      "https://images.unsplash.com/photo-1632207691143-643e2a6a4f0b?auto=format&fit=crop&w=700&q=85",
    description: "A lush tropical palm for a refreshing indoor space.",
  },
  {
    id: 6,
    name: "Garden Tool Set",
    category: "Gardening Tools",
    price: 799,
    oldPrice: 999,
    rating: 4.6,
    reviews: 56,
    tag: "Essential",
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=700&q=85",
    description: "Essential tools to keep your garden healthy.",
  },
  {
    id: 7,
    name: "Ceramic Planter",
    category: "Pots & Planters",
    price: 449,
    oldPrice: 599,
    rating: 4.7,
    reviews: 74,
    tag: "Handcrafted",
    image:
      "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=700&q=85",
    description: "A minimal planter to complement your plants.",
  },
  {
    id: 8,
    name: "Outdoor Fern",
    category: "Outdoor Plants",
    price: 499,
    oldPrice: 649,
    rating: 4.8,
    reviews: 63,
    tag: "Fresh Pick",
    image:
      "https://images.unsplash.com/photo-1597055181300-5a5c9c5d6a1a?auto=format&fit=crop&w=700&q=85",
    description: "Beautiful greenery for your balcony and garden.",
  },
];

const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

const ProductCard = ({ product, isWishlisted, onWishlist, onAddToCart }) => {
  const discount = Math.round(
    ((product.oldPrice - product.price) / product.oldPrice) * 100
  );

  return (
    <article className="group overflow-hidden rounded-3xl border border-[#e9ede4] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#244b36]/10">
      {/* Product Image */}
      <div className="relative h-64 overflow-hidden bg-[#f0f2e9]">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />

        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#52734d] shadow-sm">
          {product.tag}
        </span>

        <span className="absolute bottom-4 left-4 rounded-full bg-[#244b36] px-3 py-1.5 text-xs font-bold text-white">
          {discount}% OFF
        </span>

        <button
          onClick={() => onWishlist(product)}
          aria-label="Toggle wishlist"
          className={`absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full shadow-sm transition ${
            isWishlisted
              ? "bg-[#244b36] text-white"
              : "bg-white text-[#244b36] hover:bg-[#244b36] hover:text-white"
          }`}
        >
          <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} />
        </button>

        <button
          onClick={() => onAddToCart(product)}
          className="absolute bottom-4 right-4 flex h-11 w-11 translate-y-3 items-center justify-center rounded-full bg-white text-[#244b36] opacity-0 shadow-lg transition duration-300 hover:bg-[#244b36] hover:text-white group-hover:translate-y-0 group-hover:opacity-100"
          aria-label="Add to cart"
        >
          <ShoppingBag size={18} />
        </button>
      </div>

      {/* Product Details */}
      <div className="p-5">
        <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[#91a187]">
          {product.category}
        </p>

        <h3 className="text-lg font-semibold text-[#244b36] transition group-hover:text-[#78936c]">
          {product.name}
        </h3>

        <p className="mt-2 line-clamp-2 min-h-10 text-xs leading-5 text-[#849080]">
          {product.description}
        </p>

        <div className="mt-4 flex items-center gap-1">
          <Star size={14} className="fill-[#d6a15b] text-[#d6a15b]" />
          <span className="text-xs font-bold text-[#455443]">
            {product.rating}
          </span>
          <span className="text-xs text-[#9ba395]">
            ({product.reviews} reviews)
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[#eef0e9] pt-4">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-[#244b36]">
              {formatPrice(product.price)}
            </span>
            <span className="text-xs text-[#a5ada0] line-through">
              {formatPrice(product.oldPrice)}
            </span>
          </div>

          <button
            onClick={() => onAddToCart(product)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#edf2e8] text-[#244b36] transition hover:bg-[#244b36] hover:text-white"
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingBag size={17} />
          </button>
        </div>
      </div>
    </article>
  );
};

const Shop = ({
  onAddToCart = (product) => console.log("Added to cart:", product),
  onWishlist = (product) => console.log("Wishlist:", product),
  onProductClick = (product) => console.log("Product selected:", product),
}) => {
  const [activeCategory, setActiveCategory] = useState("All Plants");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [wishlist, setWishlist] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [maxPrice, setMaxPrice] = useState(2000);

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesCategory =
        activeCategory === "All Plants" ||
        product.category === activeCategory;

      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesPrice = product.price <= maxPrice;

      return matchesCategory && matchesSearch && matchesPrice;
    });

    if (sortBy === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [activeCategory, searchQuery, sortBy, maxPrice]);

  const toggleWishlist = (product) => {
    setWishlist((prev) =>
      prev.includes(product.id)
        ? prev.filter((id) => id !== product.id)
        : [...prev, product.id]
    );

    onWishlist(product);
  };

  return (
    <main className="min-h-screen bg-[#fafaf5]">
      {/* Page Header */}
      <section className="relative overflow-hidden bg-[#edf2e8] px-5 py-14 sm:py-20">
        <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-[#d5e3ce]/60 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mb-5 flex items-center gap-2 text-xs font-medium text-[#8b9785]">
            <span>Home</span>
            <span>/</span>
            <span className="text-[#244b36]">Shop</span>
          </div>

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#d5dfcf] bg-white/60 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#66815c]">
                <Leaf size={14} />
                The Green Collection
              </span>

              <h1 className="font-serif text-4xl font-medium leading-tight text-[#244b36] sm:text-6xl">
                Find Your
                <span className="block italic text-[#809970]">
                  Perfect Green.
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-7 text-[#778473] sm:text-base">
                Explore our handpicked collection of plants, gardening
                essentials and everything you need to create your
                own little paradise.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-[#dce5d6] bg-white/70 p-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf1e5] text-[#52734d]">
                <Sprout size={23} />
              </div>
              <div>
                <p className="text-lg font-bold text-[#244b36]">
                  {products.length}+
                </p>
                <p className="text-xs text-[#899486]">Curated products</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shop Content */}
      <section className="mx-auto max-w-7xl px-5 py-12 md:px-10 md:py-16">

        {/* Category Filters */}
        <div className="mb-10">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#91a187]">
                Explore Categories
              </p>
              <h2 className="mt-2 font-serif text-2xl text-[#244b36] sm:text-3xl">
                Shop by Category
              </h2>
            </div>

            <Leaf size={27} className="text-[#91a187]" />
          </div>

          <div className="flex gap-3 overflow-x-auto pb-3">
            {categories.map((category) => {
              const Icon = category.icon;
              const active = activeCategory === category.name;

              return (
                <button
                  key={category.name}
                  onClick={() => setActiveCategory(category.name)}
                  className={`flex shrink-0 items-center gap-2 rounded-full border px-5 py-3 text-xs font-semibold transition ${
                    active
                      ? "border-[#244b36] bg-[#244b36] text-white shadow-lg shadow-[#244b36]/10"
                      : "border-[#e5e9df] bg-white text-[#667562] hover:border-[#a8b99e] hover:bg-[#f0f4ec]"
                  }`}
                >
                  <Icon size={16} />
                  {category.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Search and Sorting */}
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-1 items-center gap-3">
            <div className="flex max-w-xl flex-1 items-center gap-3 rounded-full border border-[#e5e9df] bg-white px-5 py-3.5 transition focus-within:border-[#819b70] focus-within:ring-2 focus-within:ring-[#819b70]/10">
              <Search size={19} className="shrink-0 text-[#899684]" />
              <input
                type="text"
                placeholder="Search plants, pots, tools..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent text-sm text-[#244b36] outline-none placeholder:text-[#a3ab9e]"
              />

              {searchQuery && (
                <button onClick={() => setSearchQuery("")}>
                  <X size={17} className="text-[#899684]" />
                </button>
              )}
            </div>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition ${
                showFilters
                  ? "border-[#244b36] bg-[#244b36] text-white"
                  : "border-[#e5e9df] bg-white text-[#244b36] hover:bg-[#edf2e8]"
              }`}
              aria-label="Toggle filters"
            >
              <SlidersHorizontal size={18} />
            </button>
          </div>

          <div className="flex items-center justify-between gap-4">
            <p className="text-xs text-[#8b9785]">
              Showing{" "}
              <span className="font-bold text-[#244b36]">
                {filteredProducts.length}
              </span>{" "}
              products
            </p>

            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none rounded-full border border-[#e5e9df] bg-white py-3 pl-4 pr-10 text-xs font-semibold text-[#53634f] outline-none focus:border-[#819b70]"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
              <ChevronDown
                size={15}
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#778473]"
              />
            </div>
          </div>
        </div>

        {/* Price Filter */}
        {showFilters && (
          <div className="mb-8 rounded-2xl border border-[#e5e9df] bg-white p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-sm font-bold text-[#244b36]">
                  Maximum Price
                </h3>
                <p className="mt-1 text-xs text-[#899486]">
                  Find products within your budget.
                </p>
              </div>

              <div className="flex items-center gap-4">
                <input
                  type="range"
                  min="200"
                  max="2000"
                  step="100"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-40 accent-[#52734d]"
                />
                <span className="min-w-20 text-sm font-bold text-[#244b36]">
                  {formatPrice(maxPrice)}
                </span>
              </div>
            </div>

            <button
              onClick={() => {
                setMaxPrice(2000);
                setActiveCategory("All Plants");
                setSearchQuery("");
              }}
              className="mt-4 text-xs font-semibold text-[#78936c] hover:underline"
            >
              Reset filters
            </button>
          </div>
        )}

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                onClick={() => onProductClick(product)}
                className="cursor-pointer"
              >
                <div onClick={(e) => e.stopPropagation()}>
                  <ProductCard
                    product={product}
                    isWishlisted={wishlist.includes(product.id)}
                    onWishlist={toggleWishlist}
                    onAddToCart={onAddToCart}
                  />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-[#dce5d6] bg-white py-20 text-center">
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#edf2e8] text-[#78936c]">
              <Sprout size={30} />
            </div>

            <h3 className="font-serif text-2xl text-[#244b36]">
              No plants found
            </h3>

            <p className="mt-2 text-sm text-[#899486]">
              Try another search or change your filters.
            </p>

            <button
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("All Plants");
                setMaxPrice(2000);
              }}
              className="mt-6 rounded-full bg-[#244b36] px-6 py-3 text-xs font-semibold text-white transition hover:bg-[#183b2b]"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Bottom Banner */}
        <div className="relative mt-16 overflow-hidden rounded-[32px] bg-[#244b36] px-7 py-12 sm:px-12">
          <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/10" />
          <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full border border-white/10" />

          <div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#b4c9a6]">
                A greener tomorrow starts today
              </span>

              <h2 className="mt-4 max-w-lg font-serif text-3xl leading-tight text-white sm:text-4xl">
                Every plant tells a
                <span className="italic text-[#b4c9a6]"> beautiful story.</span>
              </h2>

              <p className="mt-4 max-w-md text-sm leading-6 text-[#c5d2c0]">
                Start your gardening journey with GreenNest and
                bring a little more nature into your everyday life.
              </p>
            </div>

            <a
              href="#services"
              className="group inline-flex shrink-0 items-center gap-3 self-start rounded-full bg-[#f5f4eb] px-7 py-4 text-sm font-bold text-[#244b36] transition hover:bg-white md:self-auto"
            >
              Explore Services
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:rotate-45"
              />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Shop;
