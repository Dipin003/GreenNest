
import {
  ArrowUpRight,
  Leaf,
  Sprout,
  Star,
  MoveRight,
} from "lucide-react";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-[#f5f4eb]">
      {/* Decorative background */}
      <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#dce8d5]/50 blur-3xl" />
      <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-[#e8d8c3]/40 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:px-10 md:py-24">

        {/* Left Content */}
        <div className="z-10">
          {/* Badge */}
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#d6dfd0] bg-white/70 px-4 py-2">
            <Sprout size={16} className="text-[#52734d]" />
            <span className="text-xs font-semibold tracking-widest text-[#52734d]">
              GROW YOUR OWN PARADISE
            </span>
          </div>

          {/* Heading */}
          <h1 className="max-w-xl font-serif text-5xl font-medium leading-[1.12] tracking-tight text-[#183b2b] sm:text-6xl lg:text-7xl">
            Bring Nature
            <br />
            <span className="italic text-[#76956b]">
              Closer to
            </span>
            <br />
            Your Home.
          </h1>

          {/* Description */}
          <p className="mt-7 max-w-lg text-base leading-8 text-[#687467] sm:text-lg">
            Discover beautiful plants, find gardening essentials,
            and connect with trusted gardening experts.
            Let's make your space a little greener.
          </p>

          {/* CTA Buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#shop"
              className="group inline-flex items-center gap-3 rounded-full bg-[#244b36] px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-[#244b36]/20 transition hover:-translate-y-1 hover:bg-[#183b2b]"
            >
              Explore Plants
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:rotate-45"
              />
            </a>

            <a
              href="#services"
              className="group inline-flex items-center gap-2 rounded-full border border-[#cbd5c5] px-7 py-4 text-sm font-semibold text-[#244b36] transition hover:border-[#244b36] hover:bg-white"
            >
              Our Services
              <MoveRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
          </div>

          {/* Trust indicators */}
          <div className="mt-12 flex flex-wrap items-center gap-8 border-t border-[#dce1d5] pt-7">
            <div>
              <h3 className="text-2xl font-bold text-[#244b36]">
                2,500+
              </h3>
              <p className="mt-1 text-xs text-[#7b8577]">
                Happy Plant Lovers
              </p>
            </div>

            <div className="h-10 w-px bg-[#d5dccf]" />

            <div>
              <h3 className="text-2xl font-bold text-[#244b36]">
                500+
              </h3>
              <p className="mt-1 text-xs text-[#7b8577]">
                Plant Varieties
              </p>
            </div>

            <div className="h-10 w-px bg-[#d5dccf]" />

            <div>
              <div className="flex items-center gap-1">
                <Star size={18} className="fill-[#c58b50] text-[#c58b50]" />
                <h3 className="text-2xl font-bold text-[#244b36]">
                  4.9
                </h3>
              </div>
              <p className="mt-1 text-xs text-[#7b8577]">
                Customer Rating
              </p>
            </div>
          </div>
        </div>

        {/* Right Visual */}
        <div className="relative mx-auto w-full max-w-[540px]">
          {/* Main image */}
          <div className="relative overflow-hidden rounded-[48%_48%_20px_20px] border-[10px] border-white shadow-2xl shadow-[#244b36]/10">
            <img
              src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1000&q=85"
              alt="Beautiful green plants in a home garden"
              className="h-[420px] w-full object-cover sm:h-[540px]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#142d20]/30 via-transparent to-transparent" />
          </div>

          {/* Floating plant card */}
          <div className="absolute -left-5 bottom-20 flex items-center gap-3 rounded-2xl border border-white/80 bg-white/95 p-3 shadow-xl sm:-left-12">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e8f0e3]">
              <Leaf size={25} className="text-[#52734d]" />
            </div>

            <div>
              <p className="text-sm font-bold text-[#244b36]">
                Naturally Better
              </p>
              <p className="text-xs text-[#829080]">
                Grow a greener lifestyle
              </p>
            </div>
          </div>

          {/* Floating rating card */}
          <div className="absolute -right-2 top-16 rounded-2xl bg-white p-4 shadow-xl sm:-right-8">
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
            <p className="text-xs text-[#829080]">
              Grown with care 🌱
            </p>
          </div>

          {/* Decorative circle */}
          <div className="absolute -bottom-8 right-12 -z-10 h-32 w-32 rounded-full border border-[#9caf91]/50" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
