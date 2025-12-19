import { useState } from "react";

export default function ImageGallery({ images = [] }) {
  const [currentImage, setCurrentImage] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const defaultImages = [
    "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200&q=80",
    "https://images.unsplash.com/photo-1540202404-a2f2a7d7a11f?w=1200&q=80",
    "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=1200&q=80",
    "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200&q=80",
  ];

  const displayImages = images.length > 0 ? images : defaultImages;

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % displayImages.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + displayImages.length) % displayImages.length);
  };

  return (
    <>
      {/* Main Gallery Grid */}
      <div className="grid grid-cols-4 gap-2 h-[500px]">
        {/* Large main image */}
        <div
          className="col-span-4 md:col-span-2 row-span-2 relative overflow-hidden rounded-2xl cursor-pointer group"
          onClick={() => setIsLightboxOpen(true)}
        >
          <img
            src={displayImages[0]}
            alt="Main view"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
          <button className="absolute bottom-4 right-4 bg-white text-dark px-4 py-2 rounded-lg font-semibold shadow-lg opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            View All Photos
          </button>
        </div>

        {/* Smaller images */}
        {displayImages.slice(1, 5).map((image, index) => (
          <div
            key={index}
            className="col-span-2 md:col-span-1 relative overflow-hidden rounded-2xl cursor-pointer group hidden md:block"
            onClick={() => {
              setCurrentImage(index + 1);
              setIsLightboxOpen(true);
            }}
          >
            <img
              src={image}
              alt={`Gallery ${index + 1}`}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {isLightboxOpen && (
        <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center">
          <button
            onClick={() => setIsLightboxOpen(false)}
            className="absolute top-4 right-4 text-white hover:text-gray-300 z-10"
            aria-label="Close gallery"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Navigation Arrows */}
          <button
            onClick={prevImage}
            className="absolute left-4 text-white hover:text-gray-300 bg-black/50 rounded-full p-3"
            aria-label="Previous image"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={nextImage}
            className="absolute right-4 text-white hover:text-gray-300 bg-black/50 rounded-full p-3"
            aria-label="Next image"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Current Image */}
          <div className="max-w-5xl max-h-[80vh] mx-4">
            <img
              src={displayImages[currentImage]}
              alt={`Gallery ${currentImage + 1}`}
              className="max-w-full max-h-[80vh] object-contain rounded-lg"
            />
            <p className="text-white text-center mt-4">
              {currentImage + 1} / {displayImages.length}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
