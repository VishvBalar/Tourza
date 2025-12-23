import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaCalendar, FaUser, FaClock, FaArrowLeft, FaFacebook, FaTwitter, FaLinkedin, FaWhatsapp, FaArrowRight } from "react-icons/fa";
import { useEffect } from "react";

// Same blog posts data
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
    featured: true,
    content: `
      <p>Southeast Asia is a treasure trove of incredible destinations, but some of the most spectacular places remain relatively unknown to the average traveler. In this comprehensive guide, we'll take you through ten hidden gems that offer authentic experiences away from the tourist crowds.</p>

      <h2>1. Koh Rong Sanloem, Cambodia</h2>
      <p>While everyone flocks to Thailand's islands, this Cambodian paradise remains blissfully quiet. Crystal-clear waters, bioluminescent plankton at night, and pristine beaches make this island a must-visit destination.</p>

      <h2>2. Ninh Binh, Vietnam</h2>
      <p>Often called "Halong Bay on land," Ninh Binh features stunning limestone karsts, ancient temples, and peaceful rice paddies. Take a boat ride through Tam Coc to experience the natural beauty of this UNESCO World Heritage site.</p>

      <h2>3. Pai, Thailand</h2>
      <p>Nestled in the mountains of northern Thailand, Pai is a bohemian paradise perfect for those seeking a laid-back atmosphere. Hot springs, waterfalls, and stunning viewpoints await the adventurous traveler.</p>

      <h2>4. Siquijor, Philippines</h2>
      <p>This mystical island is known for its folklore and traditional healers. Beyond the legends, you'll find pristine beaches, enchanting waterfalls, and some of the best diving spots in the Philippines.</p>

      <h2>5. Kampot, Cambodia</h2>
      <p>A charming riverside town famous for its pepper plantations and colonial architecture. Explore the nearby Bokor National Park or simply relax by the river with a book and fresh seafood.</p>

      <h2>Final Thoughts</h2>
      <p>These hidden gems offer authentic experiences that mass tourism hasn't yet discovered. Visit them now before they become the next big thing, and remember to travel responsibly to help preserve their natural beauty and local culture.</p>
    `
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
    featured: true,
    content: `
      <p>Europe is often perceived as an expensive destination, but with the right strategies, you can explore this magnificent continent without depleting your savings. Here's your ultimate guide to budget travel in Europe.</p>

      <h2>Transportation Hacks</h2>
      <p>One of the biggest expenses when traveling in Europe is transportation. Instead of expensive flights, consider budget airlines like Ryanair and EasyJet for short distances. For longer journeys, overnight trains save you both transportation and accommodation costs.</p>

      <h2>Accommodation Strategies</h2>
      <p>Hostels aren't just for young backpackers anymore. Modern hostels offer private rooms, excellent facilities, and social atmospheres. Alternatively, platforms like Couchsurfing allow you to stay with locals for free while gaining authentic cultural experiences.</p>

      <h2>Eating on a Budget</h2>
      <p>Skip the tourist traps near major attractions. Instead, venture into local neighborhoods where residents eat. Visit local markets for fresh produce and create picnic meals. Many cities offer free walking food tours that include tastings.</p>

      <h2>Free Activities</h2>
      <p>Most European cities offer free walking tours, museums with free entry days, and beautiful parks and architecture to explore at no cost. Research free events and festivals during your visit dates.</p>

      <h2>Money-Saving Tips</h2>
      <p>Get a European SIM card instead of paying roaming charges. Buy city passes for attractions you plan to visit. Travel during shoulder season (April-May or September-October) for lower prices and fewer crowds.</p>
    `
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
    featured: false,
    content: `
      <p>The Maldives is a year-round destination, but choosing the right time to visit can make a significant difference in your experience and budget. Let's break down the best times to visit this tropical paradise.</p>

      <h2>Dry Season (November to April)</h2>
      <p>This is peak season in the Maldives, offering perfect weather with minimal rainfall and calm seas. However, expect higher prices and more crowds. Book well in advance if you're planning to visit during Christmas or New Year.</p>

      <h2>Wet Season (May to October)</h2>
      <p>Don't let the name discourage you. The wet season offers incredible value with resort discounts of up to 40%. Rain typically comes in short bursts, and you'll still enjoy plenty of sunshine. June to August offers the best balance of weather and value.</p>

      <h2>Surfing Season</h2>
      <p>If you're a surfer, visit between March and October when consistent swells arrive. The best surf breaks are found in the Male and South Male Atolls.</p>

      <h2>Diving Season</h2>
      <p>Diving is excellent year-round, but visibility is best during the dry season. From May to November, you'll have better chances of seeing manta rays and whale sharks on the western side of the atolls.</p>

      <h2>Our Recommendation</h2>
      <p>For the best combination of weather and value, visit in late April or early May, or in September to October. You'll enjoy good weather, fewer crowds, and better prices than peak season.</p>
    `
  }
];

export default function BlogDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = blogPosts.find(p => p.id === parseInt(id));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!post) {
    return (
      <div className="min-h-screen pt-32 pb-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-dark mb-4">Article Not Found</h1>
          <p className="text-gray-600 mb-8">Sorry, we couldn't find the article you're looking for.</p>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-accent text-white font-semibold rounded-full hover:scale-105 transition-all"
          >
            <FaArrowLeft />
            Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  const relatedPosts = blogPosts
    .filter(p => p.id !== post.id && p.category === post.category)
    .slice(0, 3);

  const shareUrl = window.location.href;

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-32 pb-20">
      {/* Back Button */}
      <div className="max-w-4xl mx-auto px-6 mb-8">
        <button
          onClick={() => navigate('/blog')}
          className="inline-flex items-center gap-2 text-gray-600 hover:text-accent transition-colors font-medium"
        >
          <FaArrowLeft />
          Back to Blog
        </button>
      </div>

      {/* Hero Image */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-5xl mx-auto px-6 mb-12"
      >
        <div className="relative h-96 rounded-3xl overflow-hidden shadow-2xl">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        </div>
      </motion.div>

      {/* Article Content */}
      <article className="max-w-4xl mx-auto px-6">
        {/* Category Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <span className="inline-block px-4 py-2 bg-accent/10 text-accent font-semibold rounded-full text-sm">
            {post.category}
          </span>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-4xl md:text-5xl font-bold text-dark mb-6 leading-tight"
        >
          {post.title}
        </motion.h1>

        {/* Meta Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap items-center gap-4 text-gray-600 mb-8 pb-8 border-b border-gray-200"
        >
          <div className="flex items-center gap-2">
            <FaUser className="w-4 h-4 text-accent" />
            <span className="font-medium">{post.author}</span>
          </div>
          <span>•</span>
          <div className="flex items-center gap-2">
            <FaCalendar className="w-4 h-4 text-accent" />
            <span>{post.date}</span>
          </div>
          <span>•</span>
          <div className="flex items-center gap-2">
            <FaClock className="w-4 h-4 text-accent" />
            <span>{post.readTime}</span>
          </div>
        </motion.div>

        {/* Article Body */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="prose prose-lg max-w-none mb-12"
          dangerouslySetInnerHTML={{ __html: post.content }}
          style={{
            fontSize: '1.125rem',
            lineHeight: '1.875rem',
            color: '#374151'
          }}
        />

        {/* Share Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="py-8 border-y border-gray-200 mb-12"
        >
          <h3 className="text-xl font-bold text-dark mb-4">Share this article</h3>
          <div className="flex gap-4">
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-all hover:scale-110"
            >
              <FaFacebook className="w-5 h-5" />
            </a>
            <a
              href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(post.title)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-12 h-12 rounded-full bg-sky-500 text-white hover:bg-sky-600 transition-all hover:scale-110"
            >
              <FaTwitter className="w-5 h-5" />
            </a>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-700 text-white hover:bg-blue-800 transition-all hover:scale-110"
            >
              <FaLinkedin className="w-5 h-5" />
            </a>
            <a
              href={`https://api.whatsapp.com/send?text=${encodeURIComponent(post.title + ' ' + shareUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-12 h-12 rounded-full bg-green-500 text-white hover:bg-green-600 transition-all hover:scale-110"
            >
              <FaWhatsapp className="w-5 h-5" />
            </a>
          </div>
        </motion.div>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mb-12"
          >
            <h3 className="text-2xl font-bold text-dark mb-8">Related Articles</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedPosts.map((relatedPost) => (
                <Link
                  key={relatedPost.id}
                  to={`/blog/${relatedPost.id}`}
                  className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={relatedPost.image}
                      alt={relatedPost.title}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4">
                    <h4 className="font-bold text-dark mb-2 line-clamp-2 group-hover:text-accent transition-colors">
                      {relatedPost.title}
                    </h4>
                    <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                      {relatedPost.excerpt}
                    </p>
                    <div className="flex items-center gap-2 text-accent font-semibold text-sm">
                      <span>Read More</span>
                      <FaArrowRight className="w-3 h-3" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </article>

      {/* CTA Section */}
      <section className="max-w-4xl mx-auto px-6 mt-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-primary to-accent rounded-3xl p-12 text-center shadow-2xl"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Start Your Adventure?
          </h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Let us help you plan your perfect trip. Contact us today for a personalized travel experience.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary font-bold rounded-full hover:bg-gray-100 transition-all shadow-xl hover:scale-105"
          >
            Get Started
            <FaArrowRight />
          </Link>
        </motion.div>
      </section>
    </main>
  );
}
