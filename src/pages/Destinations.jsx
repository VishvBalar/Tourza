import { useState } from "react";
import { Link } from "react-router-dom";

const destinations = [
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
    id: 6,
    name: "Iceland",
    tagline: "Land of Fire & Ice",
    description: "Northern lights and geothermal wonders",
    image: "https://images.unsplash.com/photo-1504829857797-ddff29c27927?w=800&q=80",
    tours: 6,
    category: "Adventure",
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
  },
  {
    id: 8,
    name: "Patagonia",
    tagline: "Wild Frontier",
    description: "Untamed wilderness and dramatic landscapes",
    image: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=800&q=80",
    tours: 5,
    category: "Adventure",
    popular: false
  }
];

const categories = ["All", "Beach", "Mountain", "City", "Culture", "Adventure"];

export default function Destinations() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredDestinations = destinations.filter(dest => {
    const matchesCategory = selectedCategory === "All" || dest.category === selectedCategory;
    const matchesSearch = dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         dest.tagline.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-32 pb-20">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <div className="text-center mb-8">
          <h1 className="text-5xl md:text-6xl font-bold text-dark mb-4">
            Explore Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Destinations</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover breathtaking places around the world. Your next adventure awaits.
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="relative">
            <input
              type="text"
              placeholder="Search destinations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-6 py-4 pl-14 rounded-full border-2 border-gray-200 focus:border-accent focus:outline-none shadow-lg transition-all"
            />
            <svg
              className="w-6 h-6 text-gray-400 absolute left-5 top-1/2 -translate-y-1/2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2.5 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? "bg-gradient-to-r from-primary to-accent text-white shadow-lg scale-105"
                  : "bg-white text-gray-700 hover:bg-gray-100 border-2 border-gray-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Destinations Grid */}
      <div className="max-w-7xl mx-auto px-6">
        {filteredDestinations.length === 0 ? (
          <div className="text-center py-20">
            <svg
              className="w-24 h-24 text-gray-300 mx-auto mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <p className="text-xl text-gray-500">No destinations found matching your criteria</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredDestinations.map((destination) => (
              <Link
                key={destination.id}
                to={`/tour/${destination.id}`}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
              >
                {/* Popular Badge */}
                {destination.popular && (
                  <div className="absolute top-4 right-4 z-10 bg-accent text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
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
                  <h3 className="text-2xl font-bold text-dark mb-1 group-hover:text-primary transition-colors">
                    {destination.name}
                  </h3>
                  <p className="text-accent font-semibold text-sm mb-3">
                    {destination.tagline}
                  </p>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {destination.description}
                  </p>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-2 text-gray-600">
                      <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                      </svg>
                      <span className="text-sm font-medium">{destination.tours} Tours</span>
                    </div>
                    <div className="flex items-center gap-2 text-accent font-semibold group-hover:gap-3 transition-all">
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
        )}
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-6 mt-20">
        <div className="bg-gradient-to-r from-primary to-accent rounded-3xl p-12 text-center shadow-2xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Can't Find Your Dream Destination?
          </h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Let us create a custom travel package tailored to your preferences and budget.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary font-bold rounded-full hover:bg-gray-100 transition-all shadow-xl hover:scale-105"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
            <span>Contact Us</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
