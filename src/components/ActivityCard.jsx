import { motion } from "framer-motion";
import { FaStar, FaClock } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function ActivityCard({ activity }) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
    >
      <Link to={`/activity/${activity.id}`}>
        {/* Image */}
        <div className="relative h-56 overflow-hidden">
          <img
            src={activity.image}
            alt={activity.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

          {/* Category Badge */}
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1.5 bg-white/90 backdrop-blur-sm text-accent rounded-full text-xs font-bold shadow-lg">
              {activity.category}
            </span>
          </div>

          {/* Price Badge with Discount - Compact & Clean */}
          <div className="absolute top-3 right-3 z-10 flex flex-col items-end gap-1">
            {activity.discount && (
              <span className="bg-red-500 text-white px-2 py-0.5 rounded text-[10px] font-bold shadow-md">
                {activity.discount}% OFF
              </span>
            )}
            <div className="bg-white/95 backdrop-blur-sm px-2.5 py-1.5 rounded-lg shadow-md">
              {activity.originalPrice && (
                <div className="text-[10px] text-gray-500 line-through text-right">₹{activity.originalPrice}</div>
              )}
              <div className="flex items-baseline gap-0.5">
                <span className="text-[9px] text-gray-600 font-medium">From</span>
                <span className="text-sm font-bold text-accent">₹{activity.price}</span>
              </div>
            </div>
          </div>

          {/* Duration Badge - Bottom */}
          <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-lg">
            <FaClock className="text-accent text-sm" />
            <span className="text-sm font-semibold text-dark">{activity.duration}</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          {/* Title */}
          <h3 className="text-xl font-bold text-dark mb-2 group-hover:text-primary transition-colors line-clamp-2">
            {activity.name}
          </h3>

          {/* Description */}
          <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">
            {activity.description}
          </p>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-6">
            <div className="flex items-center gap-1">
              <FaStar className="text-accent fill-current w-4 h-4" />
              <span className="font-bold text-dark">{activity.rating}</span>
            </div>
            <span className="text-gray-500 text-sm">({activity.reviews} reviews)</span>
          </div>

          {/* View Details Button */}
          <button className="w-full bg-gradient-to-r from-primary to-accent text-white py-3 rounded-xl font-semibold hover:shadow-lg transform group-hover:scale-[1.02] transition-all duration-300">
            View Details
          </button>
        </div>
      </Link>
    </motion.div>
  );
}
