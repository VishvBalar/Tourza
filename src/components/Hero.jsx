import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1920&q=80",
    title: "Discover Paradise Beaches",
    subtitle: "Experience the world's most stunning coastal destinations"
  },
  {
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80",
    title: "Explore Mountain Peaks",
    subtitle: "Adventure awaits in breathtaking mountain landscapes"
  },
  {
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920&q=80",
    title: "Wander Through Cities",
    subtitle: "Immerse yourself in vibrant cultures and urban wonders"
  },
  {
    image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1920&q=80",
    title: "Tropical Island Getaways",
    subtitle: "Find your perfect escape in exotic island paradises"
  }
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
        setIsAnimating(false);
      }, 500);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index) => {
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentSlide(index);
      setIsAnimating(false);
    }, 500);
  };

  return (
    <section className="relative h-[600px] md:h-[700px] lg:h-[800px] overflow-hidden pt-32">
      {/* Background Images Carousel */}
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
              index === currentSlide
                ? "opacity-100 scale-100"
                : "opacity-0 scale-110"
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/60 to-primary/30"></div>
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative h-full max-w-7xl mx-auto px-6 flex items-center z-10">
        <div className="max-w-3xl">
          {/* Animated Heading */}
          <div className="overflow-hidden">
            <h1
              className={`text-4xl md:text-5xl lg:text-7xl font-bold text-white leading-tight transition-all duration-700 ${
                isAnimating
                  ? "translate-y-full opacity-0"
                  : "translate-y-0 opacity-100"
              }`}
            >
              {slides[currentSlide].title}
            </h1>
          </div>

          {/* Animated Subtitle */}
          <div className="overflow-hidden mt-6">
            <p
              className={`text-lg md:text-xl lg:text-2xl text-white/90 leading-relaxed transition-all duration-700 delay-100 ${
                isAnimating
                  ? "translate-y-full opacity-0"
                  : "translate-y-0 opacity-100"
              }`}
            >
              {slides[currentSlide].subtitle}
            </p>
          </div>

          {/* CTA Buttons */}
          <div
            className={`mt-10 flex flex-wrap gap-4 transition-all duration-700 delay-200 ${
              isAnimating
                ? "translate-y-full opacity-0"
                : "translate-y-0 opacity-100"
            }`}
          >
            <Link
              to="/destinations"
              className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-white font-semibold rounded-full hover:brightness-110 transition-all shadow-xl hover:shadow-2xl hover:scale-105"
            >
              <span>Explore Destinations</span>
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </Link>
            <Link
              to="/packages"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white/20 backdrop-blur-sm text-white font-semibold rounded-full hover:bg-white/30 transition-all shadow-xl border-2 border-white/30 hover:scale-105"
            >
              <span>View Packages</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`transition-all duration-300 rounded-full ${
              index === currentSlide
                ? "w-12 h-3 bg-accent"
                : "w-3 h-3 bg-white/50 hover:bg-white/70"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white via-white/50 to-transparent pointer-events-none"></div>
    </section>
  );
}
