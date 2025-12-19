import { Link } from "react-router-dom";

export default function BlogCard({ image, title, excerpt, link }) {
  return (
    <article className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group">
      {/* Image */}
      <div className="relative overflow-hidden h-48">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-dark group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-sm text-gray-600 mt-3 leading-relaxed line-clamp-3">
          {excerpt}
        </p>
        <Link
          to={link || "#"}
          className="inline-block mt-4 text-sm text-accent font-semibold hover:underline"
        >
          Read more
        </Link>
      </div>
    </article>
  );
}
