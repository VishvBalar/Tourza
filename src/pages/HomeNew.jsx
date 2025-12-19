import Hero from "../components/Hero";
import SearchBar from "../components/SearchBar";
import DestinationCard from "../components/DestinationCard";
import Testimonials from "../components/Testimonials";
import BlogCard from "../components/BlogCard";

export default function HomeNew() {
  const destinations = [
    {
      id: 1,
      name: "Untenland",
      description: "Explore pristine beaches and crystal clear waters in this tropical paradise.",
      image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80",
      price: "1,250",
      duration: "5 days",
    },
    {
      id: 2,
      name: "Gantasseu",
      description: "Experience luxury overwater bungalows and stunning sunset views.",
      image: "https://images.unsplash.com/photo-1540202404-a2f2a7d7a11f?w=800&q=80",
      price: "1,250",
      duration: "7 days",
    },
    {
      id: 3,
      name: "New Teach",
      description: "Discover hidden coves and pristine island beaches perfect for relaxation.",
      image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80",
      price: "1,250",
      duration: "4 days",
    },
    {
      id: 4,
      name: "Uniorni Beach",
      description: "Witness breathtaking sunsets on miles of untouched golden sand.",
      image: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=800&q=80",
      price: "1,360",
      duration: "6 days",
    },
  ];

  const blogPosts = [
    {
      id: 1,
      title: "The 10 way to-tisce altamenity Garine Timish",
      excerpt: "Lorem ipsum dolor sit amet, consectetur lolor sit amet, consectetur adipiscing euitam vitae malesuada delor malellatus urconesit eusmod temper inclididunt et element elorre...",
      image: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800&q=80",
      link: "#",
    },
    {
      id: 2,
      title: "Tips for gammand Sélavamous ofiand's visit",
      excerpt: "Lorem ipsum dolor sit amet, consectetur lolor sit amet, consectetur adipiscing sit amet, utuctuat vitae vitae utuctuat retiam maalsuada eione...",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
      link: "#",
    },
  ];

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <Hero />

      {/* Search Bar */}
      <SearchBar />

      {/* Popular Destinations */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-dark mb-12">
            Popular Destinations
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {destinations.map((dest) => (
              <DestinationCard key={dest.id} {...dest} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials and Blog Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Testimonials Column */}
            <div>
              <h2 className="text-3xl font-bold text-dark mb-8">Testimonials</h2>
              <article className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-md">
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src="https://randomuser.me/api/portraits/women/65.jpg"
                    alt="Jowinn Beran"
                    className="w-16 h-16 rounded-full object-cover border-4 border-secondary/20"
                  />
                  <div>
                    <h3 className="font-bold text-dark">Jowinn Beran</h3>
                    <div className="flex gap-1 mt-1">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-4 h-4 fill-accent" viewBox="0 0 20 20">
                          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  "My testimonia dolor sit amet, consectetur etacom seruming vith fasve
                  auraitiatione. We non us ullametse fidegnie and Lorem yateo."
                </p>
              </article>
            </div>

            {/* Blog Posts Column */}
            <div>
              <h2 className="text-3xl font-bold text-dark mb-8">Blog Posts</h2>
              <div className="space-y-6">
                {blogPosts.map((post) => (
                  <BlogCard key={post.id} {...post} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
