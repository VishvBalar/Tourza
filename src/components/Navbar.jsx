import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import logo from "../assets/transperant.png";
import curve from "../assets/curve.png"; // your curve image

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    `relative text-sm font-medium transition-colors duration-300
     ${isActive ? "text-light" : "text-light/80 hover:text-light"}
     after:content-[''] after:absolute after:-bottom-1 after:left-0
     after:h-[2px] after:bg-accent after:transition-all after:duration-300
     ${isActive ? "after:w-full" : "after:w-0 hover:after:w-full"}`;

  return (
    <header className="sticky top-0 z-50 bg-[#0a3445]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20 relative">

          {/* LOGO + CURVE */}
          <div className="relative flex items-center">
            {/* White logo container */}
            <Link
              to="/"
              className="
                relative z-10
                flex items-center gap-2
                bg-light
                px-5 py-2
                rounded-l-full
              "
            >
              <img src={logo} alt="Tourza Logo" className="h-8 w-auto" />
              <span className="text-dark font-bold tracking-wide text-lg">
                TOURZA
              </span>
            </Link>

            {/* Curve Image */}
           <svg
  className="absolute left-full top-0 h-full"
  width="90"
  viewBox="0 0 1000 100"
  preserveAspectRatio="none"
>
  <path
    d="
      M0 0
      C200 20 200 80 400 80
      C600 80 600 20 800 20
      L1000 20
      L1000 0
      Z
    "
    fill="#0F4C5C"
  />
</svg>

          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-8">
            <NavLink to="/destinations" className={navLinkClass}>
              Tour Packages
            </NavLink>
            <NavLink to="/destinations?type=group-trip" className={navLinkClass}>
              Group Trip
            </NavLink>
            <NavLink to="/blog" className={navLinkClass}>
              Blog
            </NavLink>
            <NavLink to="/gallery" className={navLinkClass}>
              Gallery
            </NavLink>
          </nav>

          {/* CTA */}
          <Link
            to="/contact"
            className="
              hidden md:inline-flex items-center
              px-5 py-2 rounded-full
              bg-accent text-dark
              font-semibold text-sm
              hover:brightness-110 transition
            "
          >
            Enquire Now
          </Link>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-light"
            onClick={() => setOpen(!open)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={
                  open
                    ? "M6 18L18 6M6 6l12 12"
                    : "M4 6h16M4 12h16M4 18h16"
                }
              />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="md:hidden pb-4">
            <ul className="space-y-4 text-light/90 text-sm">
              <li>
                <Link to="/destinations" onClick={() => setOpen(false)}>
                  Tour Packages
                </Link>
              </li>
              <li>
                <Link to="/destinations?type=group-trip" onClick={() => setOpen(false)}>
                  Group Trip
                </Link>
              </li>
              <li>
                <Link to="/blog" onClick={() => setOpen(false)}>
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/gallery" onClick={() => setOpen(false)}>
                  Gallery
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className="inline-block bg-accent text-dark px-4 py-2 rounded-full font-semibold"
                >
                  Enquire Now
                </Link>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
