import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Heart,
  Leaf,
  ShoppingBag,
  ShoppingCart,
  Trash2,
} from "lucide-react";

import  useCartStore  from "../stores/cartStore";
import useWishlistStore  from "../stores/wishListStore";

const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price || 0);

const Wishlist = () => {
  const wishlist = useWishlistStore((state) => state.wishlist);
  const removeFromWishlist = useWishlistStore(
    (state) => state.removeFromWishlist
  );
  const clearWishlist = useWishlistStore((state) => state.clearWishlist);

  const addToCart = useCartStore((state) => state.addToCart);

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  return (
    <main className="min-h-screen bg-[#fafaf5]">
      {/* Page Header */}
      <section className="bg-[#edf2e8] px-5 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-5 flex items-center gap-2 text-xs font-medium text-[#899486]">
            <Link to="/" className="transition hover:text-[#244b36]">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#244b36]">Wishlist</span>
          </div>

          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#d5dfcf] bg-white/70 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#66815c]">
                <Heart size={14} />
                Your favourites
              </span>

              <h1 className="font-serif text-4xl font-medium text-[#244b36] sm:text-5xl">
                Your Wishlist
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-6 text-[#778473]">
                Keep the plants and gardening essentials you love in one place.
              </p>
            </div>

            <div className="flex w-fit items-center gap-3 rounded-2xl border border-[#dce5d6] bg-white/70 p-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf1e5] text-[#52734d]">
                <Heart size={21} />
              </div>
              <div>
                <p className="text-lg font-bold text-[#244b36]">
                  {wishlist.length}
                </p>
                <p className="text-xs text-[#899486]">Saved items</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Wishlist Products */}
      <section className="mx-auto max-w-7xl px-5 py-10 md:px-10 md:py-14">
        {wishlist.length > 0 ? (
          <>
            <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-serif text-2xl text-[#244b36]">
                  Saved for later
                </h2>
                <p className="mt-1 text-xs text-[#899486]">
                  {wishlist.length} {wishlist.length === 1 ? "product" : "products"}{" "}
                  in your wishlist
                </p>
              </div>

              <button
                type="button"
                onClick={clearWishlist}
                className="inline-flex items-center gap-2 self-start rounded-full border border-[#e5e9df] bg-white px-5 py-3 text-xs font-semibold text-[#788574] transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 sm:self-auto"
              >
                <Trash2 size={15} />
                Clear wishlist
              </button>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {wishlist.map((product) => (
                <article
                  key={product.id}
                  className="group overflow-hidden rounded-3xl border border-[#e9ede4] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#244b36]/10"
                >
                  <div className="relative h-64 overflow-hidden bg-[#f0f2e9]">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />

                    {product.tag && (
                      <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#52734d] shadow-sm">
                        {product.tag}
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => removeFromWishlist(product.id)}
                      aria-label={`Remove ${product.name} from wishlist`}
                      className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#244b36] text-white shadow-sm transition hover:bg-red-600"
                    >
                      <Heart size={18} fill="currentColor" />
                    </button>
                  </div>

                  <div className="p-5">
                    <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[#91a187]">
                      {product.category}
                    </p>

                    <h3 className="text-lg font-semibold text-[#244b36]">
                      {product.name}
                    </h3>

                    {product.description && (
                      <p className="mt-2 line-clamp-2 min-h-10 text-xs leading-5 text-[#849080]">
                        {product.description}
                      </p>
                    )}

                    <div className="mt-4 flex items-center gap-2">
                      <span className="text-lg font-bold text-[#244b36]">
                        {formatPrice(product.price)}
                      </span>

                      {product.oldPrice > product.price && (
                        <span className="text-xs text-[#a5ada0] line-through">
                          {formatPrice(product.oldPrice)}
                        </span>
                      )}
                    </div>

                    <div className="mt-5 grid grid-cols-[1fr_auto] gap-2 border-t border-[#eef0e9] pt-4">
                      <button
                        type="button"
                        onClick={() => handleAddToCart(product)}
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#244b36] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#183b2b]"
                      >
                        <ShoppingCart size={15} />
                        Add to cart
                      </button>

                      <button
                        type="button"
                        onClick={() => removeFromWishlist(product.id)}
                        aria-label={`Delete ${product.name}`}
                        className="flex h-11 w-11 items-center justify-center rounded-full bg-[#edf2e8] text-[#52734d] transition hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </>
        ) : (
          <div className="mx-auto flex max-w-xl flex-col items-center rounded-3xl border border-dashed border-[#dce5d6] bg-white px-6 py-16 text-center sm:py-20">
            <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#edf2e8] text-[#78936c]">
              <Heart size={34} />
            </div>

            <h2 className="font-serif text-2xl text-[#244b36]">
              Your wishlist is empty
            </h2>

            <p className="mt-3 max-w-sm text-sm leading-6 text-[#899486]">
              You haven't saved any products yet. Explore our collection and
              tap the heart icon on anything you love.
            </p>

            <Link
              to="/shop"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#244b36] px-6 py-3.5 text-xs font-bold text-white transition hover:bg-[#183b2b]"
            >
              <Leaf size={16} />
              Explore plants
              <ArrowRight size={15} />
            </Link>
          </div>
        )}

        <Link
          to="/shop"
          className="mt-10 inline-flex items-center gap-2 text-xs font-semibold text-[#78936c] transition hover:text-[#244b36]"
        >
          <ArrowLeft size={15} />
          Continue shopping
        </Link>
      </section>
    </main>
  );
};

export default Wishlist;
