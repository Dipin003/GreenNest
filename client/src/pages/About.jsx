
import {
  Leaf,
  Heart,
  Sprout,
  ShieldCheck,
  Users,
  ArrowRight,
  CheckCircle2,
  Flower2,
} from "lucide-react";
import { Link } from "react-router-dom";

const values = [
  {
    icon: Leaf,
    title: "Sustainable Living",
    description:
      "We encourage greener lifestyles by making plants and gardening accessible to everyone.",
  },
  {
    icon: Heart,
    title: "Care & Passion",
    description:
      "Every plant deserves care. We connect plant lovers with quality products and helpful guidance.",
  },
  {
    icon: ShieldCheck,
    title: "Quality You Trust",
    description:
      "We aim to bring healthy plants, reliable gardening products, and verified gardening professionals.",
  },
  {
    icon: Users,
    title: "Growing Together",
    description:
      "We support local nurseries, gardeners, and communities by bringing them together on one platform.",
  },
];

const highlights = [
  "Quality plants from nursery partners",
  "Easy access to gardening essentials",
  "Verified gardening professionals",
  "Convenient online plant shopping",
];

const About = () => {
  return (
    <section
      id="about"
      className="overflow-hidden bg-[#fafaf5] text-[#244b36]"
    >
      {/* Hero Section */}
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:px-10 lg:py-28">

        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-800">
            <Sprout size={16} />
            Growing a Greener Tomorrow
          </span>

          <h1 className="mt-7 font-serif text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Bringing Nature
            <br />
            Closer to <span className="text-[#72966b]">You.</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-[#647363]">
            GreenNest is your one-stop destination for plants,
            gardening essentials, and professional gardening services.
            We make it easier for everyone to create beautiful,
            healthy, and greener spaces.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-full bg-[#244b36] px-7 py-3.5 font-semibold text-white transition hover:bg-[#183a29]"
            >
              Explore Plants
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/services"
              className="rounded-full border border-[#244b36] px-7 py-3.5 font-semibold transition hover:bg-green-50"
            >
              Our Services
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -right-5 -top-5 h-full w-full rounded-[2rem] bg-[#dce8d6]" />

          <img
            src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1000"
            alt="Beautiful green plants and gardening"
            className="relative h-[350px] w-full rounded-[2rem] object-cover shadow-xl sm:h-[470px]"
          />

          <div className="absolute -bottom-6 left-5 rounded-2xl bg-white p-5 shadow-xl sm:left-10">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-green-100 p-3">
                <Flower2 className="text-green-800" size={25} />
              </div>
              <div>
                <p className="font-serif text-xl font-bold">
                  Grow Naturally
                </p>
                <p className="text-xs text-gray-500">
                  Live greener, live better.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Our Story */}
      <div className="bg-white px-5 py-20 md:px-10">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">

          <div>
            <img
              src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=1000"
              alt="Gardening and growing plants"
              className="h-[350px] w-full rounded-3xl object-cover sm:h-[420px]"
            />
          </div>

          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#72966b]">
              Our Story
            </span>

            <h2 className="mt-4 font-serif text-3xl font-bold sm:text-4xl">
              A Little Green Can Make a Big Difference.
            </h2>

            <p className="mt-6 leading-8 text-[#647363]">
              We believe that everyone deserves a little more nature
              in their everyday life. Whether it is a small indoor
              plant, a balcony full of flowers, or a beautifully
              maintained garden, GreenNest helps make it possible.
            </p>

            <p className="mt-4 leading-8 text-[#647363]">
              Our platform brings together plant lovers, trusted
              nurseries, and skilled gardeners, making it simple
              to discover plants, purchase gardening supplies,
              and find professional gardening assistance.
            </p>

            <div className="mt-7 space-y-4">
              {highlights.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2
                    size={20}
                    className="shrink-0 text-green-700"
                  />
                  <span className="text-sm font-medium text-gray-600">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="mx-auto grid max-w-7xl gap-6 px-5 py-20 md:grid-cols-2 md:px-10">
        <div className="rounded-3xl bg-[#244b36] p-8 text-white sm:p-10">
          <div className="mb-6 inline-flex rounded-2xl bg-white/10 p-4">
            <Sprout size={30} />
          </div>

          <h3 className="font-serif text-3xl font-bold">
            Our Mission
          </h3>

          <p className="mt-5 leading-8 text-green-100/80">
            To make gardening simple and accessible by connecting
            customers with healthy plants, quality gardening
            products, and reliable gardening professionals.
          </p>
        </div>

        <div className="rounded-3xl bg-[#e7eddf] p-8 sm:p-10">
          <div className="mb-6 inline-flex rounded-2xl bg-white p-4">
            <Leaf size={30} className="text-[#244b36]" />
          </div>

          <h3 className="font-serif text-3xl font-bold">
            Our Vision
          </h3>

          <p className="mt-5 leading-8 text-[#647363]">
            To build a greener community where every home,
            workplace, and outdoor space has the opportunity
            to grow and flourish with nature.
          </p>
        </div>
      </div>

      {/* Our Values */}
      <div className="bg-[#f0f3eb] px-5 py-20 md:px-10">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#72966b]">
              What We Believe In
            </span>

            <h2 className="mt-4 font-serif text-3xl font-bold sm:text-4xl">
              The Values Behind GreenNest
            </h2>

            <p className="mt-4 leading-7 text-[#647363]">
              Everything we do is rooted in our love for nature
              and our commitment to making gardening better.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <div
                  key={value.title}
                  className="group rounded-3xl bg-white p-7 transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="mb-6 inline-flex rounded-2xl bg-[#e8f0e4] p-4 transition group-hover:bg-[#244b36]">
                    <Icon
                      size={27}
                      className="text-[#244b36] transition group-hover:text-white"
                    />
                  </div>

                  <h3 className="font-serif text-xl font-bold">
                    {value.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-500">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div className="px-5 py-20 md:px-10">
        <div className="mx-auto max-w-7xl rounded-[2rem] bg-[#244b36] px-6 py-14 text-center text-white sm:px-12 sm:py-20">
          <Leaf size={35} className="mx-auto text-green-200" />

          <h2 className="mx-auto mt-6 max-w-2xl font-serif text-3xl font-bold sm:text-5xl">
            Ready to Bring More Green Into Your Life?
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-7 text-green-100/80">
            Discover beautiful plants, explore gardening essentials,
            and find the right help to grow your dream garden.
          </p>

          <Link
            to="/shop"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-[#244b36] transition hover:bg-green-100"
          >
            Start Exploring
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default About;
