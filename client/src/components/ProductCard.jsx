
import {
  Heart,
  ShoppingBag,
  Star,
  ArrowUpRight,
} from "lucide-react";


import useCartStore from "../stores/cartStore";
import useWishlistStore from "../stores/wishListStore";

const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

const ProductCard = ({ product, onProductClick }) => {
  const addToCart = useCartStore((state) => state.addToCart);

  const toggleWishlist = useWishlistStore(
    (state) => state.toggleWishlist
  );

  const isWishlisted = useWishlistStore((state) =>
    state.wishlist.some((item) => item.id === product.id)
  );

  const discount = Math.round(
    ((product.oldPrice - product.price) / product.oldPrice) * 100
  );

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
  };

  const handleWishlist = (e) => {
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <article
      onClick={() => onProductClick?.(product)}
      className="group cursor-pointer overflow-hidden rounded-3xl border border-[#e9ede4] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#244b36]/10"
    >
      {/* Product Image */}
      <div className="relative h-64 overflow-hidden bg-[#f0f2e9]">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />

        {/* Product Badge */}
        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#52734d] shadow-sm">
          {product.tag}
        </span>

        {/* Discount */}
        <span className="absolute bottom-4 left-4 rounded-full bg-[#244b36] px-3 py-1.5 text-xs font-bold text-white">
          {discount}% OFF
        </span>

        {/* Wishlist */}
        <button
          onClick={handleWishlist}
          aria-label={
            isWishlisted ? "Remove from wishlist" : "Add to wishlist"
          }
          className={`absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full shadow-sm transition ${isWishlisted
              ? "bg-[#244b36] text-white"
              : "bg-white text-[#244b36] hover:bg-[#244b36] hover:text-white"
            }`}
        >
          <Heart
            size={18}
            fill={isWishlisted ? "currentColor" : "none"}
          />
        </button>

        {/* Quick Add */}
        <button
          onClick={handleAddToCart}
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

        {/* Rating */}
        <div className="mt-4 flex items-center gap-1">
          <Star
            size={14}
            className="fill-[#d6a15b] text-[#d6a15b]"
          />
          <span className="text-xs font-bold text-[#455443]">
            {product.rating}
          </span>
          <span className="text-xs text-[#9ba395]">
            ({product.reviews} reviews)
          </span>
        </div>

        {/* Price and Cart */}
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
            onClick={handleAddToCart}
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

export default ProductCard;
