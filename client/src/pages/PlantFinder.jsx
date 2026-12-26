
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Sun,
  CloudSun,
  Droplets,
  Leaf,
  Home,
  Trees,
  RotateCcw,
  ArrowRight,
  Check,
  Sprout,
  Sparkles,
} from "lucide-react";

const plants = [
  {
    id: 1,
    name: "Snake Plant",
    category: "Indoor Plant",
    light: "Low",
    care: "Easy",
    location: "Indoor",
    water: "Every 2-3 weeks",
    description: "A hardy plant that thrives with minimal attention.",
    image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=600",
    tags: ["Air Purifying", "Beginner Friendly"],
  },
  {
    id: 2,
    name: "ZZ Plant",
    category: "Indoor Plant",
    light: "Low",
    care: "Easy",
    location: "Indoor",
    water: "Every 2-3 weeks",
    description: "Perfect for low-light corners and busy lifestyles.",
    image: "https://images.unsplash.com/photo-1632207691143-643e2d6e4e55?w=600",
    tags: ["Low Maintenance", "Shade Loving"],
  },
  {
    id: 3,
    name: "Peace Lily",
    category: "Flowering Plant",
    light: "Low",
    care: "Regular",
    location: "Indoor",
    water: "Weekly",
    description: "Elegant white flowers that bring calm to your space.",
    image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=600",
    tags: ["Flowering", "Air Purifying"],
  },
  {
    id: 4,
    name: "Aloe Vera",
    category: "Succulent",
    light: "Bright",
    care: "Easy",
    location: "Indoor",
    water: "Every 2 weeks",
    description: "A useful succulent that loves bright sunlight.",
    image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=600",
    tags: ["Medicinal", "Beginner Friendly"],
  },
  {
    id: 5,
    name: "Jade Plant",
    category: "Succulent",
    light: "Bright",
    care: "Easy",
    location: "Indoor",
    water: "Every 2 weeks",
    description: "A beautiful succulent with thick, glossy green leaves.",
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=600",
    tags: ["Good Luck", "Low Maintenance"],
  },
  {
    id: 6,
    name: "Hibiscus",
    category: "Flowering Plant",
    light: "Bright",
    care: "Regular",
    location: "Outdoor",
    water: "2-3 times weekly",
    description: "Bright tropical flowers that add color to your garden.",
    image: "https://images.unsplash.com/photo-1597055181300-a8f6e9c7b5e9?w=600",
    tags: ["Flowering", "Garden Favorite"],
  },
];

const questions = [
  {
    key: "light",
    title: "How much sunlight does your space receive?",
    subtitle: "Choose the lighting condition of your space.",
    options: [
      {
        value: "Low",
        label: "Low Light",
        detail: "Shady or indirect light",
        icon: CloudSun,
      },
      {
        value: "Bright",
        label: "Bright Light",
        detail: "Plenty of natural sunlight",
        icon: Sun,
      },
    ],
  },
  {
    key: "care",
    title: "How much time can you spend caring for plants?",
    subtitle: "We'll find plants that match your routine.",
    options: [
      {
        value: "Easy",
        label: "Minimal Care",
        detail: "Busy lifestyle, low maintenance",
        icon: Leaf,
      },
      {
        value: "Regular",
        label: "Regular Care",
        detail: "I enjoy caring for plants",
        icon: Droplets,
      },
    ],
  },
  {
    key: "location",
    title: "Where do you want to grow your plant?",
    subtitle: "Choose the perfect spot for your greenery.",
    options: [
      {
        value: "Indoor",
        label: "Indoors",
        detail: "Bedroom, living room or office",
        icon: Home,
      },
      {
        value: "Outdoor",
        label: "Outdoors",
        detail: "Balcony, terrace or garden",
        icon: Trees,
      },
    ],
  },
];

const initialAnswers = {
  light: "Low",
  care: "Easy",
  location: "Indoor",
};

const PlantFinder = () => {
  const [answers, setAnswers] = useState(initialAnswers);
  const [showResults, setShowResults] = useState(false);

  // Calculate plant recommendations
  const matches = useMemo(() => {
    return plants
      .map((plant) => {
        let score = 0;

        if (plant.light === answers.light) score++;
        if (plant.care === answers.care) score++;
        if (plant.location === answers.location) score++;

        return {
          ...plant,
          score,
          percentage: Math.round((score / 3) * 100),
        };
      })
      .sort((a, b) => b.score - a.score);
  }, [answers]);

  // Update user preferences
  const updateAnswer = (key, value) => {
    setAnswers((prev) => ({
      ...prev,
      [key]: value,
    }));

    setShowResults(false);
  };

  // Reset preferences
  const resetFinder = () => {
    setAnswers(initialAnswers);
    setShowResults(false);
  };

  return (
    <section
      id="plant-finder"
      className="bg-[#f7f8f3] px-4 py-20 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-800">
            <Sparkles size={16} />
            Your personal plant assistant
          </span>

          <h2 className="mt-5 font-serif text-4xl font-bold text-[#244b36] sm:text-5xl">
            Find Your Perfect Plant
          </h2>

          <p className="mt-4 leading-7 text-gray-500">
            Answer a few simple questions and discover plants
            that match your lifestyle.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">

          {/* Questions */}
          <div className="space-y-6">
            {questions.map((question, index) => (
              <div
                key={question.key}
                className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100 font-bold text-green-800">
                    {index + 1}
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-gray-800">
                      {question.title}
                    </h3>

                    <p className="mt-1 text-sm text-gray-400">
                      {question.subtitle}
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {question.options.map((option) => {
                    const Icon = option.icon;
                    const selected =
                      answers[question.key] === option.value;

                    return (
                      <button
                        key={option.value}
                        type="button"
                        aria-pressed={selected}
                        onClick={() =>
                          updateAnswer(question.key, option.value)
                        }
                        className={`relative flex items-center gap-4 rounded-2xl border p-4 text-left transition-all ${
                          selected
                            ? "border-green-700 bg-green-50 ring-1 ring-green-700"
                            : "border-gray-200 hover:border-green-400 hover:bg-green-50/50"
                        }`}
                      >
                        <div
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                            selected
                              ? "bg-green-700 text-white"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          <Icon size={23} />
                        </div>

                        <div>
                          <p className="font-semibold text-gray-800">
                            {option.label}
                          </p>

                          <p className="mt-1 text-xs text-gray-500">
                            {option.detail}
                          </p>
                        </div>

                        {selected && (
                          <Check
                            size={18}
                            className="absolute right-3 top-3 text-green-700"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* Actions */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <button
                onClick={resetFinder}
                className="flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-green-700"
              >
                <RotateCcw size={17} />
                Reset preferences
              </button>

              <button
                onClick={() => setShowResults(true)}
                className="flex items-center gap-2 rounded-full bg-[#244b36] px-7 py-3.5 font-semibold text-white transition hover:bg-green-800"
              >
                Find My Plants
                <ArrowRight size={18} />
              </button>
            </div>
          </div>

          {/* Results Panel */}
          <div className="relative flex min-h-[480px] flex-col overflow-hidden rounded-3xl bg-[#244b36] p-8 text-white sm:p-10">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/5" />
            <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-white/5" />

            <div className="relative z-10">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
                <Sprout size={30} />
              </div>

              <h3 className="mt-8 font-serif text-3xl font-bold">
                {showResults
                  ? "Your plant matches"
                  : "Let's grow something beautiful"}
              </h3>

              <p className="mt-4 max-w-sm leading-7 text-green-100/80">
                {showResults
                  ? "Here are the plants ranked according to your preferences."
                  : "Tell us about your space and lifestyle to find your perfect green companion."}
              </p>

              {!showResults ? (
                <div className="mt-10 space-y-5">
                  {[
                    "Personalized recommendations",
                    "Plants for your lifestyle",
                    "Easy care information",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <span className="rounded-full bg-white/15 p-1">
                        <Check size={15} />
                      </span>
                      <span className="text-sm text-green-50">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mt-8 max-h-[480px] space-y-4 overflow-y-auto pr-2">
                  {matches.map((plant) => (
                    <div
                      key={plant.id}
                      className="flex items-center gap-4 rounded-2xl bg-white/10 p-3"
                    >
                      <img
                        src={plant.image}
                        alt={plant.name}
                        className="h-20 w-20 rounded-xl object-cover"
                      />

                      <div className="min-w-0 flex-1">
                        <h4 className="font-bold">{plant.name}</h4>

                        <p className="mt-1 text-xs text-green-100/70">
                          {plant.category}
                        </p>

                        <span className="mt-2 inline-block rounded-full bg-green-300/20 px-3 py-1 text-xs">
                          {plant.percentage}% Match
                        </span>

                        <p className="mt-2 text-xs text-green-100/70">
                          <Droplets size={12} className="mr-1 inline" />
                          {plant.water}
                        </p>
                      </div>
                    </div>
                  ))}

                  <p className="pt-2 text-xs text-green-100/60">
                    Recommendations are based on your selected preferences.
                  </p>
                </div>
              )}

              <div className="mt-10">
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-[#244b36] transition hover:bg-green-100"
                >
                  Explore All Plants
                  <ArrowRight size={17} />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Note */}
        <p className="mt-10 text-center text-sm text-gray-400">
          <Leaf size={15} className="mr-1 inline text-green-700" />
          Helping you create a greener, happier space.
        </p>
      </div>
    </section>
  );
};

export default PlantFinder;
