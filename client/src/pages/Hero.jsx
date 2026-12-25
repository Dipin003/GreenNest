
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Leaf,
  Sprout,
  Star,
  MoveRight,
  CheckCircle2,
} from "lucide-react";

const Hero = () => {
  const stats = [
    { value: "2,500+", label: "Happy Plant Lovers" },
    { value: "500+", label: "Plant Varieties" },
    { value: "4.9", label: "Customer Rating", rating: true },
  ];

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-[#f5f4eb]"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-[#dce8d5]/60 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-[450px] w-[450px] rounded-full bg-[#e8d8c3]/40 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 py-16 md:grid-cols-2 md:px-10 md:py-20 lg:gap-20 lg:py-24">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -45 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="z-10"
        >
          {/* Announcement Badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#d6dfd0] bg-white/80 px-4 py-2 shadow-sm">
            <Sprout size={16} className="text-[#52734d]" />
            <span className="text-[11px] font-bold tracking-[0.18em] text-[#52734d]">
              GROW YOUR OWN PARADISE
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="max-w-xl font-serif text-[48px] font-medium leading-[1.12] tracking-tight text-[#183b2b] sm:text-6xl lg:text-[76px]">
            Bring Nature
            <span className="block italic text-[#76956b]">
              Closer to
            </span>
            Your Home.
          </h1>

          {/* Description */}
          <p className="mt-7 max-w-lg text-[15px] leading-8 text-[#687467] sm:text-lg">
            Discover beautiful plants, explore premium gardening
            essentials, and connect with trusted gardening experts.
            Let's make your everyday space a little greener.
          </p>

          {/* CTA Buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              to="/shop"
              className="group inline-flex items-center gap-3 rounded-full bg-[#244b36] px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-[#244b36]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#183b2b] hover:shadow-xl"
            >
              Explore Plants
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:rotate-45"
              />
            </Link>

            <Link
              to="/gardening-services"
              className="group inline-flex items-center gap-2 rounded-full border border-[#cbd5c5] bg-white/30 px-7 py-4 text-sm font-semibold text-[#244b36] transition-all duration-300 hover:-translate-y-1 hover:border-[#244b36] hover:bg-white"
            >
              Our Services
              <MoveRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 grid max-w-lg grid-cols-3 gap-3 border-t border-[#dce1d5] pt-7 sm:gap-6">
            {stats.map((stat, index) => (
              <div key={stat.label}>
                <div className="flex items-center gap-1">
                  {stat.rating && (
                    <Star
                      size={17}
                      className="fill-[#c58b50] text-[#c58b50]"
                    />
                  )}
                  <h3 className="text-xl font-bold text-[#244b36] sm:text-2xl">
                    {stat.value}
                  </h3>
                </div>

                <p className="mt-1 text-[10px] text-[#7b8577] sm:text-xs">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT VISUAL */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 25 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-[510px] lg:max-w-[540px]"
        >
          {/* Decorative Background Circle */}
          <div className="absolute -right-8 -top-8 h-48 w-48 rounded-full bg-[#dce8d5]/80 blur-2xl" />

          {/* Image Container */}
          <div className="relative overflow-hidden rounded-[48%_48%_24px_24px] border-[9px] border-white bg-[#dce8d5] shadow-2xl shadow-[#244b36]/10 sm:border-[12px]">
            <img
              src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1200&q=90"
              alt="Beautiful green plants in a home garden"
              className="h-[390px] w-full object-cover transition-transform duration-1000 hover:scale-105 sm:h-[510px] lg:h-[550px]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#142d20]/30 via-transparent to-transparent" />
          </div>

          {/* Floating Quality Card */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -left-3 bottom-20 flex items-center gap-3 rounded-2xl border border-white/80 bg-white/95 p-3 shadow-xl sm:-left-12 sm:p-4"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e8f0e3]">
              <Leaf size={25} className="text-[#52734d]" />
            </div>

            <div>
              <p className="text-sm font-bold text-[#244b36]">
                Naturally Better
              </p>
              <p className="mt-1 text-xs text-[#829080]">
                Grow a greener lifestyle
              </p>
            </div>
          </motion.div>

          {/* Floating Rating Card */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5,
            }}
            className="absolute -right-2 top-14 rounded-2xl border border-white/70 bg-white/95 p-4 shadow-xl sm:-right-8"
          >
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((item) => (
                <Star
                  key={item}
                  size={13}
                  className="fill-[#d6a15b] text-[#d6a15b]"
                />
              ))}
            </div>

            <p className="mt-2 text-sm font-bold text-[#244b36]">
              Love for Plants
            </p>
            <p className="mt-1 text-xs text-[#829080]">
              Grown with care 🌱
            </p>
          </motion.div>

          {/* Bottom Decorative Badge */}
          <div className="absolute -bottom-5 right-8 flex items-center gap-2 rounded-full border border-white bg-[#244b36] px-5 py-3 text-xs font-semibold text-white shadow-lg">
            <CheckCircle2 size={15} />
            Nature Starts Here
          </div>

          {/* Decorative Circle */}
          <div className="absolute -bottom-10 -right-8 -z-10 h-36 w-36 rounded-full border border-[#9caf91]/60" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
