import React from "react";
import { Link } from "react-router-dom";
const heroImg = "https://picsum.photos/seed/hero/800/600";

const popularDestinations = [
  {
    id: 1,
    name: "Maldives",
    tagline: "Tropical Paradise",
    description: "Crystal clear waters and pristine beaches await you",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80",
    tours: 12,
    category: "Beach",
    popular: true
  },
  {
    id: 2,
    name: "Swiss Alps",
    tagline: "Mountain Wonder",
    description: "Breathtaking peaks and alpine adventures",
    image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800&q=80",
    tours: 8,
    category: "Mountain",
    popular: true
  },
  {
    id: 3,
    name: "Bali",
    tagline: "Island of Gods",
    description: "Ancient temples and lush tropical landscapes",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80",
    tours: 15,
    category: "Culture",
    popular: true
  },
  {
    id: 5,
    name: "Santorini",
    tagline: "Greek Paradise",
    description: "Stunning sunsets and white-washed buildings",
    image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800&q=80",
    tours: 7,
    category: "Beach",
    popular: true
  },
  {
    id: 4,
    name: "Dubai",
    tagline: "City of Gold",
    description: "Luxury shopping and modern architecture",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80",
    tours: 10,
    category: "City",
    popular: false
  },
  {
    id: 7,
    name: "Tokyo",
    tagline: "Urban Adventure",
    description: "Ancient traditions meet futuristic innovation",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80",
    tours: 11,
    category: "City",
    popular: false
  }
];

export default function Home(){
  return (
    <main className="min-h-screen text-gray-800">
      <section className="hero-bg text-white py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-12">
            <div className="space-y-6">
              <div className="space-y-3">
                <p className="text-sm font-medium text-yellow-300 tracking-wide uppercase">Explore The World</p>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">Discover Your Next Unforgettable Journey</h1>
              </div>
              <p className="text-base md:text-lg text-white/85 leading-relaxed max-w-md">Curated travel experiences for families, couples, and explorers. Create memories that last a lifetime with our handpicked destinations.</p>
              <div className="pt-4">
                <Link to="/destinations" className="inline-flex items-center gap-2 bg-yellow-500 text-blue-900 px-6 py-3 rounded-full font-semibold text-sm hover:bg-yellow-400 transition-all duration-300 shadow-lg hover:shadow-xl">
                  Explore Now
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
              </div>
            </div>
            <div className="flex justify-center md:justify-end">
              <img src={heroImg} alt="hero" className="w-64 rounded-lg shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold mb-6">Popular Destinations</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularDestinations.map((destination) => (
            <Link
              key={destination.id}
              to={`/tour/${destination.id}`}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
            >
              {/* Popular Badge */}
              {destination.popular && (
                <div className="absolute top-4 right-4 z-10 bg-yellow-500 text-blue-900 px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
                  Popular
                </div>
              )}

              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

                {/* Category Badge */}
                <div className="absolute bottom-4 left-4 bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-medium border border-white/30">
                  {destination.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-1 group-hover:text-blue-600 transition-colors">
                  {destination.name}
                </h3>
                <p className="text-yellow-600 font-semibold text-sm mb-3">
                  {destination.tagline}
                </p>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {destination.description}
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-2 text-gray-600">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                    <span className="text-sm font-medium">{destination.tours} Tours</span>
                  </div>
                  <div className="flex items-center gap-2 text-yellow-600 font-semibold group-hover:gap-3 transition-all">
                    <span className="text-sm">Explore</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-blue-50 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-white rounded-2xl p-8 shadow">
            <h3 className="text-xl font-bold">Ready to Plan Your Trip?</h3>
            <p className="mt-2 text-gray-600">Get a custom quote today and we'll help plan every detail.</p>
            <div className="mt-4">
              <Link to="/contact" className="bg-yellow-500 text-blue-900 px-5 py-2 rounded-full font-semibold">Enquire Now</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
