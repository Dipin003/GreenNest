
import { useState } from "react";

import {
  Leaf,
  Flower2,
  Scissors,
  Sprout,
  Trees,
  Shovel,
  CalendarDays,
  CheckCircle2,
  ArrowRight,
  X,
} from "lucide-react";

import { toast } from "sonner";
import useBookingStore from "../stores/bookingStore";

const services = [
  {
    icon: Sprout,
    title: "Plant Installation",
    description:
      "Get the perfect plants for your home, balcony, or garden with professional installation.",
    price: "Starting at ₹299",
    amount: 299,
  },
  {
    icon: Scissors,
    title: "Plant Trimming",
    description:
      "Keep your plants healthy and beautiful with regular pruning and trimming services.",
    price: "Starting at ₹199",
    amount: 199,
  },
  {
    icon: Flower2,
    title: "Garden Maintenance",
    description:
      "Complete garden care including watering, cleaning, soil care, and plant maintenance.",
    price: "Starting at ₹499",
    amount: 499,
  },
  {
    icon: Trees,
    title: "Landscape Gardening",
    description:
      "Transform your outdoor space into a beautiful and relaxing green environment.",
    price: "Starting at ₹999",
    amount: 999,
  },
  {
    icon: Shovel,
    title: "Soil & Fertilizer Care",
    description:
      "Improve plant growth with proper soil preparation, repotting, and fertilization.",
    price: "Starting at ₹249",
    amount: 249,
  },
  {
    icon: Leaf,
    title: "Plant Health Consultation",
    description:
      "Get expert advice to identify plant problems and improve your plants' health.",
    price: "Starting at ₹199",
    amount: 199,
  },
];

const GardeningServices = () => {
  // Zustand booking store
  const addBooking = useBookingStore((state) => state.addBooking);

  const [selectedService, setSelectedService] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    date: "",
    time: "",
    notes: "",
  });

  // Handle form input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle booking submission
  const handleBooking = (e) => {
    e.preventDefault();

    try {
      addBooking({
        ...formData,
        service: selectedService.title,
        price: selectedService.amount,
      });

      toast.success("Booking confirmed successfully!", {
        description: `${selectedService.title} has been added to your bookings.`,
        duration: 3000,
      });

      // Close modal
      setSelectedService(null);

      // Reset form
      setFormData({
        name: "",
        phone: "",
        address: "",
        date: "",
        time: "",
        notes: "",
      });
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <main className="bg-white">

      {/* Hero Section */}
      <section className="bg-green-50 px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

          <div>
            <span className="mb-5 inline-block rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
              Professional Gardening Services
            </span>

            <h1 className="text-4xl font-bold leading-tight text-gray-900 md:text-6xl">
              Let's Make Your
              <span className="text-green-600"> Space Greener.</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
              From plant care to complete garden transformations, find
              trusted gardening professionals to bring your green
              dreams to life.
            </p>

            <a
              href="#services"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-green-600 px-7 py-3.5 font-semibold text-white transition hover:bg-green-700"
            >
              Explore Services <ArrowRight size={18} />
            </a>
          </div>

          <div className="overflow-hidden rounded-3xl">
            <img
              src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1000"
              alt="Gardener taking care of plants"
              className="h-[350px] w-full object-cover md:h-[450px]"
            />
          </div>

        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="px-6 py-20">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="font-semibold uppercase tracking-wider text-green-600">
              What We Offer
            </span>

            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              Our Gardening Services
            </h2>

            <p className="mt-4 text-gray-600">
              Everything your plants and garden need, all in one place.
            </p>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

            {services.map((service) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.title}
                  className="group rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >

                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-green-50 text-green-600 transition group-hover:bg-green-600 group-hover:text-white">
                    <Icon size={27} />
                  </div>

                  <h3 className="text-xl font-bold text-gray-900">
                    {service.title}
                  </h3>

                  <p className="mt-3 min-h-20 leading-7 text-gray-600">
                    {service.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between gap-3">

                    <span className="font-semibold text-green-700">
                      {service.price}
                    </span>

                    <button
                      onClick={() => setSelectedService(service)}
                      className="flex items-center gap-1 text-sm font-semibold text-gray-900 transition hover:text-green-600"
                    >
                      Book Now <ArrowRight size={16} />
                    </button>

                  </div>
                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-gray-50 px-6 py-20">
        <div className="mx-auto max-w-7xl">

          <div className="grid gap-12 md:grid-cols-2 md:items-center">

            <div>
              <span className="font-semibold uppercase tracking-wider text-green-600">
                Why GreenNest?
              </span>

              <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
                Your Garden Is In Good Hands
              </h2>

              <p className="mt-5 leading-8 text-gray-600">
                We connect you with gardening professionals who
                understand plants and know how to take care of them.
              </p>

              <div className="mt-8 space-y-5">

                {[
                  "Verified gardening professionals",
                  "Convenient service booking",
                  "Affordable and transparent pricing",
                  "Quality gardening support",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="shrink-0 text-green-600" />
                    <span className="font-medium text-gray-700">
                      {item}
                    </span>
                  </div>
                ))}

              </div>
            </div>

            <img
              src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=1000"
              alt="Beautiful maintained garden"
              className="h-[400px] w-full rounded-3xl object-cover"
            />

          </div>
        </div>
      </section>

      {/* Booking CTA */}
      <section id="booking" className="px-6 py-20">
        <div className="mx-auto max-w-5xl rounded-3xl bg-green-700 px-8 py-14 text-center text-white md:px-16">

          <CalendarDays className="mx-auto mb-5" size={42} />

          <h2 className="text-3xl font-bold md:text-4xl">
            Ready to Give Your Garden Some Love?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-green-50">
            Book a gardening professional and make your space
            healthier, greener, and more beautiful.
          </p>

          <button
            onClick={() => {
              document.getElementById("services")?.scrollIntoView({
                behavior: "smooth",
              });
            }}
            className="mt-8 rounded-full bg-white px-8 py-3.5 font-semibold text-green-700 transition hover:bg-green-50"
          >
            Explore Services
          </button>

        </div>
      </section>

      {/* Booking Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">

            {/* Modal Header */}
            <div className="mb-6 flex items-center justify-between">

              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  Book a Service
                </h2>

                <p className="mt-1 text-sm text-green-600">
                  {selectedService.title}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="rounded-full p-2 text-gray-500 transition hover:bg-gray-100 hover:text-red-500"
              >
                <X size={22} />
              </button>

            </div>

            {/* Service Price */}
            <div className="mb-5 rounded-xl bg-green-50 p-4">

              <p className="text-sm text-gray-600">
                Starting Price
              </p>

              <p className="text-xl font-bold text-green-700">
                ₹{selectedService.amount}
              </p>

            </div>

            {/* Booking Form */}
            <form onSubmit={handleBooking} className="space-y-4">

              <input
                type="text"
                name="name"
                placeholder="Your Full Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full rounded-lg border p-3 outline-none focus:border-green-600"
              />

              <input
                type="tel"
                name="phone"
                placeholder="10-digit Mobile Number"
                value={formData.phone}
                onChange={handleChange}
                pattern="[0-9]{10}"
                maxLength={10}
                required
                className="w-full rounded-lg border p-3 outline-none focus:border-green-600"
              />

              <textarea
                name="address"
                placeholder="Enter your complete address"
                value={formData.address}
                onChange={handleChange}
                required
                rows={3}
                className="w-full rounded-lg border p-3 outline-none focus:border-green-600"
              />

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Preferred Date
                </label>

                <input
                  type="date"
                  name="date"
                  min={new Date().toISOString().split("T")[0]}
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border p-3 outline-none focus:border-green-600"
                />
              </div>

              <select
                name="time"
                value={formData.time}
                onChange={handleChange}
                required
                className="w-full rounded-lg border p-3 outline-none focus:border-green-600"
              >
                <option value="">Select Time Slot</option>
                <option value="09:00 AM - 11:00 AM">
                  09:00 AM - 11:00 AM
                </option>
                <option value="11:00 AM - 01:00 PM">
                  11:00 AM - 01:00 PM
                </option>
                <option value="02:00 PM - 04:00 PM">
                  02:00 PM - 04:00 PM
                </option>
                <option value="04:00 PM - 06:00 PM">
                  04:00 PM - 06:00 PM
                </option>
              </select>

              <textarea
                name="notes"
                placeholder="Additional instructions (optional)"
                value={formData.notes}
                onChange={handleChange}
                rows={2}
                className="w-full rounded-lg border p-3 outline-none focus:border-green-600"
              />

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-green-600 py-3 font-semibold text-white transition hover:bg-green-700"
              >
                <CalendarDays size={18} />
                Confirm Booking
              </button>

            </form>

          </div>
        </div>
      )}

    </main>
  );
};

export default GardeningServices;
