import { create } from "zustand";
import { persist } from "zustand/middleware";

const useWishlistStore = create(
  persist(
    (set, get) => ({
      wishlist: [],

      // Add or remove from wishlist
      toggleWishlist: (product) => {
        const exists = get().wishlist.some(
          (item) => item.id === product.id
        );

        if (exists) {
          set({
            wishlist: get().wishlist.filter(
              (item) => item.id !== product.id
            ),
          });
        } else {
          set({
            wishlist: [...get().wishlist, product],
          });
        }
      },

      // Check if product is in wishlist
      isWishlisted: (productId) =>
        get().wishlist.some(
          (item) => item.id === productId
        ),

      // Remove product
      removeFromWishlist: (productId) => {
        set({
          wishlist: get().wishlist.filter(
            (item) => item.id !== productId
          ),
        });
      },

      // Clear wishlist
      clearWishlist: () => set({ wishlist: [] }),
    }),
    {
      name: "greennest-wishlist",
    }
  )
);

export default useWishlistStore;