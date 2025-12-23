import { Link } from "react-router-dom";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebookF, FaInstagram, FaYoutube, FaWhatsapp } from "react-icons/fa";
import mountain from "../assets/mountain.png";
import logo from "../assets/Final-Teansperant-logo.png";

export default function FooterNew() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <>
      {/* Contact & Social Section - Above Footer */}
      <section className="relative bg-gradient-to-br from-gray-50 to-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            {/* Left Side - Contact Information */}
            <div>
              <div className="mb-10">
                <h2 className="text-3xl sm:text-4xl font-bold text-dark mb-3">Get in Touch</h2>
                <p className="text-dark/70 text-lg italic">
                  "Your Journey, Our Passion"
                </p>
              </div>

              {/* Contact Details */}
              <div className="space-y-6">
                <div className="flex items-start gap-4 p-5 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent/20 to-accent/10 flex items-center justify-center flex-shrink-0">
                    <FaPhone className="text-accent text-lg" />
                  </div>
                  <div>
                    <p className="text-sm text-dark/60 mb-2 font-medium">Phone</p>
                    <a href="tel:+919876543210" className="text-dark text-lg font-semibold hover:text-accent transition">
                      +91 98765 43210
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent/20 to-accent/10 flex items-center justify-center flex-shrink-0">
                    <FaEnvelope className="text-accent text-lg" />
                  </div>
                  <div>
                    <p className="text-sm text-dark/60 mb-2 font-medium">Email</p>
                    <a href="mailto:info@tourza.com" className="text-dark text-lg font-semibold hover:text-accent transition">
                      info@tourza.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent/20 to-accent/10 flex items-center justify-center flex-shrink-0">
                    <FaMapMarkerAlt className="text-accent text-lg" />
                  </div>
                  <div>
                    <p className="text-sm text-dark/60 mb-2 font-medium">Address</p>
                    <p className="text-dark text-base font-semibold leading-relaxed">
                      415, White House, Opp. Swaminarayan Mandir,<br />
                      Nr. Shyam Shikhar, Bapunagar,<br />
                      Ahmedabad, Gujarat - 380024
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Social Media (Vertical) */}
            <div>
              <div className="mb-10">
                <h2 className="text-3xl sm:text-4xl font-bold text-dark mb-3">Connect With Us</h2>
                <p className="text-dark/70 text-base">Follow us on social media for updates and travel inspiration</p>
              </div>

              <div className="space-y-3">
                  <a
                    href="https://wa.me/919876543210"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-all group border border-gray-200"
                  >
                    <div className="w-12 h-12 rounded-full bg-[#25D366]/10 group-hover:bg-[#25D366] flex items-center justify-center transition-colors">
                      <FaWhatsapp className="text-[#25D366] group-hover:text-white text-lg transition-colors" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-dark">WhatsApp</p>
                      <p className="text-xs text-gray-500">Chat with us on WhatsApp</p>
                    </div>
                  </a>

                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-all group border border-gray-200"
                  >
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600/10 to-pink-600/10 group-hover:from-purple-600 group-hover:to-pink-600 flex items-center justify-center transition-all">
                      <FaInstagram className="text-pink-600 group-hover:text-white text-lg transition-colors" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-dark">Instagram</p>
                      <p className="text-xs text-gray-500">Follow us on Instagram</p>
                    </div>
                  </a>

                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-all group border border-gray-200"
                  >
                    <div className="w-12 h-12 rounded-full bg-[#1877F2]/10 group-hover:bg-[#1877F2] flex items-center justify-center transition-colors">
                      <FaFacebookF className="text-[#1877F2] group-hover:text-white text-lg transition-colors" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-dark">Facebook</p>
                      <p className="text-xs text-gray-500">Follow us on Facebook</p>
                    </div>
                  </a>

                  <a
                    href="https://youtube.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-all group border border-gray-200"
                  >
                    <div className="w-12 h-12 rounded-full bg-[#FF0000]/10 group-hover:bg-[#FF0000] flex items-center justify-center transition-colors">
                      <FaYoutube className="text-[#FF0000] group-hover:text-white text-lg transition-colors" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-dark">YouTube</p>
                      <p className="text-xs text-gray-500">Subscribe to our channel</p>
                    </div>
                  </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mountain Decoration */}
      <div className="relative w-full bg-white">
        <img
          src={mountain}
          alt="Mountains"
          className="w-full h-auto block"
        />
      </div>

      {/* Footer */}
      <footer className="relative bg-white text-dark overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-6 pt-16 pb-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info with Logo */}
          <div className="col-span-2 lg:col-span-1 flex flex-col items-center lg:items-start">
            <Link to="/" onClick={scrollToTop} className="inline-block">
              <div className="rounded px-2 mt-5 transition-all">
                <img
                  src={logo}
                  alt="Tourza Logo"
                  className="h-15 w-auto object-contain brightness-110"
                />
              </div>
            </Link>
            <p className="text-dark/80 text-lg mb-3 italic text-center lg:text-left">
              "Your Journey, Our Passion"
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-3 text-dark">Quick Links</h3>
            <ul className="space-y-1.5 text-dark/80 text-sm">
              <li><Link to="/" onClick={scrollToTop} className="hover:text-accent hover:translate-x-1 inline-block transition-all">Home</Link></li>
              <li><Link to="/about" onClick={scrollToTop} className="hover:text-accent hover:translate-x-1 inline-block transition-all">About Us</Link></li>
              <li><Link to="/destinations" onClick={scrollToTop} className="hover:text-accent hover:translate-x-1 inline-block transition-all">Destinations</Link></li>
              <li><Link to="/flights" onClick={scrollToTop} className="hover:text-accent hover:translate-x-1 inline-block transition-all">Flights</Link></li>
              <li><Link to="/hotels" onClick={scrollToTop} className="hover:text-accent hover:translate-x-1 inline-block transition-all">Hotels</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-bold mb-3 text-dark">Support</h3>
            <ul className="space-y-1.5 text-dark/80 text-sm">
              <li><Link to="/contact" onClick={scrollToTop} className="hover:text-accent hover:translate-x-1 inline-block transition-all">Contact Us</Link></li>
              <li><Link to="/packages" onClick={scrollToTop} className="hover:text-accent hover:translate-x-1 inline-block transition-all">Packages</Link></li>
              <li><Link to="/terms" onClick={scrollToTop} className="hover:text-accent hover:translate-x-1 inline-block transition-all">Terms of Service</Link></li>
              <li><Link to="/privacy" onClick={scrollToTop} className="hover:text-accent hover:translate-x-1 inline-block transition-all">Privacy Policy</Link></li>
              <li><Link to="/faq" onClick={scrollToTop} className="hover:text-accent hover:translate-x-1 inline-block transition-all">FAQ</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-span-2 lg:col-span-1">
            <h3 className="text-lg font-bold mb-3 text-dark">Newsletter</h3>
            <p className="text-dark/70 text-sm mb-3">
              Get special offers and updates.
            </p>
            <form className="space-y-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-3 py-2 text-sm rounded-lg bg-gray-100 border border-gray-300 text-dark placeholder-gray-500 focus:outline-none focus:border-accent focus:bg-gray-50 transition"
              />
              <button
                type="submit"
                className="w-full px-3 py-2 text-sm bg-gradient-to-r from-accent to-orange-500 text-white font-semibold rounded-lg hover:shadow-lg hover:scale-105 transition-all flex items-center justify-center gap-2"
              >
                Subscribe
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </form>
          </div>
        </div>

        {/* Social Media & Copyright */}
        <div className="pt-6 border-t border-gray-200">
          <div className="flex flex-col md:flex-row justify-between items-center gap-3">
            <p className="text-dark/60 text-sm">
              &copy; {new Date().getFullYear()} Tourza Travel. All rights reserved.
            </p>
            <div className="flex gap-2.5">
              <a href="#" className="w-9 h-9 rounded-full bg-gray-100 hover:bg-accent hover:scale-110 flex items-center justify-center transition-all text-dark hover:text-white" aria-label="Facebook">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-gray-100 hover:bg-accent hover:scale-110 flex items-center justify-center transition-all text-dark hover:text-white" aria-label="Twitter">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-gray-100 hover:bg-accent hover:scale-110 flex items-center justify-center transition-all text-dark hover:text-white" aria-label="Instagram">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-gray-100 hover:bg-accent hover:scale-110 flex items-center justify-center transition-all text-dark hover:text-white" aria-label="YouTube">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
    </>
  );
}
