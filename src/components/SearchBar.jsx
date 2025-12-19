import { useState } from "react";

export default function SearchBar() {
  const [formData, setFormData] = useState({
    destination: "",
    date: "",
    guests: "1",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Search:", formData);
    // Handle search logic here
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section className="relative -mt-16 z-20">
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-gradient-to-br from-secondary to-primary rounded-3xl shadow-2xl p-8">
          <h2 className="text-2xl font-bold text-white mb-6">Search for</h2>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Destination Input */}
            <div className="relative">
              <label htmlFor="destination" className="sr-only">
                Enter Destination
              </label>
              <div className="flex items-center bg-white rounded-xl px-4 py-3 shadow-md">
                <svg
                  className="w-5 h-5 text-gray-400 mr-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <input
                  type="text"
                  id="destination"
                  name="destination"
                  placeholder="Enter Destination"
                  value={formData.destination}
                  onChange={handleChange}
                  className="flex-1 outline-none text-gray-700 placeholder-gray-400"
                />
              </div>
            </div>

            {/* Select Date */}
            <div className="relative">
              <label htmlFor="date" className="sr-only">
                Select Date
              </label>
              <div className="flex items-center bg-white rounded-xl px-4 py-3 shadow-md">
                <svg
                  className="w-5 h-5 text-gray-400 mr-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="flex-1 outline-none text-gray-700"
                />
              </div>
            </div>

            {/* Guests Select */}
            <div className="relative">
              <label htmlFor="guests" className="sr-only">
                Select Guests
              </label>
              <div className="flex items-center bg-white rounded-xl px-4 py-3 shadow-md">
                <svg
                  className="w-5 h-5 text-gray-400 mr-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                <select
                  id="guests"
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  className="flex-1 outline-none text-gray-700 bg-transparent"
                >
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4 Guests</option>
                  <option value="5">5+ Guests</option>
                </select>
              </div>
            </div>

            {/* Search Button */}
            <button
              type="submit"
              className="bg-accent text-white font-semibold rounded-xl px-6 py-3 hover:brightness-110 transition-all shadow-md hover:shadow-lg"
            >
              Search
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
