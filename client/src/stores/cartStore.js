import { create } from "zustand";
import { persist } from "zustand/middleware";

const useCartStore = create(
  persist(
    (set, get) => ({
      cart: [],

      // Add product to cart
      addToCart: (product) => {
        const existingProduct = get().cart.find(
          (item) => item.id === product.id
        );

        if (existingProduct) {
          set({
            cart: get().cart.map((item) =>
              item.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            ),
          });
        } else {
          set({
            cart: [...get().cart, { ...product, quantity: 1 }],
          });
        }
      },

      // Remove product from cart
      removeFromCart: (productId) => {
        set({
          cart: get().cart.filter(
            (item) => item.id !== productId
          ),
        });
      },

      // Increase quantity
      increaseQuantity: (productId) => {
        set({
          cart: get().cart.map((item) =>
            item.id === productId
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        });
      },

      // Decrease quantity
      decreaseQuantity: (productId) => {
        const product = get().cart.find(
          (item) => item.id === productId
        );

        if (!product) return;

        if (product.quantity === 1) {
          get().removeFromCart(productId);
          return;
        }

        set({
          cart: get().cart.map((item) =>
            item.id === productId
              ? { ...item, quantity: item.quantity - 1 }
              : item
          ),
        });
      },

      // Clear entire cart
      clearCart: () => set({ cart: [] }),

      // Calculate total items
      getCartCount: () =>
        get().cart.reduce(
          (total, item) => total + item.quantity,
          0
        ),

      // Calculate total price
      getCartTotal: () =>
        get().cart.reduce(
          (total, item) => total + item.price * item.quantity,
          0
        ),
    }),
    {
      name: "greennest-cart",
    }
  )
);

export default useCartStore;