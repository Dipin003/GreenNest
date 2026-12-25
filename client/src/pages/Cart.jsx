
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Leaf,
  Minus,
  Plus,
  ShoppingBag,
  ShoppingCart,
  Trash2,
  Truck,
} from "lucide-react";

import  useCartStore from "../stores/cartStore";

const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price || 0);

const Cart = () => {
  const cart = useCartStore((state) => state.cart);
  const increaseQuantity = useCartStore(
    (state) => state.increaseQuantity
  );
  const decreaseQuantity = useCartStore(
    (state) => state.decreaseQuantity
  );
  const removeFromCart = useCartStore(
    (state) => state.removeFromCart
  );
  const clearCart = useCartStore(
    (state) => state.clearCart
  );

  const totalItems = cart.reduce(
    (total, item) => total + (item.quantity || 1),
    0
  );

  const subtotal = cart.reduce(
    (total, item) =>
      total + item.price * (item.quantity || 1),
    0
  );

  const shipping = 0;
  const total = subtotal + shipping;

  return (
    <main className="min-h-screen bg-[#fafaf5]">

      {/* Header */}
      <section className="bg-[#edf2e8] px-5 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl">

          <div className="mb-5 flex items-center gap-2 text-xs text-[#899486]">
            <Link to="/" className="hover:text-[#244b36]">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#244b36]">Shopping Cart</span>
          </div>

          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

            <div>
              <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#d5dfcf] bg-white/70 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#66815c]">
                <ShoppingBag size={14} />
                Your Shopping Bag
              </span>

              <h1 className="font-serif text-4xl text-[#244b36] sm:text-5xl">
                Your Cart
              </h1>

              <p className="mt-3 text-sm text-[#778473]">
                Your favourite greenery is just a few steps away.
              </p>
            </div>

            <div className="flex w-fit items-center gap-3 rounded-2xl border border-[#dce5d6] bg-white/70 p-4">
              <ShoppingCart size={22} className="text-[#52734d]" />

              <div>
                <p className="text-lg font-bold text-[#244b36]">
                  {totalItems}
                </p>
                <p className="text-xs text-[#899486]">
                  Items in cart
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Cart Content */}
      <section className="mx-auto max-w-7xl px-5 py-12 md:px-10">

        {cart.length > 0 ? (

          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_360px]">

            {/* Cart Products */}
            <div>

              <div className="mb-6 flex items-center justify-between">
                <h2 className="font-serif text-2xl text-[#244b36]">
                  Cart Items
                </h2>

                <button
                  onClick={clearCart}
                  className="flex items-center gap-2 text-xs font-semibold text-red-500 hover:text-red-700"
                >
                  <Trash2 size={15} />
                  Clear Cart
                </button>
              </div>

              <div className="space-y-4">

                {cart.map((item) => {
                  const quantity = item.quantity || 1;

                  return (
                    <article
                      key={item.id}
                      className="flex flex-col gap-4 rounded-3xl border border-[#e9ede4] bg-white p-4 sm:flex-row sm:items-center sm:p-5"
                    >

                      {/* Product Image */}
                      <div className="h-28 w-full shrink-0 overflow-hidden rounded-2xl bg-[#f0f2e9] sm:w-28">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      {/* Product Information */}
                      <div className="min-w-0 flex-1">

                        <p className="text-[10px] font-bold uppercase tracking-wider text-[#91a187]">
                          {item.category}
                        </p>

                        <h3 className="mt-1 font-semibold text-[#244b36]">
                          {item.name}
                        </h3>

                        <p className="mt-2 font-bold text-[#244b36]">
                          {formatPrice(item.price)}
                        </p>

                        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">

                          {/* Quantity */}
                          <div className="flex items-center rounded-full border border-[#e5e9df] bg-[#fafaf5] p-1">

                            <button
                              onClick={() => decreaseQuantity(item.id)}
                              className="flex h-8 w-8 items-center justify-center rounded-full text-[#52734d] hover:bg-[#eaf1e5]"
                              aria-label="Decrease quantity"
                            >
                              <Minus size={14} />
                            </button>

                            <span className="min-w-8 text-center text-sm font-semibold text-[#244b36]">
                              {quantity}
                            </span>

                            <button
                              onClick={() => increaseQuantity(item.id)}
                              className="flex h-8 w-8 items-center justify-center rounded-full text-[#52734d] hover:bg-[#eaf1e5]"
                              aria-label="Increase quantity"
                            >
                              <Plus size={14} />
                            </button>

                          </div>

                          {/* Item Total */}
                          <div className="flex items-center gap-4">

                            <span className="font-bold text-[#244b36]">
                              {formatPrice(item.price * quantity)}
                            </span>

                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="flex h-9 w-9 items-center justify-center rounded-full text-[#9a9f91] hover:bg-red-50 hover:text-red-600"
                              aria-label="Remove product"
                            >
                              <Trash2 size={16} />
                            </button>

                          </div>

                        </div>
                      </div>
                    </article>
                  );
                })}

              </div>

              <Link
                to="/shop"
                className="mt-7 inline-flex items-center gap-2 text-xs font-semibold text-[#78936c] hover:text-[#244b36]"
              >
                <ArrowLeft size={15} />
                Continue Shopping
              </Link>

            </div>

            {/* Order Summary */}
            <aside className="rounded-3xl border border-[#e9ede4] bg-white p-6 sm:p-7 lg:sticky lg:top-24">

              <h2 className="font-serif text-2xl text-[#244b36]">
                Order Summary
              </h2>

              <div className="mt-7 space-y-4 border-b border-[#eef0e9] pb-6">

                <div className="flex justify-between text-sm text-[#788574]">
                  <span>Subtotal ({totalItems} items)</span>
                  <span className="font-semibold text-[#244b36]">
                    {formatPrice(subtotal)}
                  </span>
                </div>

                <div className="flex justify-between text-sm text-[#788574]">
                  <span>Shipping</span>
                  <span className="font-semibold text-[#52734d]">
                    Free
                  </span>
                </div>

              </div>

              <div className="flex justify-between py-5">
                <span className="font-bold text-[#244b36]">
                  Total
                </span>

                <span className="text-xl font-bold text-[#244b36]">
                  {formatPrice(total)}
                </span>
              </div>

              <button
                disabled
                title="Checkout will be implemented later"
                className="flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-full bg-[#244b36]/60 px-5 py-4 text-sm font-bold text-white"
              >
                Proceed to Checkout
                <ArrowRight size={17} />
              </button>

              <p className="mt-3 text-center text-[10px] text-[#9a9f91]">
                Checkout functionality coming soon.
              </p>

              <div className="mt-6 flex gap-3 rounded-2xl bg-[#f3f6ef] p-4">
                <Truck size={20} className="shrink-0 text-[#66815c]" />

                <div>
                  <p className="text-xs font-bold text-[#244b36]">
                    Free Shipping
                  </p>
                  <p className="mt-1 text-[11px] text-[#899486]">
                    Enjoy free delivery on your GreenNest order.
                  </p>
                </div>
              </div>

            </aside>

          </div>

        ) : (

          /* Empty Cart */
          <div className="mx-auto flex max-w-xl flex-col items-center rounded-3xl border border-dashed border-[#dce5d6] bg-white px-6 py-20 text-center">

            <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#edf2e8] text-[#78936c]">
              <ShoppingBag size={34} />
            </div>

            <h2 className="font-serif text-2xl text-[#244b36]">
              Your Cart is Empty
            </h2>

            <p className="mt-3 max-w-sm text-sm leading-6 text-[#899486]">
              Looks like you haven't added anything yet.
              Explore our collection and find something green
              for your space.
            </p>

            <Link
              to="/shop"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#244b36] px-6 py-3.5 text-xs font-bold text-white transition hover:bg-[#183b2b]"
            >
              <Leaf size={16} />
              Explore Plants
              <ArrowRight size={15} />
            </Link>

          </div>

        )}

      </section>
    </main>
  );
};

export default Cart;
