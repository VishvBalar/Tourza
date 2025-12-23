import { motion } from "framer-motion";
import { FaCalendar, FaUser, FaClock, FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";

const blogPosts = [
  {
    id: 1,
    title: "10 Hidden Gems in Southeast Asia You Must Visit",
    excerpt: "Discover breathtaking destinations off the beaten path that most travelers miss. From secret beaches to ancient temples, these hidden gems offer authentic experiences.",
    image: "https://images.unsplash.com/photo-1528181304800-259b08848526?w=800&q=80",
    category: "Destinations",
    author: "Sarah Johnson",
    date: "Dec 15, 2024",
    readTime: "8 min read",
    featured: true
  },
  {
    id: 2,
    title: "The Ultimate Guide to Budget Travel in Europe",
    excerpt: "Traveling through Europe doesn't have to break the bank. Learn insider tips and tricks to explore Europe's most beautiful cities on a budget.",
    image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800&q=80",
    category: "Travel Tips",
    author: "David Chen",
    date: "Dec 12, 2024",
    readTime: "10 min read",
    featured: true
  },
  {
    id: 3,
    title: "Best Time to Visit Maldives: A Complete Guide",
    excerpt: "Planning your dream Maldives vacation? Discover the best months to visit, weather patterns, and how to get the most value for your money.",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80",
    category: "Planning",
    author: "Maria Garcia",
    date: "Dec 10, 2024",
    readTime: "6 min read",
    featured: false
  },
  {
    id: 4,
    title: "Solo Travel Safety: Essential Tips for Adventurers",
    excerpt: "Traveling alone can be incredibly rewarding. Here are essential safety tips and advice to make your solo adventure unforgettable and secure.",
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80",
    category: "Travel Tips",
    author: "Alex Thompson",
    date: "Dec 8, 2024",
    readTime: "7 min read",
    featured: false
  },
  {
    id: 5,
    title: "Cultural Etiquette: Do's and Don'ts in Japan",
    excerpt: "Respect local customs and make the most of your Japanese adventure. Learn the essential cultural etiquette to navigate Japan like a pro.",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80",
    category: "Culture",
    author: "Yuki Tanaka",
    date: "Dec 5, 2024",
    readTime: "9 min read",
    featured: false
  },
  {
    id: 6,
    title: "Sustainable Travel: How to Reduce Your Carbon Footprint",
    excerpt: "Make a positive impact while exploring the world. Discover practical ways to travel sustainably and protect the destinations you love.",
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&q=80",
    category: "Sustainable Travel",
    author: "Emma Williams",
    date: "Dec 3, 2024",
    readTime: "8 min read",
    featured: false
  },
  {
    id: 7,
    title: "Adventure Travel: Top 5 Thrilling Experiences Worldwide",
    excerpt: "For adrenaline junkies and adventure seekers! Explore the most thrilling experiences from bungee jumping to white-water rafting around the globe.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    category: "Adventure",
    author: "Jake Morrison",
    date: "Nov 30, 2024",
    readTime: "7 min read",
    featured: false
  },
  {
    id: 8,
    title: "Food Tourism: A Culinary Journey Through Italy",
    excerpt: "Taste your way through Italy's regions. From pasta in Rome to pizza in Naples, discover the authentic flavors of Italian cuisine.",
    image: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=800&q=80",
    category: "Food & Culture",
    author: "Marco Rossi",
    date: "Nov 28, 2024",
    readTime: "10 min read",
    featured: false
  },
  {
    id: 9,
    title: "Photography Tips for Capturing Stunning Travel Moments",
    excerpt: "Elevate your travel photography with these expert tips. Learn composition, lighting, and storytelling techniques to create memorable images.",
    image: "https://images.unsplash.com/photo-1452421822248-d4c2b47f0c81?w=800&q=80",
    category: "Photography",
    author: "Olivia Parker",
    date: "Nov 25, 2024",
    readTime: "9 min read",
    featured: false
  }
];

export default function Blog() {
  const featuredPosts = blogPosts.filter(post => post.featured);

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-32 pb-20">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-dark mb-4">
            Travel <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Stories & Tips</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover inspiring travel stories, expert tips, and destination guides to fuel your wanderlust and plan your next adventure.
          </p>
        </motion.div>
      </div>

      {/* Featured Posts */}
      <section className="max-w-7xl mx-auto px-6 mb-16">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-dark mb-8"
          >
            Featured Articles
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-8">
            {featuredPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500"
              >
                <Link to={`/blog/${post.id}`}>
                  <div className="relative h-80 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

                    {/* Category Badge */}
                    <div className="absolute top-6 left-6 bg-accent text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                      {post.category}
                    </div>

                    {/* Content Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                      <h3 className="text-2xl md:text-3xl font-bold mb-3 line-clamp-2 group-hover:text-accent transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-white/90 mb-4 line-clamp-2">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center gap-4 text-sm text-white/80">
                        <div className="flex items-center gap-2">
                          <FaUser className="w-4 h-4" />
                          <span>{post.author}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <FaCalendar className="w-4 h-4" />
                          <span>{post.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <FaClock className="w-4 h-4" />
                          <span>{post.readTime}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
      </section>

      {/* All Posts Grid */}
      <section className="max-w-7xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-bold text-dark mb-8"
        >
          Latest Articles
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
              >
                <Link to={`/blog/${post.id}`}>
                  {/* Image */}
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

                    {/* Category Badge */}
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-dark px-3 py-1 rounded-full text-xs font-semibold">
                      {post.category}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-dark mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">
                      {post.excerpt}
                    </p>

                    {/* Meta Info */}
                    <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 mb-4">
                      <div className="flex items-center gap-1">
                        <FaUser className="w-3 h-3" />
                        <span>{post.author}</span>
                      </div>
                      <span>•</span>
                      <div className="flex items-center gap-1">
                        <FaCalendar className="w-3 h-3" />
                        <span>{post.date}</span>
                      </div>
                      <span>•</span>
                      <div className="flex items-center gap-1">
                        <FaClock className="w-3 h-3" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>

                    {/* Read More Link */}
                    <div className="flex items-center gap-2 text-accent font-semibold text-sm group-hover:gap-3 transition-all">
                      <span>Read Full Article</span>
                      <FaArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
      </section>

      {/* Newsletter CTA */}
      <section className="max-w-7xl mx-auto px-6 mt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-primary to-accent rounded-3xl p-12 text-center shadow-2xl"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Never Miss a Story
          </h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter and get the latest travel tips, destination guides, and exclusive offers delivered to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-full border-2 border-white/30 bg-white/10 backdrop-blur-sm text-white placeholder-white/60 focus:outline-none focus:border-white"
            />
            <button className="px-8 py-4 bg-white text-primary font-bold rounded-full hover:bg-gray-100 transition-all shadow-xl hover:scale-105 flex items-center justify-center gap-2">
              Subscribe
              <FaArrowRight />
            </button>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
