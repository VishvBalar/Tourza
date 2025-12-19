import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaMapMarkerAlt, FaClock, FaStar, FaArrowRight } from "react-icons/fa";

const TourCard = ({ tour, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
    >
      <Link to={`/tour/${tour.id}`}>
        {/* Image Container */}
        <div className="relative h-64 overflow-hidden">
          <motion.img
            src={tour.image}
            alt={tour.name}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.6 }}
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

          {/* Popular Badge */}
          {tour.popular && (
            <div className="absolute top-4 right-4 bg-accent text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg z-10">
              Popular
            </div>
          )}

          {/* Category Badge */}
          <div className="absolute bottom-4 left-4 bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-medium border border-white/30">
            {tour.category}
          </div>

          {/* Price Tag */}
          <div className="absolute top-4 left-4 bg-primary text-white px-4 py-2 rounded-lg shadow-lg">
            <p className="text-xs">From</p>
            <p className="text-lg font-bold">${tour.price}</p>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="text-2xl font-bold text-dark mb-2 group-hover:text-primary transition-colors">
            {tour.name}
          </h3>

          {/* Location & Duration */}
          <div className="flex items-center gap-4 text-gray-600 text-sm mb-3">
            <div className="flex items-center gap-1">
              <FaMapMarkerAlt className="text-accent" />
              <span>{tour.location}</span>
            </div>
            <div className="flex items-center gap-1">
              <FaClock className="text-accent" />
              <span>{tour.duration}</span>
            </div>
          </div>

          {/* Rating */}
          {tour.rating && (
            <div className="flex items-center gap-2 mb-3">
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
              </div>
              <span className="text-sm text-gray-600">
                {tour.rating} ({tour.reviews} reviews)
              </span>
            </div>
          )}

          {/* Description */}
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">
            {tour.description}
          </p>

          {/* Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <div className="text-sm text-gray-500">
              {tour.tours} tours available
            </div>
            <motion.div
              className="flex items-center gap-2 text-accent font-semibold"
              whileHover={{ gap: "0.75rem" }}
            >
              <span>View Details</span>
              <FaArrowRight className="w-4 h-4" />
            </motion.div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default TourCard;
