import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { FaStar, FaMapMarkerAlt, FaUsers, FaAward, FaGlobe, FaArrowRight, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { fadeIn, fadeInUp, staggerContainer } from "../utils/scrollAnimations";
import { toursData } from "../data/toursData";
import hero1 from "../assets/hero-section1.jpg";
import hero2 from "../assets/hero-section2.jpg";
import hero3 from "../assets/hero-section-3.jpg";
import hero4 from "../assets/hero-section-4.jpg";

// TourCard component - moved outside to prevent re-renders
const TourCard = ({ tour }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  // Generate random interval between 2.5 and 4.5 seconds for each card
  const [randomInterval] = useState(() => Math.floor(Math.random() * 2000) + 2500);

  // Get 5 images for the gallery
  const galleryImages = {
    1: [ // Maldives
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80",
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800&q=80",
      "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80"
    ],
    2: [ // Swiss Alps
      "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800&q=80",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
      "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?w=800&q=80",
      "https://images.unsplash.com/photo-1531973576160-7125cd663d86?w=800&q=80",
      "https://images.unsplash.com/photo-1531572753322-ad063cecc140?w=800&q=80"
    ],
    3: [ // Bali
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80",
      "https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=800&q=80",
      "https://images.unsplash.com/photo-1558862107-d49ef2a04d72?w=800&q=80",
      "https://images.unsplash.com/photo-1559628376-f3fe5f782a2e?w=800&q=80",
      "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=800&q=80"
    ],
    4: [ // Dubai
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80",
      "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800&q=80",
      "https://images.unsplash.com/photo-1512632578888-169bbbc64f33?w=800&q=80",
      "https://images.unsplash.com/photo-1546412414-e1885259563a?w=800&q=80",
      "https://images.unsplash.com/photo-1582672060674-bc2bd808a8b5?w=800&q=80"
    ],
    5: [ // Santorini
      "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800&q=80",
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&q=80",
      "https://images.unsplash.com/photo-1533104816931-20fa691ff6ca?w=800&q=80",
      "https://images.unsplash.com/photo-1613395877329-c3aa8c5d69e9?w=800&q=80",
      "https://images.unsplash.com/photo-1605795091521-7e7b01c1e040?w=800&q=80"
    ],
    6: [ // Iceland
      "https://images.unsplash.com/photo-1504829857797-ddff29c27927?w=800&q=80",
      "https://images.unsplash.com/photo-1483347756197-71ef80e95f73?w=800&q=80",
      "https://images.unsplash.com/photo-1531168556467-80082b110cc8?w=800&q=80",
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&q=80",
      "https://images.unsplash.com/photo-1476610182048-b716b8518aae?w=800&q=80"
    ]
  };

  const images = galleryImages[tour.id] || [tour.image, tour.image, tour.image, tour.image, tour.image];

  // Auto-advance images with random interval for each card
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, randomInterval);
    return () => clearInterval(timer);
  }, [images.length, randomInterval]);

  const nextImage = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="flex-shrink-0 w-[85vw] sm:w-80 bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all group md:my-2 hover:-translate-y-2 duration-300">
      <Link to={`/destination/${tour.id}`}>
        <div className="relative h-64 overflow-hidden">
          {/* Image Carousel */}
          <AnimatePresence initial={false}>
            <motion.img
              key={currentImageIndex}
              src={images[currentImageIndex]}
              alt={`${tour.name} ${currentImageIndex + 1}`}
              className="w-full h-full object-cover absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
            />
          </AnimatePresence>

          {/* Navigation Buttons */}
          <button
            onClick={prevImage}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/80 hover:bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all z-10 shadow-lg"
          >
            <FaChevronLeft className="w-3 h-3 text-dark" />
          </button>
          <button
            onClick={nextImage}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/80 hover:bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all z-10 shadow-lg"
          >
            <FaChevronRight className="w-3 h-3 text-dark" />
          </button>

          {/* Image Indicators */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
            {images.map((_, idx) => (
              <div
                key={idx}
                className={`h-1 rounded-full transition-all ${
                  idx === currentImageIndex
                    ? 'w-6 bg-white'
                    : 'w-1.5 bg-white/50'
                }`}
              />
            ))}
          </div>

          {/* Price Badge with Discount - Compact */}
          <div className="absolute top-3 right-3 z-10 flex flex-col items-end gap-1">
            {tour.discount && (
              <span className="bg-red-500 text-white px-2 py-0.5 rounded text-[10px] font-bold shadow-md">
                {tour.discount}% OFF
              </span>
            )}
            <div className="bg-white/95 backdrop-blur-sm px-2 py-1 rounded-lg shadow-md">
              {tour.originalPrice && (
                <div className="text-[10px] text-gray-500 line-through text-right">₹{tour.originalPrice}</div>
              )}
              <div className="text-sm font-bold text-accent">₹{tour.price}</div>
            </div>
          </div>
          {tour.popular && (
            <div className="absolute top-4 left-4 bg-primary text-white px-3 py-1 rounded-full text-xs font-semibold z-10">
              Popular
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </div>
        <div className="p-6">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
            <FaMapMarkerAlt className="text-accent" />
            <span>{tour.location}</span>
            <span className="mx-2">•</span>
            <span>{tour.duration}</span>
          </div>
          <h3 className="text-xl font-bold text-dark mb-2 group-hover:text-primary transition-colors">
            {tour.name}
          </h3>
          <p className="text-gray-600 text-sm line-clamp-2 mb-4">
            {tour.description}
          </p>
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <FaStar
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.floor(tour.rating)
                      ? "text-accent fill-current"
                      : "text-gray-300"
                  }`}
                />
              ))}
              <span className="text-sm text-gray-600 ml-2">
                {tour.rating}
              </span>
            </div>
            <span className="text-accent font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
              View Details <FaArrowRight className="w-3 h-3" />
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default function HomeModern() {
  const featuredTours = toursData.filter(tour => tour.popular).slice(0, 6);
  const [currentSlide, setCurrentSlide] = useState(0);
  const scrollContainerRef = useRef(null);

  const heroSlides = [
    {
      image: hero1,
      title: "Discover Your Dream",
      highlight: "Destination",
      subtitle: "Embark on extraordinary journeys to the world's most captivating places",
      badge: "✈ Premium Travel Experience",
    },
    {
      image: hero2,
      title: "Adventure Awaits",
      highlight: "Beyond Horizons",
      subtitle: "Experience thrilling expeditions and create memories that last forever",
      badge: "🏔️ Adventure Destinations",
    },
    {
      image: hero3,
      title: "Explore Paradise",
      highlight: "On Earth",
      subtitle: "Unwind in stunning landscapes where nature meets luxury",
      badge: "🏝️ Luxury Escapes",
    },
    {
      image: hero4,
      title: "Journey Into",
      highlight: "The Unknown",
      subtitle: "Discover hidden gems and immerse yourself in authentic cultures",
      badge: "🌍 Cultural Journeys",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 7500);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const stats = [
    { icon: FaUsers, value: "10,000+", label: "Happy Travelers" },
    { icon: FaGlobe, value: "50+", label: "Destinations" },
    { icon: FaAward, value: "15+", label: "Awards Won" },
    { icon: FaStar, value: "4.9", label: "Average Rating" },
  ];

  const experiences = [
    {
      title: "Beach Escapes",
      image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80",
      tours: 12,
      category: "Beach"
    },
    {
      title: "Mountain Adventures",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
      tours: 8,
      category: "Mountain"
    },
    {
      title: "Cultural Experiences",
      image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80",
      tours: 15,
      category: "Culture"
    },
    {
      title: "City Exploration",
      image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80",
      tours: 11,
      category: "City"
    },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      location: "New York, USA",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
      rating: 5,
      text: "Absolutely incredible experience! Tourza made our honeymoon unforgettable. Every detail was perfectly planned.",
    },
    {
      name: "David Chen",
      location: "London, UK",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
      rating: 5,
      text: "The Swiss Alps tour exceeded all expectations. The scenery was breathtaking and guides were exceptional.",
    },
    {
      name: "Maria Garcia",
      location: "Barcelona, Spain",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
      rating: 5,
      text: "Japan was my dream destination, and Tourza brought it to life! Every moment was spectacular.",
    },
  ];

  return (
    <main className="min-h-screen">
      {/* Hero Section with Auto-Changing Carousel */}
      <section className="relative min-h-screen h-screen flex items-center overflow-hidden pt-16 sm:pt-20 md:pt-24 bg-dark">
        {/* Background Image Carousel */}
        <AnimatePresence initial={false}>
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-dark/50 via-dark/25 to-dark/20 md:from-dark/50 md:via-dark/25 md:to-dark/20"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-dark/80 md:to-transparent z-10"></div>
            <img
              src={heroSlides[currentSlide].image}
              alt={heroSlides[currentSlide].title}
              className="w-full h-full object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Hero Content - Responsive Layout */}
        <div className="relative z-20 w-full h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-full md:max-w-2xl lg:max-w-3xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 50 }}
                  transition={{ duration: 0.8 }}
                  className="text-center md:text-left"
                >
                  {/* Badge */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="mb-4 sm:mb-6 flex justify-center md:justify-start"
                  >
                    <span className="inline-block px-3 sm:px-4 py-2 bg-accent/20 backdrop-blur-sm text-accent font-semibold rounded-full text-xs sm:text-sm border border-accent/30">
                      {heroSlides[currentSlide].badge}
                    </span>
                  </motion.div>

                  {/* Title */}
                  <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-title text-white mb-3 sm:mb-4 leading-tight"
                  >
                    {heroSlides[currentSlide].title}
                    <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-orange-400">
                      {heroSlides[currentSlide].highlight}
                    </span>
                  </motion.h1>

                  {/* Subtitle */}
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-base sm:text-lg md:text-xl lg:text-2xl font-subtitle text-white/90 mb-6 sm:mb-8 leading-relaxed max-w-xl mx-auto md:mx-0"
                  >
                    {heroSlides[currentSlide].subtitle}
                  </motion.p>

                  {/* Action Buttons */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    className="flex flex-col sm:flex-row flex-wrap justify-center md:justify-start gap-3 sm:gap-4"
                  >
                    <Link to="/destinations">
                      <motion.button
                        whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(245, 158, 11, 0.4)" }}
                        whileTap={{ scale: 0.95 }}
                        className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-accent to-orange-500 text-white font-bold rounded-full text-base sm:text-lg shadow-2xl transition-all flex items-center justify-center gap-2 group"
                      >
                        Explore Destinations
                        <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                      </motion.button>
                    </Link>
                    <Link to="/contact">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-white/10 backdrop-blur-sm text-white font-bold rounded-full text-base sm:text-lg border-2 border-white/30 hover:bg-white/20 transition-all flex items-center justify-center gap-2"
                      >
                        Plan Your Trip
                      </motion.button>
                    </Link>
                  </motion.div>

                  {/* Stats Quick Info */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.9 }}
                    className="mt-8 sm:mt-12 flex flex-wrap justify-center md:justify-start gap-4 sm:gap-6 lg:gap-8"
                  >
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Slide Indicators - Circular Dots */}
        <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-2 sm:gap-2.5">
          {heroSlides.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`rounded-full transition-all border-2 ${
                index === currentSlide 
                  ? "w-2.5 sm:w-3 h-2.5 sm:h-3 bg-accent border-accent" 
                  : "w-2 sm:w-2.5 h-2 sm:h-2.5 bg-white/20 border-white/40 hover:bg-white/40"
              }`}
              whileHover={{ scale: 1.2 }}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Scroll Indicator - Hidden on Small Mobile */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="hidden sm:block absolute bottom-6 sm:bottom-8 right-4 sm:right-8 text-white z-20"
        >
          <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </section>

      {/* Trending Destinations - Rounded Cards */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="relative">
            {/* Scrollable Container */}
            <div className="flex gap-6 overflow-x-auto overflow-y-visible scrollbar-hide pb-4 pt-4 snap-x snap-mandatory justify-center md:justify-start">
              {[
                {
                  name: "Dubai",
                  image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80",
                  icon: "🏙️"
                },
                {
                  name: "Vietnam",
                  image: "https://images.unsplash.com/photo-1528127269322-539801943592?w=800&q=80",
                  icon: "🏯"
                },
                {
                  name: "Bali",
                  image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80",
                  icon: "🏝️"
                },
                {
                  name: "Spiti Valley",
                  image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&q=80",
                  icon: "⛰️"
                },
                {
                  name: "Thailand",
                  image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800&q=80",
                  icon: "🛕"
                },
                {
                  name: "Jaisalmer",
                  image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800&q=80",
                  icon: "🐪"
                },
                {
                  name: "Kashmir",
                  image: "https://images.unsplash.com/photo-1605640840605-14ac1855827b?w=800&q=80",
                  icon: "🏔️"
                },
                {
                  name: "Kerala",
                  image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=80",
                  icon: "🌴"
                },
                {
                  name: "Andaman",
                  image: "https://images.unsplash.com/photo-1589197331516-7eb8f6e49df2?w=800&q=80",
                  icon: "🏖️"
                },
                {
                  name: "Maldives",
                  image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80",
                  icon: "🏝️"
                }
              ].map((destination, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="flex-shrink-0 snap-center"
                >
                  <Link to={`/destinations?country=${encodeURIComponent(destination.name)}`} className="block group">
                    <motion.div
                      whileHover={{ y: -10, scale: 1.05 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="relative w-24 h-24 md:w-28 md:h-28 mx-auto"
                    >
                      {/* Animated Gradient Border */}
                      <motion.div
                        animate={{
                          rotate: 360,
                        }}
                        transition={{
                          duration: 8,
                          repeat: Infinity,
                          ease: "linear"
                        }}
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-accent via-primary to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"
                      ></motion.div>

                      {/* Image Container */}
                      <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white shadow-lg group-hover:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.25)] transition-all duration-500">
                        <img
                          src={destination.image}
                          alt={destination.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        {/* Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent group-hover:from-black/40 transition-all duration-300"></div>

                        {/* Icon Badge */}
                        <motion.div
                          whileHover={{ scale: 1.2, rotate: 10 }}
                          className="absolute top-1 right-1 w-7 h-7 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-sm shadow-lg"
                        >
                          {destination.icon}
                        </motion.div>
                      </div>

                      {/* Decorative Rings */}
                      <motion.div
                        animate={{
                          scale: [1, 1.1, 1],
                          opacity: [0.5, 0.8, 0.5]
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                        className="absolute inset-0 rounded-full border-2 border-accent/30 group-hover:border-accent/60 transition-colors"
                      ></motion.div>
                    </motion.div>

                    {/* Destination Name */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 + 0.3 }}
                      className="mt-2 text-center"
                    >
                      <h3 className="text-sm md:text-base font-semibold text-dark group-hover:text-accent transition-colors">
                        {destination.name}
                      </h3>
                    </motion.div>
                  </Link>
                </motion.div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* Experience Categories */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-title text-dark mb-4">
              Choose Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Experience</span>
            </h2>
            <p className="text-xl font-subtitle text-gray-600 max-w-2xl mx-auto">
              From pristine beaches to mountain peaks, find your perfect adventure
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer shadow-lg"
              >
                <img
                  src={exp.image}
                  alt={exp.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform group-hover:translate-y-0 transition-transform">
                  <h3 className="text-2xl font-bold mb-2">{exp.title}</h3>
                  <p className="text-white/80 mb-3">{exp.tours} Destinations Available</p>
                  <Link to="/destinations" className="inline-flex items-center gap-2 text-accent font-semibold">
                    Explore <FaArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-title text-dark mb-4">
              Popular <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Destinations</span>
            </h2>
            <p className="text-xl font-subtitle text-gray-600">
              Handpicked destinations loved by thousands of travelers
            </p>
          </motion.div>

          <div className="relative group">
            <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-white/40 to-transparent z-20 pointer-events-none hidden lg:block"></div>
            <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-white/40 to-transparent z-20 pointer-events-none hidden lg:block"></div>
            
            <button
              onClick={() => scroll("left")}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-30 bg-white/90 hover:bg-accent text-dark hover:text-white p-3 rounded-full shadow-lg transition-all opacity-0 group-hover:opacity-100 -translate-x-6 lg:-translate-x-12 hidden sm:flex items-center justify-center"
            >
              <FaChevronLeft className="w-5 h-5" />
            </button>
            
            <button
              onClick={() => scroll("right")}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-30 bg-white/90 hover:bg-accent text-dark hover:text-white p-3 rounded-full shadow-lg transition-all opacity-0 group-hover:opacity-100 translate-x-6 lg:translate-x-12 hidden sm:flex items-center justify-center"
            >
              <FaChevronRight className="w-5 h-5" />
            </button>

            <div className="overflow-x-auto scrollbar-hide pb-4 md:py-4 scroll-smooth" ref={scrollContainerRef}>
              <div className="flex gap-6 min-w-max md:min-w-full snap-x snap-mandatory md:px-2">
                {featuredTours.map((tour) => (
                  <TourCard key={tour.id} tour={tour} />
                ))}
              </div>
            </div>
            <div className="text-center mt-4 sm:hidden">
              <motion.p
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-sm text-gray-500 flex items-center justify-center gap-2"
              >
                <FaChevronLeft className="w-3 h-3" />
                Scroll
                <FaChevronRight className="w-3 h-3" />
              </motion.p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link to="/destinations">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-primary to-accent text-white font-bold rounded-full text-lg shadow-xl inline-flex items-center gap-2"
              >
                View All Destinations <FaArrowRight />
              </motion.button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why You Should Book Section */}
      {/* About Tourza Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 via-white to-accent/5 relative overflow-hidden">
        {/* Background Decorations */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-accent/10 to-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-primary/10 to-accent/10 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              className="inline-block mb-4"
            >
              <div className="w-16 h-16 mx-auto bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center shadow-lg">
                <svg className="w-9 h-9 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-title text-dark mb-4">
              About <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Tourza</span>
            </h2>
            <p className="text-xl font-subtitle text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Your trusted partner in creating unforgettable travel experiences across the globe. We turn your wanderlust into reality.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all border border-gray-100"
              >
                <div className="w-14 h-14 mx-auto mb-4 bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl flex items-center justify-center">
                  <stat.icon className="w-7 h-7 text-accent" />
                </div>
                <h3 className="text-3xl font-bold text-dark mb-2">{stat.value}</h3>
                <p className="text-gray-600 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>,
                title: "Expert Local Guides",
                description: "Our experienced guides are passionate locals who know every hidden gem, authentic restaurant, and cultural secret of their destinations."
              },
              {
                icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>,
                title: "Safe & Secure Travel",
                description: "Your safety is our priority. We provide 24/7 support, travel insurance options, and carefully vetted accommodations and transportation."
              },
              {
                icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" /></svg>,
                title: "Customizable Itineraries",
                description: "Every traveler is unique. Customize your journey to match your interests, pace, and budget with our flexible tour packages."
              },
              {
                icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
                title: "Best Price Guarantee",
                description: "Get the best value for your money with competitive pricing, exclusive deals, and transparent costs with no hidden fees."
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all border border-gray-100 hover:border-accent/30"
              >
                <div className="w-16 h-16 mb-5 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform shadow-lg">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-dark mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

            {/* CTA Section */}
      <section className="py-12 bg-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="w-full bg-gradient-to-r from-dark to-primary/80 relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-10">
            <img
              src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920&q=80"
              alt="Travel"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="relative z-10 py-12 px-6 text-center max-w-7xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-title text-white mb-4">
                Ready For An <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-orange-400">Adventure?</span>
              </h2>
              <p className="text-lg font-subtitle text-white/90 mb-6 max-w-xl mx-auto">
                Let us help you plan your perfect trip
              </p>
              <Link to="/contact">
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(245, 158, 11, 0.4)" }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 bg-gradient-to-r from-accent to-orange-500 text-white font-bold rounded-full text-base shadow-xl inline-flex items-center gap-2 transition-all"
                >
                  Contact Us <FaArrowRight className="w-4 h-4" />
                </motion.button>
              </Link>
            </div>
          </motion.div>
      </section>

      {/* Traveler Stories */}
      <section className="py-24 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-10 w-72 h-72 bg-accent rounded-full mix-blend-multiply filter blur-xl"></div>
          <div className="absolute bottom-20 right-10 w-72 h-72 bg-primary rounded-full mix-blend-multiply filter blur-xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              className="inline-block mb-4"
            >
              <div className="w-16 h-16 mx-auto bg-gradient-to-br from-accent to-orange-500 rounded-2xl flex items-center justify-center shadow-lg">
                <svg className="w-9 h-9 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-title text-dark mb-4">
              Traveler <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-orange-500">Stories</span>
            </h2>
            <p className="text-xl font-subtitle text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Real experiences from adventurers who trusted us with their dream vacations
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="relative bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden group"
              >
                {/* Gradient Border Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="relative bg-white m-[2px] rounded-3xl p-8">
                  {/* Quote Icon */}
                  <div className="absolute top-6 right-6 opacity-10">
                    <svg className="w-16 h-16 text-accent" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                    </svg>
                  </div>

                  {/* Traveler Info */}
                  <div className="flex items-center gap-4 mb-6 relative z-10">
                    <div className="relative">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-20 h-20 rounded-2xl object-cover shadow-lg group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-gradient-to-br from-accent to-orange-500 rounded-full flex items-center justify-center shadow-lg">
                        <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-bold text-dark text-xl">{testimonial.name}</h4>
                      <p className="text-sm text-gray-500 flex items-center gap-1">
                        <FaMapMarkerAlt className="w-3 h-3 text-accent" />
                        {testimonial.location}
                      </p>
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="flex gap-1 mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ scale: 0, rotate: -180 }}
                        whileInView={{ scale: 1, rotate: 0 }}
                        transition={{ delay: 0.2 + i * 0.1, type: "spring" }}
                      >
                        <FaStar className="w-5 h-5 text-accent fill-current" />
                      </motion.div>
                    ))}
                  </div>

                  {/* Review Text */}
                  <p className="text-gray-700 leading-relaxed text-base italic relative z-10">
                    "{testimonial.text}"
                  </p>

                  {/* Bottom Accent */}
                  <div className="mt-6 pt-6 border-t border-gray-100">
                    <p className="text-xs text-accent font-semibold uppercase tracking-wide">Verified Traveler</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* View All Reviews Button */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              to="/testimonials"
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-accent to-orange-500 text-white font-bold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all"
            >
              View All Stories
              <FaArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
