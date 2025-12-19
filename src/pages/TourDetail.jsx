import { useParams } from "react-router-dom";
import ImageGallery from "../components/ImageGallery";
import BookingForm from "../components/BookingForm";
import TourInclusions from "../components/TourInclusions";
import ItineraryTimeline from "../components/ItineraryTimeline";
import DestinationCard from "../components/DestinationCard";

export default function TourDetail() {
  const { id } = useParams();

  // Sample tour data - in production, fetch from API based on ID
  const tour = {
    id: id,
    name: "Adaaran Club Rannalhi Maldives",
    location: "Maldives",
    rating: 4.8,
    reviews: 156,
    price: "1,850",
    duration: "6 Days / 5 Nights",
    category: "Beach & Island",
    description:
      "Escape to paradise at Adaaran Club Rannalhi, a stunning resort in the South Male Atoll. Experience pristine beaches, crystal-clear lagoons, and world-class hospitality. This all-inclusive package offers the perfect blend of relaxation and adventure in one of the world's most beautiful destinations.",
    highlights: [
      "Overwater and beach villas with stunning ocean views",
      "All-inclusive dining with international and local cuisine",
      "Complimentary water sports and snorkeling",
      "Spa and wellness center",
      "Diving center with PADI certification courses",
      "Sunset cruises and island hopping tours",
    ],
    images: [
      "https://images.unsplash.com/photo-1540202404-a2f2a7d7a11f?w=1200&q=80",
      "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200&q=80",
      "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=1200&q=80",
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=1200&q=80",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80",
    ],
  };

  const relatedTours = [
    {
      id: 2,
      name: "Bali Paradise Retreat",
      description: "Discover the magic of Bali with stunning beaches and ancient temples.",
      image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80",
      price: "1,450",
      duration: "7 days",
    },
    {
      id: 3,
      name: "Santorini Sunset Experience",
      description: "Experience breathtaking sunsets and whitewashed architecture in Greece.",
      image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800&q=80",
      price: "2,100",
      duration: "5 days",
    },
    {
      id: 4,
      name: "Phuket Beach Adventure",
      description: "Explore Thailand's largest island with beautiful beaches and nightlife.",
      image: "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?w=800&q=80",
      price: "1,250",
      duration: "6 days",
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50 pt-24">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <nav className="flex items-center gap-2 text-sm text-gray-600">
            <a href="/" className="hover:text-primary transition">
              Home
            </a>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <a href="/destinations" className="hover:text-primary transition">
              Destinations
            </a>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-dark font-medium">{tour.name}</span>
          </nav>
        </div>
      </div>

      {/* Tour Header */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-dark mb-3">{tour.name}</h1>
              <div className="flex flex-wrap items-center gap-4 text-gray-600">
                <div className="flex items-center gap-1">
                  <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>{tour.location}</span>
                </div>
                <div className="flex items-center gap-1">
                  <svg className="w-5 h-5 text-accent fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="font-semibold">{tour.rating}</span>
                  <span>({tour.reviews} reviews)</span>
                </div>
                <div className="flex items-center gap-1">
                  <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span>{tour.duration}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button className="p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition" aria-label="Share tour">
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                  />
                </svg>
              </button>
              <button className="p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition" aria-label="Add to wishlist">
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Image Gallery */}
          <ImageGallery images={tour.images} />
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Overview */}
            <div className="bg-white rounded-2xl shadow-md p-8">
              <h2 className="text-2xl font-bold text-dark mb-4">Overview</h2>
              <p className="text-gray-700 leading-relaxed mb-6">{tour.description}</p>

              <h3 className="text-xl font-semibold text-dark mb-4">Tour Highlights</h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {tour.highlights.map((highlight, index) => (
                  <li key={index} className="flex items-start gap-3 text-gray-700">
                    <svg className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Itinerary */}
            <ItineraryTimeline />

            {/* Inclusions */}
            <TourInclusions />

            {/* Cancellation Policy */}
            <div className="bg-white rounded-2xl shadow-md p-8">
              <h2 className="text-2xl font-bold text-dark mb-4">Cancellation Policy</h2>
              <div className="space-y-4 text-gray-700">
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-green-500 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <p>
                    <strong>Free cancellation</strong> up to 24 hours before departure - full refund
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-yellow-500 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <p>
                    <strong>24 hours to departure</strong> - 50% refund
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-red-500 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <p>
                    <strong>Less than 24 hours</strong> - No refund
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Booking Form */}
          <div className="lg:col-span-1">
            <BookingForm tourName={tour.name} price={tour.price} />
          </div>
        </div>

        {/* Related Tours */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-dark mb-8">You May Also Like</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedTours.map((relatedTour) => (
              <DestinationCard key={relatedTour.id} {...relatedTour} />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
