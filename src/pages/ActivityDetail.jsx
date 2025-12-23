import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaStar, FaClock, FaHeart, FaShare, FaCheck, FaChevronRight } from "react-icons/fa";
import { getActivityById } from "../data/activitiesData";
import { toursData } from "../data/toursData";
import toast from "react-hot-toast";
import InquiryForm from "../components/InquiryForm";

export default function ActivityDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const activity = getActivityById(parseInt(id));

  const [selectedImage, setSelectedImage] = useState(0);

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }, [id]);

  // Redirect if activity not found
  useEffect(() => {
    if (!activity) {
      toast.error("Activity not found");
      navigate("/");
    }
  }, [activity, navigate]);

  if (!activity) {
    return null;
  }

  // Find the parent tour
  const parentTour = toursData.find(t => t.id === activity.tourId);

  // Handle inquiry form submission
  const handleInquirySubmit = async (data) => {
    console.log("Activity Inquiry Data:", data);
    toast.success("Query sent successfully! We'll contact you soon.");
  };

  // Generate gallery images (using the main image multiple times for demo)
  const galleryImages = [
    activity.image,
    activity.image,
    activity.image,
    activity.image,
    activity.image
  ];

  return (
    <main className="min-h-screen bg-gray-50 pt-16 sm:pt-20 md:pt-24">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <nav className="flex items-center gap-2 text-xs sm:text-sm text-gray-600 overflow-x-auto scrollbar-hide">
            <Link to="/" className="hover:text-primary transition whitespace-nowrap">Home</Link>
            <FaChevronRight className="w-3 h-3 flex-shrink-0" />
            {parentTour && (
              <>
                <Link to={`/destination/${parentTour.id}`} className="hover:text-primary transition whitespace-nowrap">
                  {parentTour.name}
                </Link>
                <FaChevronRight className="w-3 h-3 flex-shrink-0" />
              </>
            )}
            <span className="text-dark font-medium truncate">{activity.name}</span>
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
                  {activity.category}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-dark mb-3 sm:mb-4 leading-tight">
                {activity.name}
              </h1>
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-sm sm:text-base text-gray-600">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <FaClock className="text-accent text-sm sm:text-base" />
                  <span>{activity.duration}</span>
                </div>
                <div className="flex items-center gap-1">
                  <FaStar className="text-accent fill-current text-sm sm:text-base" />
                  <span className="font-semibold">{activity.rating}</span>
                  <span className="text-gray-500 text-xs sm:text-sm">({activity.reviews} reviews)</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 sm:gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="p-2.5 sm:p-3 border-2 border-gray-300 rounded-xl hover:border-accent hover:text-accent transition-colors"
                onClick={() => toast.success("Share functionality coming soon!")}
              >
                <FaShare className="w-4 h-4 sm:w-5 sm:h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="p-2.5 sm:p-3 border-2 border-gray-300 rounded-xl hover:border-accent hover:text-accent transition-colors"
                onClick={() => toast.success("Added to favorites!")}
              >
                <FaHeart className="w-4 h-4 sm:w-5 sm:h-5" />
              </motion.button>
            </div>
          </div>

          {/* Image Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-2 sm:gap-3 h-auto md:h-[600px]">
            {/* Main Large Image */}
            <motion.div
              key={selectedImage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="col-span-1 md:col-span-7 h-[280px] sm:h-[350px] md:h-full rounded-xl sm:rounded-2xl overflow-hidden group relative"
            >
              <img
                src={galleryImages[selectedImage]}
                alt={`${activity.name} ${selectedImage + 1}`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </motion.div>

            {/* Right Side - 4 Images */}
            <div className="col-span-1 md:col-span-5 grid grid-cols-2 gap-2 sm:gap-3 h-auto md:h-full">
              {galleryImages.map((img, index) => {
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
                      alt={`${activity.name} ${index + 1}`}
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
            {/* Left Column - Activity Details */}
            <div className="lg:col-span-2 flex flex-col gap-4 sm:gap-6">
              {/* Quick Info Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Open Today Card */}
                <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-lg">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                      <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-green-600">Open Today</h3>
                      <p className="text-sm text-gray-600">From 05:00 PM to 11:00 PM</p>
                    </div>
                  </div>
                </div>

                {/* Mobile Ticket Card */}
                <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-lg">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center">
                      <svg className="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-dark">Mobile Ticket</h3>
                      <p className="text-sm text-gray-600">Get tickets delivered to your inbox</p>
                    </div>
                  </div>
                </div>

                {/* Self-Paced Card */}
                <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-lg">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                      <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-dark">Explore at Your Own Pace</h3>
                    </div>
                  </div>
                </div>
              </div>

              {/* Main Details Card */}
              <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg overflow-hidden w-full flex flex-col p-4 sm:p-6">
                {/* Description */}
                <div className="mb-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <h2 className="text-2xl font-bold text-dark">About This Activity</h2>
                  </div>
                  <p className="text-gray-600 leading-relaxed text-base md:text-lg">{activity.description}</p>
                </div>

                {/* Operating Hours Section */}
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h2 className="text-2xl font-bold text-dark mb-6">Operating Hours</h2>

                  {/* Open Today Status */}
                  <div className="bg-green-50 border-2 border-green-200 rounded-xl p-4 mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                        <FaCheck className="text-white w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-green-600 font-bold text-lg">Open Today</span>
                        <span className="text-gray-600 ml-2">• Monday, 22 Dec 2025</span>
                      </div>
                    </div>
                  </div>

                  {/* Day Pills */}
                  <div className="flex flex-wrap gap-3 mb-4">
                    {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map((day) => (
                      <div
                        key={day}
                        className="px-6 py-3 bg-pink-100 text-dark font-bold rounded-xl text-sm hover:bg-pink-200 transition-colors"
                      >
                        {day}
                      </div>
                    ))}
                  </div>

                  {/* Timings */}
                  <div className="mt-4">
                    <p className="text-gray-700 text-base">
                      <span className="font-semibold">Timings:</span>{' '}
                      <span className="font-bold text-dark">05:00 PM to 11:00 PM</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Booking Form */}
            <div className="lg:col-span-1">
              <div className="lg:sticky lg:top-24">
                <InquiryForm
                  tourName={activity.name}
                  tourId={activity.id}
                  onSubmit={handleInquirySubmit}
                  title="Book This Activity"
                  showPrice={true}
                  price={activity.price}
                  originalPrice={activity.originalPrice}
                  discount={activity.discount}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Back to Tour Link */}
      {parentTour && (
        <section className="py-6 bg-white border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <Link
              to={`/destination/${parentTour.id}`}
              className="inline-flex items-center gap-2 text-accent hover:text-primary transition-colors font-semibold"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to {parentTour.name}
            </Link>
          </div>
        </section>
      )}
    </main>
  );
}
