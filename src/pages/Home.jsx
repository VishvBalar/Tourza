import React from "react";
import { Link } from "react-router-dom";
const heroImg = "https://picsum.photos/seed/hero/800/600";

export default function Home(){
  return (
    <main className="min-h-screen text-gray-800">
      <section className="hero-bg text-white py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-12">
            <div className="space-y-6">
              <div className="space-y-3">
                <p className="text-sm font-medium text-yellow-300 tracking-wide uppercase">Explore The World</p>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">Discover Your Next Unforgettable Journey</h1>
              </div>
              <p className="text-base md:text-lg text-white/85 leading-relaxed max-w-md">Curated travel experiences for families, couples, and explorers. Create memories that last a lifetime with our handpicked destinations.</p>
              <div className="pt-4">
                <Link to="/destinations" className="inline-flex items-center gap-2 bg-yellow-500 text-blue-900 px-6 py-3 rounded-full font-semibold text-sm hover:bg-yellow-400 transition-all duration-300 shadow-lg hover:shadow-xl">
                  Explore Now
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
              </div>
            </div>
            <div className="flex justify-center md:justify-end">
              <img src={heroImg} alt="hero" className="w-64 rounded-lg shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold mb-6">Popular Destinations</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1,2,3,4,5,6].map((i)=> (
            <article key={i} className="bg-white rounded-xl overflow-hidden shadow">
              <img src={heroImg} alt="dest" className="w-full h-40 object-cover" />
              <div className="p-4">
                <h3 className="font-semibold">Sample Destination {i}</h3>
                <p className="text-sm text-gray-600 mt-2">Short description of the destination.</p>
                <div className="mt-4 flex items-center justify-between">
                  <Link to="/destinations" className="text-sm text-yellow-500">View Details</Link>
                  <span className="text-sm text-gray-500">From $499</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-blue-50 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-white rounded-2xl p-8 shadow">
            <h3 className="text-xl font-bold">Ready to Plan Your Trip?</h3>
            <p className="mt-2 text-gray-600">Get a custom quote today and we'll help plan every detail.</p>
            <div className="mt-4">
              <Link to="/contact" className="bg-yellow-500 text-blue-900 px-5 py-2 rounded-full font-semibold">Enquire Now</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
