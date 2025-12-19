import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes } from "react-icons/fa";
import { fadeIn, staggerContainer } from "../utils/scrollAnimations";

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [filter, setFilter] = useState("All");

  const categories = ["All", "Beaches", "Mountains", "Cities", "Culture", "Adventure"];

  const images = [
    { id: 1, src: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80", category: "Beaches", title: "Maldives Paradise" },
    { id: 2, src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80", category: "Mountains", title: "Swiss Alps" },
    { id: 3, src: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80", category: "Cities", title: "Tokyo Nights" },
    { id: 4, src: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80", category: "Culture", title: "Bali Temples" },
    { id: 5, src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80", category: "Adventure", title: "Mountain Trek" },
    { id: 6, src: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800&q=80", category: "Beaches", title: "Santorini Sunset" },
    { id: 7, src: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80", category: "Cities", title: "Dubai Skyline" },
    { id: 8, src: "https://images.unsplash.com/photo-1504829857797-ddff29c27927?w=800&q=80", category: "Adventure", title: "Iceland Aurora" },
    { id: 9, src: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=800&q=80", category: "Mountains", title: "Patagonia" },
    { id: 10, src: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80", category: "Beaches", title: "Tropical Island" },
    { id: 11, src: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80", category: "Culture", title: "Ancient City" },
    { id: 12, src: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800&q=80", category: "Mountains", title: "Alpine Village" },
  ];

  const filteredImages = filter === "All"
    ? images
    : images.filter(img => img.category === filter);

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-32 pb-20">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto px-6 mb-12"
      >
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-dark mb-6">
            Travel <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Gallery</span>
          </h1>
          <p className="text-xl text-gray-600">
            Explore breathtaking moments from our travelers' journeys around the world
          </p>
        </div>
      </motion.section>

      {/* Filter Buttons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="max-w-7xl mx-auto px-6 mb-12"
      >
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-2.5 rounded-full font-medium transition-all duration-300 ${
                filter === category
                  ? "bg-gradient-to-r from-primary to-accent text-white shadow-lg scale-105"
                  : "bg-white text-gray-700 hover:bg-gray-100 border-2 border-gray-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Gallery Grid */}
      <motion.section
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto px-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence>
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                variants={fadeIn}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ y: -10 }}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer"
                onClick={() => setSelectedImage(image)}
              >
                <div className="relative h-64 overflow-hidden">
                  <motion.img
                    src={image.src}
                    alt={image.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-white font-bold text-lg">{image.title}</h3>
                    <p className="text-white/80 text-sm">{image.category}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </motion.section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
              className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            >
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 p-3 bg-white/10 backdrop-blur-sm text-white rounded-full hover:bg-white/20 transition-colors z-10"
              >
                <FaTimes className="w-6 h-6" />
              </motion.button>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                onClick={(e) => e.stopPropagation()}
                className="max-w-6xl w-full"
              >
                <img
                  src={selectedImage.src}
                  alt={selectedImage.title}
                  className="w-full h-auto rounded-2xl shadow-2xl"
                />
                <div className="text-center mt-6">
                  <h3 className="text-white text-2xl font-bold mb-2">{selectedImage.title}</h3>
                  <p className="text-white/80">{selectedImage.category}</p>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </main>
  );
};

export default Gallery;
