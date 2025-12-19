import { Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import LoadingSpinner from "../components/ui/LoadingSpinner";

// Modern pages (lazy loaded)
const HomeModern = lazy(() => import("../pages/HomeModern"));
const Destinations = lazy(() => import("../pages/Destinations"));
const Enquiry = lazy(() => import("../pages/Enquiry"));
const TourDetailModern = lazy(() => import("../pages/TourDetailModern"));
const About = lazy(() => import("../pages/About"));
const Contact = lazy(() => import("../pages/Contact"));
const Gallery = lazy(() => import("../pages/Gallery"));
const Testimonials = lazy(() => import("../pages/Testimonials"));
const FAQ = lazy(() => import("../pages/FAQ"));
const PrivacyPolicy = lazy(() => import("../pages/PrivacyPolicy"));
const Terms = lazy(() => import("../pages/Terms"));

export default function AppRouter() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Routes>
        <Route path="/" element={<HomeModern />} />
        <Route path="/about" element={<About />} />
        <Route path="/tours" element={<Destinations />} />
        <Route path="/destinations" element={<Destinations />} />
        <Route path="/tour/:id" element={<TourDetailModern />} />
        <Route path="/inquiry" element={<Enquiry />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<Terms />} />
        {/* Fallback for unknown routes */}
        <Route path="*" element={<div style={{ textAlign: "center", padding: "50px" }}>404 - Page Not Found</div>} />
      </Routes>
    </Suspense>
  );
}
