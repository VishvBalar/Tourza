import { motion } from "framer-motion";
import { useState } from "react";
import { FaStar, FaMapMarkerAlt, FaCalendarAlt, FaArrowRight, FaFilter } from "react-icons/fa";
import { Link } from "react-router-dom";
import { fadeIn, staggerContainer } from "../utils/scrollAnimations";

const Testimonials = () => {
  const [selectedFilter, setSelectedFilter] = useState("all");

  const testimonials = [
    {
      id: 1,
      name: "Jennifer Martinez",
      location: "New York, USA",
      rating: 5,
      tour: "Maldives Paradise Escape",
      category: "Beach & Island",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
      tourImage: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80",
      text: "Absolutely incredible experience! Tourza made our honeymoon unforgettable. Every detail was perfectly planned, from the overwater villa to the romantic sunset dinners. The personal touches made it truly special. Highly recommend!",
      date: "December 2024",
      highlights: ["Overwater Villa", "Sunset Dinners", "Snorkeling"]
    },
    {
      id: 2,
      name: "David Thompson",
      location: "London, UK",
      rating: 5,
      tour: "Swiss Alps Adventure",
      category: "Mountain & Adventure",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
      tourImage: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800&q=80",
      text: "The Swiss Alps tour exceeded all expectations. The scenery was breathtaking, the guides were knowledgeable, and the itinerary was perfectly paced. Every moment felt like a dream. Worth every penny!",
      date: "November 2024",
      highlights: ["Mountain Hiking", "Scenic Trains", "Swiss Chocolate"]
    },
    {
      id: 3,
      name: "Priya Sharma",
      location: "Mumbai, India",
      rating: 5,
      tour: "Bali Cultural Journey",
      category: "Culture & Heritage",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
      tourImage: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80",
      text: "What a magical journey through Bali! The cultural experiences were authentic, the temples stunning, and our guide was fantastic. Tourza really knows how to create meaningful travel experiences.",
      date: "October 2024",
      highlights: ["Temple Tours", "Rice Terraces", "Cooking Class"]
    },
    {
      id: 4,
      name: "Robert Johnson",
      location: "Sydney, Australia",
      rating: 5,
      tour: "Iceland Northern Lights",
      category: "Adventure & Nature",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
      tourImage: "https://images.unsplash.com/photo-1504829857797-ddff29c27927?w=800&q=80",
      text: "Seeing the Northern Lights was on my bucket list for years. Tourza made it happen! The tour was well-organized, the accommodation was excellent, and we saw the aurora on three nights!",
      date: "September 2024",
      highlights: ["Northern Lights", "Blue Lagoon", "Glacier Hiking"]
    },
    {
      id: 5,
      name: "Maria Garcia",
      location: "Barcelona, Spain",
      rating: 5,
      tour: "Tokyo Modern Fusion",
      category: "City & Culture",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
      tourImage: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80",
      text: "Japan was always my dream destination, and Tourza brought it to life! The perfect blend of traditional culture and modern Tokyo. Every moment was spectacular!",
      date: "August 2024",
      highlights: ["Mt. Fuji", "Sushi Making", "Temple Tours"]
    },
    {
      id: 6,
      name: "James Wilson",
      location: "Toronto, Canada",
      rating: 5,
      tour: "Santorini Romance",
      category: "Beach & Romance",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
      tourImage: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800&q=80",
      text: "Santorini was even more beautiful than the photos! The cave hotel, wine tasting, and sunset cruise were highlights. Perfect romantic getaway planned to perfection by Tourza.",
      date: "July 2024",
      highlights: ["Cave Hotel", "Wine Tasting", "Sunset Cruise"]
    },
  ];

  const categories = ["all", "Beach & Island", "Beach & Romance", "Mountain & Adventure", "Culture & Heritage", "City & Culture", "Adventure & Nature"];

  const filteredTestimonials = selectedFilter === "all"
    ? testimonials
    : testimonials.filter(t => t.category === selectedFilter);

  const stats = [
    { value: "4.9/5.0", label: "Average Rating", icon: "⭐" },
    { value: "1,250+", label: "Reviews", icon: "💬" },
    { value: "10,000+", label: "Happy Travelers", icon: "✈️" },
    { value: "98%", label: "Recommend Us", icon: "👍" },
  ];

  return (
    <main className="min-h-screen bg-white pt-24">
      {/* Hero Section with Background */}
      <section className="relative bg-gradient-to-br from-dark via-primary to-accent py-20 overflow-hidden">
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center text-white"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="inline-block mb-6"
            >
              <div className="w-20 h-20 mx-auto bg-white/20 backdrop-blur-sm rounded-3xl flex items-center justify-center shadow-2xl">
                <svg className="w-11 h-11 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
            </motion.div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              Traveler Stories
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Real experiences from real travelers who created unforgettable memories with Tourza
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all group"
              >
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">{stat.icon}</div>
                <h3 className="text-3xl md:text-4xl font-bold text-dark mb-2">{stat.value}</h3>
                <p className="text-gray-600 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-white border-b border-gray-200 sticky top-20 z-40 backdrop-blur-sm bg-white/95">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-4 overflow-x-auto scrollbar-hide">
            <div className="flex items-center gap-2 text-gray-600 flex-shrink-0">
              <FaFilter className="w-4 h-4" />
              <span className="font-semibold">Filter:</span>
            </div>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedFilter(category)}
                className={`px-5 py-2.5 rounded-full font-medium transition-all whitespace-nowrap ${
                  selectedFilter === category
                    ? "bg-gradient-to-r from-accent to-orange-500 text-white shadow-lg scale-105"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category === "all" ? "All Stories" : category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-16 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          {/* Results Count */}
          <div className="mb-8 text-center">
            <p className="text-gray-600">
              Showing <span className="font-bold text-dark">{filteredTestimonials.length}</span> {filteredTestimonials.length === 1 ? 'story' : 'stories'}
              {selectedFilter !== "all" && <span> in <span className="text-accent font-semibold">{selectedFilter}</span></span>}
            </p>
          </div>

          {filteredTestimonials.length > 0 ? (
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-8"
            >
              {filteredTestimonials.map((testimonial) => (
              <motion.div
                key={testimonial.id}
                variants={fadeIn}
                whileHover={{ y: -5 }}
                className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all group"
              >
                {/* Tour Image Header */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={testimonial.tourImage}
                    alt={testimonial.tour}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-6 text-white">
                    <p className="text-sm font-semibold mb-1">{testimonial.category}</p>
                    <h3 className="text-xl font-bold">{testimonial.tour}</h3>
                  </div>
                </div>

                <div className="p-8">
                  {/* Profile Section */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-16 h-16 rounded-2xl object-cover shadow-lg"
                        />
                        <div className="absolute -bottom-2 -right-2 w-7 h-7 bg-gradient-to-br from-accent to-orange-500 rounded-full flex items-center justify-center shadow-lg">
                          <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-bold text-dark text-lg">{testimonial.name}</h4>
                        <p className="text-sm text-gray-500 flex items-center gap-1">
                          <FaMapMarkerAlt className="w-3 h-3 text-accent" />
                          {testimonial.location}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <FaStar key={i} className="w-5 h-5 text-accent fill-current" />
                      ))}
                    </div>
                  </div>

                  {/* Review Text */}
                  <div className="relative mb-6">
                    <svg className="absolute -top-2 -left-2 w-10 h-10 text-accent/10" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                    </svg>
                    <p className="text-gray-700 leading-relaxed text-base pl-6">
                      {testimonial.text}
                    </p>
                  </div>

                  {/* Highlights Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {testimonial.highlights.map((highlight, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1.5 bg-accent/10 text-accent text-xs font-semibold rounded-full"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>

                  {/* Date */}
                  <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                    <p className="text-sm text-gray-500 flex items-center gap-2">
                      <FaCalendarAlt className="w-4 h-4 text-accent" />
                      {testimonial.date}
                    </p>
                    <span className="text-xs text-accent font-bold uppercase tracking-wide">Verified</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
          ) : (
            <div className="text-center py-20">
              <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
                <FaFilter className="w-10 h-10 text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-dark mb-2">No Stories Found</h3>
              <p className="text-gray-600 mb-6">
                We don't have any stories in this category yet. Try selecting a different filter.
              </p>
              <button
                onClick={() => setSelectedFilter("all")}
                className="px-6 py-3 bg-gradient-to-r from-accent to-orange-500 text-white font-semibold rounded-full hover:shadow-lg transition-all"
              >
                View All Stories
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-dark via-primary to-accent relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Create Your Own Story?
            </h2>
            <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed">
              Join thousands of satisfied travelers and embark on your dream adventure today. Your story starts here.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/tours">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-3 px-8 py-4 bg-white text-dark font-bold rounded-full shadow-2xl hover:shadow-3xl transition-all"
                >
                  Explore Tours
                  <FaArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>
              <Link to="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-3 px-8 py-4 bg-white/10 backdrop-blur-sm border-2 border-white text-white font-bold rounded-full hover:bg-white/20 transition-all"
                >
                  Contact Us
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default Testimonials;
