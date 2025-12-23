import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaStar, FaMapMarkerAlt, FaClock, FaUsers, FaHeart, FaShare, FaCheck, FaTimes, FaChevronRight, FaChevronDown, FaChevronUp } from "react-icons/fa";
import { toursData } from "../data/toursData";
import { getActivitiesByTourId } from "../data/activitiesData";
import { fadeIn, fadeInUp } from "../utils/scrollAnimations";
import toast from "react-hot-toast";
import InquiryForm from "../components/InquiryForm";
import ActivityCard from "../components/ActivityCard";

export default function TourDetailModern() {
  const { id } = useParams();
  const tour = toursData.find(t => t.id === parseInt(id)) || toursData[0];
  const activities = getActivitiesByTourId(parseInt(id));

  const [activeTab, setActiveTab] = useState("overview");
  const [selectedImage, setSelectedImage] = useState(0);
  const [expandedDay, setExpandedDay] = useState(null);

  // Scroll to top when component mounts or tour changes
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }, [id]);

  const relatedTours = toursData.filter(t => t.category === tour.category && t.id !== tour.id).slice(0, 3);

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "itinerary", label: "Itinerary" },
    { id: "included", label: "What's Included" },
    { id: "reviews", label: "Reviews" }
  ];

  // Handle inquiry form submission
  const handleInquirySubmit = async (data) => {
    console.log("Tour Inquiry Data:", data);
    toast.success("Query sent successfully! We'll contact you soon.");
    // Here you would send data to your API
    // await fetch('/api/inquiries', { method: 'POST', body: JSON.stringify(data) });
  };

  // Generate 5 images for the gallery
  const getGalleryImages = () => {
    const baseImages = {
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
      ],
      7: [ // Tokyo
        "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80",
        "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=800&q=80",
        "https://images.unsplash.com/photo-1513407030348-c983a97b98d8?w=800&q=80",
        "https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=800&q=80",
        "https://images.unsplash.com/photo-1480796927426-f609979314bd?w=800&q=80"
      ],
      8: [ // Patagonia
        "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=800&q=80",
        "https://images.unsplash.com/photo-1531572753322-ad063cecc140?w=800&q=80",
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
        "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800&q=80",
        "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80"
      ]
    };

    return baseImages[tour.id] || [
      tour.image,
      tour.image,
      tour.image,
      tour.image,
      tour.image
    ];
  };

  const galleryImages = getGalleryImages();

  return (
    <main className="min-h-screen bg-gray-50 pt-16 sm:pt-20 md:pt-24">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <nav className="flex items-center gap-2 text-xs sm:text-sm text-gray-600 overflow-x-auto scrollbar-hide">
            <Link to="/" className="hover:text-primary transition whitespace-nowrap">Home</Link>
            <FaChevronRight className="w-3 h-3 flex-shrink-0" />
            <Link to="/tours" className="hover:text-primary transition whitespace-nowrap">Tours</Link>
            <FaChevronRight className="w-3 h-3 flex-shrink-0" />
            <span className="text-dark font-medium truncate">{tour.name}</span>
          </nav>
        </div>
      </div>

      {/* Hero Gallery Section */}
      <section className="bg-white py-4 sm:py-6 md:py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Title & Quick Info */}
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4 sm:mb-6">
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-2 sm:mb-3">
                <span className="px-2.5 py-1 bg-accent/10 text-accent rounded-full text-xs sm:text-sm font-semibold">
                  {tour.category}
                </span>
                {tour.popular && (
                  <span className="px-2.5 py-1 bg-primary/10 text-primary rounded-full text-xs sm:text-sm font-semibold">
                    Popular Choice
                  </span>
                )}
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-dark mb-3 sm:mb-4 leading-tight">
                {tour.name}
              </h1>
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-sm sm:text-base text-gray-600">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <FaMapMarkerAlt className="text-accent text-sm sm:text-base" />
                  <span className="font-medium">{tour.location}</span>
                </div>
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <FaClock className="text-accent text-sm sm:text-base" />
                  <span>{tour.duration}</span>
                </div>
                <div className="flex items-center gap-1">
                  <FaStar className="text-accent fill-current text-sm sm:text-base" />
                  <span className="font-semibold">{tour.rating}</span>
                  <span className="text-gray-500 text-xs sm:text-sm">({tour.reviews} reviews)</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 sm:gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="p-2.5 sm:p-3 border-2 border-gray-300 rounded-xl hover:border-accent hover:text-accent transition-colors"
              >
                <FaShare className="w-4 h-4 sm:w-5 sm:h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="p-2.5 sm:p-3 border-2 border-gray-300 rounded-xl hover:border-accent hover:text-accent transition-colors"
              >
                <FaHeart className="w-4 h-4 sm:w-5 sm:h-5" />
              </motion.button>
            </div>
          </div>

          {/* Modern Image Gallery - 5 Images */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-2 sm:gap-3 h-auto md:h-[600px]">
            {/* Main Large Image - Left Side */}
            <motion.div
              key={selectedImage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="col-span-1 md:col-span-7 h-[280px] sm:h-[350px] md:h-full rounded-xl sm:rounded-2xl overflow-hidden group relative"
            >
              <img
                src={galleryImages[selectedImage]}
                alt={`${tour.name} ${selectedImage + 1}`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 text-white text-sm sm:text-base font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                {selectedImage + 1} / {galleryImages.length}
              </div>
            </motion.div>

            {/* Right Side - 4 Images in Grid */}
            <div className="col-span-1 md:col-span-5 grid grid-cols-2 gap-2 sm:gap-3 h-auto md:h-full">
              {galleryImages.map((img, index) => {
                // Skip the currently selected image
                if (index === selectedImage) return null;

                return (
                  <motion.div
                    key={index}
                    className="rounded-xl sm:rounded-2xl overflow-hidden cursor-pointer group relative h-[130px] sm:h-[170px] md:h-auto"
                    onClick={() => setSelectedImage(index)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <img
                      src={img}
                      alt={`${tour.name} ${index + 1}`}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
                  </motion.div>
                );
              }).filter(Boolean).slice(0, 4)}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-4 sm:py-6 md:py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-3 gap-4 sm:gap-6 lg:items-stretch">
            {/* Left Column - Tour Details */}
            <div className="lg:col-span-2 flex">
              {/* Tabs */}
              <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg overflow-hidden w-full flex flex-col">
                <div className="border-b border-gray-200 bg-gradient-to-r from-primary/5 to-accent/5">
                  <div className="flex overflow-x-auto scrollbar-hide">
                    {tabs.map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-4 sm:px-6 py-3 sm:py-3.5 text-sm sm:text-base font-semibold transition-all whitespace-nowrap flex-1 lg:flex-none ${
                          activeTab === tab.id
                            ? "text-accent border-b-3 border-accent bg-white"
                            : "text-gray-600 hover:text-accent hover:bg-white/50"
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Tab Content */}
                <div className="p-4 sm:p-6 flex-grow overflow-y-auto">
                  <AnimatePresence mode="wait">
                    {activeTab === "overview" && (
                      <motion.div
                        key="overview"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="mb-4 sm:mb-6">
                          <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                              <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                              </svg>
                            </div>
                            <h2 className="text-xl sm:text-2xl font-bold text-dark">About This Tour</h2>
                          </div>
                          <p className="text-gray-600 leading-relaxed text-sm sm:text-base md:text-lg">{tour.description}</p>
                        </div>

                        <div className="bg-gradient-to-br from-accent/5 to-primary/5 rounded-xl p-4 sm:p-5 mb-4 sm:mb-6">
                          <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-br from-accent to-orange-500 flex items-center justify-center shadow-lg">
                              <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                              </svg>
                            </div>
                            <h3 className="text-lg sm:text-xl font-bold text-dark">Tour Highlights</h3>
                          </div>
                          <ul className="space-y-2 sm:space-y-3">
                            {tour.highlights.map((highlight, index) => (
                              <motion.li
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="flex items-start gap-2 sm:gap-3 bg-white rounded-lg p-3 sm:p-4 shadow-sm hover:shadow-md transition-all group"
                              >
                                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                                  <FaCheck className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                                </div>
                                <div className="flex-1 pt-1 sm:pt-1.5">
                                  <p className="text-gray-700 font-medium leading-relaxed text-sm sm:text-base">{highlight}</p>
                                </div>
                              </motion.li>
                            ))}
                          </ul>
                        </div>

                        {/* Quick Info Cards */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
                          <div className="bg-white border-2 border-gray-100 rounded-lg p-3 sm:p-4 text-center hover:border-accent transition-colors">
                            <FaClock className="w-5 h-5 sm:w-6 sm:h-6 text-accent mx-auto mb-1.5 sm:mb-2" />
                            <p className="text-xs text-gray-500 mb-0.5 sm:mb-1">Duration</p>
                            <p className="font-bold text-dark text-xs sm:text-sm">{tour.duration}</p>
                          </div>
                          <div className="bg-white border-2 border-gray-100 rounded-lg p-3 sm:p-4 text-center hover:border-accent transition-colors">
                            <FaMapMarkerAlt className="w-5 h-5 sm:w-6 sm:h-6 text-accent mx-auto mb-1.5 sm:mb-2" />
                            <p className="text-xs text-gray-500 mb-0.5 sm:mb-1">Location</p>
                            <p className="font-bold text-dark text-xs sm:text-sm truncate">{tour.location}</p>
                          </div>
                          <div className="bg-white border-2 border-gray-100 rounded-lg p-3 sm:p-4 text-center hover:border-accent transition-colors">
                            <FaStar className="w-5 h-5 sm:w-6 sm:h-6 text-accent mx-auto mb-1.5 sm:mb-2" />
                            <p className="text-xs text-gray-500 mb-0.5 sm:mb-1">Rating</p>
                            <p className="font-bold text-dark text-xs sm:text-sm">{tour.rating} / 5.0</p>
                          </div>
                          <div className="bg-white border-2 border-gray-100 rounded-lg p-3 sm:p-4 text-center hover:border-accent transition-colors">
                            <FaUsers className="w-5 h-5 sm:w-6 sm:h-6 text-accent mx-auto mb-1.5 sm:mb-2" />
                            <p className="text-xs text-gray-500 mb-0.5 sm:mb-1">Reviews</p>
                            <p className="font-bold text-dark text-xs sm:text-sm">{tour.reviews}+</p>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {activeTab === "itinerary" && (
                      <motion.div
                        key="itinerary"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
                            <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                          </div>
                          <h2 className="text-xl sm:text-2xl font-bold text-dark">Day by Day Itinerary</h2>
                        </div>
                        <div className="space-y-2 sm:space-y-3">
                          {tour.itinerary.map((day, index) => {
                            const isExpanded = expandedDay === index;
                            return (
                              <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white rounded-xl border-2 border-gray-200 overflow-hidden hover:border-accent transition-all"
                              >
                                {/* Header - Always Visible */}
                                <div
                                  onClick={() => setExpandedDay(isExpanded ? null : index)}
                                  className="flex items-center gap-2 sm:gap-3 md:gap-4 p-3 sm:p-4 cursor-pointer hover:bg-gray-50 transition-colors"
                                >
                                  <div className="flex-shrink-0">
                                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg sm:rounded-xl bg-gradient-to-br from-primary to-accent text-white flex flex-col items-center justify-center font-bold shadow-md">
                                      <span className="text-[10px] sm:text-xs opacity-90">Day</span>
                                      <span className="text-lg sm:text-xl">{day.day}</span>
                                    </div>
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <h4 className="text-base sm:text-lg font-bold text-dark flex items-center gap-2">
                                      {day.title}
                                    </h4>
                                    <p className="text-xs sm:text-sm text-gray-500 mt-0.5 sm:mt-1">
                                      Click to {isExpanded ? 'collapse' : 'expand'}
                                    </p>
                                  </div>
                                  <div className="flex-shrink-0">
                                    <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gray-100 flex items-center justify-center transition-transform ${isExpanded ? 'rotate-180' : ''}`}>
                                      <FaChevronDown className="text-accent text-sm sm:text-base" />
                                    </div>
                                  </div>
                                </div>

                                {/* Expandable Content */}
                                <AnimatePresence>
                                  {isExpanded && (
                                    <motion.div
                                      initial={{ height: 0, opacity: 0 }}
                                      animate={{ height: "auto", opacity: 1 }}
                                      exit={{ height: 0, opacity: 0 }}
                                      transition={{ duration: 0.3 }}
                                      className="border-t border-gray-200 bg-gradient-to-br from-accent/5 to-primary/5"
                                    >
                                      <div className="p-3 sm:p-4">
                                        <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                                          {day.description}
                                        </p>

                                        {/* Optional Image - You can add images to tour data */}
                                        {day.image && (
                                          <div className="rounded-lg overflow-hidden mt-4">
                                            <img
                                              src={day.image}
                                              alt={day.title}
                                              className="w-full h-48 object-cover"
                                            />
                                          </div>
                                        )}
                                      </div>
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </motion.div>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}

                    {activeTab === "included" && (
                      <motion.div
                        key="included"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
                          {/* What's Included */}
                          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 sm:p-5 border-2 border-green-200">
                            <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg">
                                <FaCheck className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                              </div>
                              <h3 className="text-lg sm:text-xl font-bold text-dark">What's Included</h3>
                            </div>
                            <ul className="space-y-2 sm:space-y-2.5">
                              {tour.included.map((item, index) => (
                                <motion.li
                                  key={index}
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: index * 0.05 }}
                                  className="flex items-start gap-2 sm:gap-3 text-gray-700 bg-white rounded-lg p-2 sm:p-2.5 shadow-sm"
                                >
                                  <FaCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-green-600 flex-shrink-0 mt-0.5 sm:mt-1" />
                                  <span className="font-medium text-sm sm:text-base">{item}</span>
                                </motion.li>
                              ))}
                            </ul>
                          </div>

                          {/* What's Not Included */}
                          <div className="bg-gradient-to-br from-red-50 to-rose-50 rounded-xl p-4 sm:p-5 border-2 border-red-200">
                            <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-br from-red-500 to-rose-600 flex items-center justify-center shadow-lg">
                                <FaTimes className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                              </div>
                              <h3 className="text-lg sm:text-xl font-bold text-dark">Not Included</h3>
                            </div>
                            <ul className="space-y-2 sm:space-y-2.5">
                              {tour.excluded.map((item, index) => (
                                <motion.li
                                  key={index}
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: index * 0.05 }}
                                  className="flex items-start gap-2 sm:gap-3 text-gray-700 bg-white rounded-lg p-2 sm:p-2.5 shadow-sm"
                                >
                                  <FaTimes className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-red-600 flex-shrink-0 mt-0.5 sm:mt-1" />
                                  <span className="font-medium text-sm sm:text-base">{item}</span>
                                </motion.li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {activeTab === "reviews" && (
                      <motion.div
                        key="reviews"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                      >
                        {/* Rating Overview */}
                        <div className="bg-gradient-to-br from-accent/10 to-primary/10 rounded-xl p-6 mb-6">
                          <div className="text-center">
                            <div className="inline-flex items-center gap-4 mb-4">
                              <div className="text-center">
                                <span className="text-6xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                                  {tour.rating}
                                </span>
                                <p className="text-sm text-gray-600 font-medium mt-1">out of 5</p>
                              </div>
                              <div className="text-left">
                                <div className="flex gap-1 mb-2">
                                  {[...Array(5)].map((_, i) => (
                                    <FaStar key={i} className="w-6 h-6 text-accent fill-current" />
                                  ))}
                                </div>
                                <p className="text-gray-700 font-semibold">{tour.reviews} verified reviews</p>
                                <p className="text-gray-500 text-sm">Based on traveler feedback</p>
                              </div>
                            </div>
                          </div>

                          {/* Rating Breakdown */}
                          <div className="mt-6 space-y-3 max-w-md mx-auto">
                            {[
                              { stars: 5, percent: 85, count: Math.floor(tour.reviews * 0.85) },
                              { stars: 4, percent: 10, count: Math.floor(tour.reviews * 0.10) },
                              { stars: 3, percent: 3, count: Math.floor(tour.reviews * 0.03) },
                              { stars: 2, percent: 1, count: Math.floor(tour.reviews * 0.01) },
                              { stars: 1, percent: 1, count: Math.floor(tour.reviews * 0.01) }
                            ].map((rating) => (
                              <div key={rating.stars} className="flex items-center gap-3">
                                <div className="flex items-center gap-1 w-16">
                                  <span className="text-sm font-medium text-gray-700">{rating.stars}</span>
                                  <FaStar className="w-3 h-3 text-accent fill-current" />
                                </div>
                                <div className="flex-1 bg-gray-200 rounded-full h-2.5 overflow-hidden">
                                  <div
                                    className="bg-gradient-to-r from-primary to-accent h-full rounded-full transition-all"
                                    style={{ width: `${rating.percent}%` }}
                                  ></div>
                                </div>
                                <span className="text-sm text-gray-600 w-12 text-right">{rating.count}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Coming Soon Message */}
                        <div className="bg-white border-2 border-dashed border-gray-300 rounded-xl p-8 text-center">
                          <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                            <FaStar className="w-8 h-8 text-accent" />
                          </div>
                          <h3 className="text-xl font-bold text-dark mb-2">Detailed Reviews Coming Soon!</h3>
                          <p className="text-gray-600 max-w-md mx-auto">
                            We're working on bringing you authentic traveler experiences and detailed reviews. Stay tuned!
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Right Column - Query Form (Sticky) */}
            <div className="lg:col-span-1">
              <InquiryForm
                tourName={tour.name}
                tourId={tour.id}
                onSubmit={handleInquirySubmit}
                title="Send Inquiry"
                showPrice={true}
                price={tour.price}
                originalPrice={tour.originalPrice}
                discount={tour.discount}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Activities Section */}
      {activities.length > 0 && (
        <section className="py-8 sm:py-12 md:py-16 bg-gradient-to-br from-gray-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-8 sm:mb-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full mb-4"
              >
                <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
                </svg>
                <span className="text-accent font-semibold text-sm">Enhance Your Experience</span>
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-3xl sm:text-4xl md:text-5xl font-bold text-dark mb-3"
              >
                Popular Activities
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto"
              >
                Make your trip unforgettable with these hand-picked experiences
              </motion.p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
              {activities.map((activity, index) => (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <ActivityCard activity={activity} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Tours */}
      {relatedTours.length > 0 && (
        <section className="py-8 sm:py-12 md:py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-dark mb-6 sm:mb-8">You May Also Like</h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
              {relatedTours.map((relatedTour) => (
                <motion.div
                  key={relatedTour.id}
                  whileHover={{ y: -10 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all"
                >
                  <Link to={`/tour/${relatedTour.id}`}>
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={relatedTour.image}
                        alt={relatedTour.name}
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute top-4 right-4 bg-accent text-white px-3 py-1 rounded-full text-sm font-bold">
                        ₹{relatedTour.price}
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                        <FaMapMarkerAlt className="text-accent" />
                        <span>{relatedTour.location}</span>
                      </div>
                      <h3 className="text-xl font-bold text-dark mb-2 hover:text-primary transition-colors">
                        {relatedTour.name}
                      </h3>
                      <div className="flex items-center gap-1">
                        <FaStar className="text-accent fill-current" />
                        <span className="font-semibold">{relatedTour.rating}</span>
                        <span className="text-gray-500 text-sm">({relatedTour.reviews})</span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
