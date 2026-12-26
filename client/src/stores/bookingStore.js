import { create } from "zustand";
import { persist } from "zustand/middleware";

const useBookingStore = create(
  persist(
    (set) => ({
      bookings: [],

      addBooking: (booking) =>
        set((state) => ({
          bookings: [
            {
              ...booking,
              id: Date.now(),
              status: "Pending",
              createdAt: new Date().toISOString(),
            },
            ...state.bookings,
          ],
        })),

      cancelBooking: (id) =>
        set((state) => ({
          bookings: state.bookings.map((booking) =>
            booking.id === id
              ? { ...booking, status: "Cancelled" }
              : booking
          ),
        })),
    }),
    {
      name: "greennest-bookings",
    }
  )
);

export default useBookingStore;