import { Link } from "react-router-dom";
import { useState } from "react";

export default function DestinationCard({ id, image, name, description, price, duration }) {
  const [isWishlisted, setIsWishlisted] = useState(false);

  return (
    <article className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group">
      {/* Image Container */}
      <div className="relative overflow-hidden h-56">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />

        {/* Wishlist Heart Icon */}
        <button
          onClick={() => setIsWishlisted(!isWishlisted)}
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-all shadow-md"
          aria-label="Add to wishlist"
        >
          <svg
            className={`w-5 h-5 transition-colors ${
              isWishlisted ? "fill-red-500 stroke-red-500" : "fill-none stroke-gray-600"
            }`}
            strokeWidth="2"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"
            />
          </svg>
        </button>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-bold text-dark">{name}</h3>
        <p className="text-sm text-gray-600 mt-2 line-clamp-2">{description}</p>

        {/* Price and CTA */}
        <div className="mt-4 flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-primary">${price}</span>
            {duration && <span className="text-xs text-gray-500 ml-1">/ {duration}</span>}
          </div>
          <Link
            to={`/tour/${id}`}
            className="px-4 py-2 bg-accent text-white text-sm font-semibold rounded-full hover:brightness-110 transition-all"
          >
            View More
          </Link>
        </div>
      </div>
    </article>
  );
}
