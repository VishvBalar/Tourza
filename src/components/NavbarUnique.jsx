import { Link, NavLink } from "react-router-dom";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import logo from "../assets/logo.jpg";

export default function NavbarUnique() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Detect scroll for navbar background
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // Handle link click with scroll to top
  const handleLinkClick = () => {
    setOpen(false);
    scrollToTop();
  };

  const navLinkClass = ({ isActive }) =>
    `relative px-4 py-2 text-base font-medium transition-all duration-300 hover:text-accent
     ${isActive ? "text-accent" : "text-light"}
     after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5
     after:bg-accent after:transform after:origin-left after:transition-transform after:duration-300
     ${isActive ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"}`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-dark shadow-xl py-2"
          : "bg-dark/95 backdrop-blur-md py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">

          {/* Logo */}
          <Link to="/" onClick={scrollToTop} className="flex items-center gap-3 group min-w-[140px]">
            <motion.img
              src={logo}
              alt="Tourza Logo"
              className={`transition-all duration-300 ${
                scrolled ? "h-12" : "h-14"
              } w-auto object-contain rounded-lg mx-auto`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            <NavLink to="/" onClick={scrollToTop} className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/about" onClick={scrollToTop} className={navLinkClass}>
              About
            </NavLink>
            <NavLink to="/tours" onClick={scrollToTop} className={navLinkClass}>
              Tours
            </NavLink>
            <NavLink to="/gallery" onClick={scrollToTop} className={navLinkClass}>
              Gallery
            </NavLink>
            <NavLink to="/testimonials" onClick={scrollToTop} className={navLinkClass}>
              Reviews
            </NavLink>
            <NavLink to="/faq" onClick={scrollToTop} className={navLinkClass}>
              FAQ
            </NavLink>
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center gap-4">
            {/* CTA Button */}
            <Link
              to="/contact"
              onClick={scrollToTop}
              className="hidden lg:flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-accent to-orange-500 text-white font-semibold text-sm shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Contact Us
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg hover:bg-dark transition-all"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
            >
              <svg
                className={`w-6 h-6 text-light transition-transform duration-300 ${open ? 'rotate-90' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-500 ease-in-out ${
            open ? "max-h-[500px] opacity-100 mt-4" : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-gray-50 rounded-2xl p-4 shadow-inner">
            <nav className="space-y-1">
              <Link
                to="/"
                onClick={handleLinkClick}
                className="flex items-center px-4 py-3 text-dark hover:bg-white hover:text-accent rounded-lg transition-all font-medium"
              >
                Home
              </Link>
              <Link
                to="/about"
                onClick={handleLinkClick}
                className="flex items-center px-4 py-3 text-dark hover:bg-white hover:text-accent rounded-lg transition-all font-medium"
              >
                About
              </Link>
              <Link
                to="/tours"
                onClick={handleLinkClick}
                className="flex items-center px-4 py-3 text-dark hover:bg-white hover:text-accent rounded-lg transition-all font-medium"
              >
                Tours
              </Link>
              <Link
                to="/gallery"
                onClick={handleLinkClick}
                className="flex items-center px-4 py-3 text-dark hover:bg-white hover:text-accent rounded-lg transition-all font-medium"
              >
                Gallery
              </Link>
              <Link
                to="/testimonials"
                onClick={handleLinkClick}
                className="flex items-center px-4 py-3 text-dark hover:bg-white hover:text-accent rounded-lg transition-all font-medium"
              >
                Reviews
              </Link>
              <Link
                to="/faq"
                onClick={handleLinkClick}
                className="flex items-center px-4 py-3 text-dark hover:bg-white hover:text-accent rounded-lg transition-all font-medium"
              >
                FAQ
              </Link>

              <div className="pt-3 mt-3 border-t border-gray-200">
                <Link
                  to="/contact"
                  onClick={handleLinkClick}
                  className="flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-accent to-orange-500 text-white font-semibold rounded-lg shadow-lg"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  Contact Us
                </Link>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
