export default function ItineraryTimeline({ days = [] }) {
  const defaultItinerary = [
    {
      day: 1,
      title: "Arrival & Welcome",
      description:
        "Arrive at the airport where you'll be greeted by our representative. Transfer to your beach resort and check-in. Enjoy a welcome drink and orientation session. Rest of the day at leisure to explore the resort facilities.",
      activities: ["Airport pickup", "Hotel check-in", "Welcome drink", "Resort tour"],
      meals: ["Dinner"],
    },
    {
      day: 2,
      title: "Beach Day & Water Sports",
      description:
        "Start your day with a delicious breakfast. Spend the morning relaxing on pristine white sand beaches. In the afternoon, enjoy complimentary water sports including snorkeling, kayaking, and paddle boarding. Sunset cocktails at the beach bar.",
      activities: ["Beach time", "Snorkeling", "Kayaking", "Sunset cocktails"],
      meals: ["Breakfast", "Dinner"],
    },
    {
      day: 3,
      title: "Island Hopping & Sunset Cruise",
      description:
        "After breakfast, embark on an exciting island hopping tour. Visit three nearby islands, each with unique charm. Snorkel in crystal-clear lagoons and enjoy a BBQ lunch on a secluded beach. Evening sunset cruise with champagne.",
      activities: ["Island hopping", "Snorkeling", "BBQ lunch", "Sunset cruise"],
      meals: ["Breakfast", "Lunch", "Dinner"],
    },
    {
      day: 4,
      title: "Spa Day & Local Culture",
      description:
        "Indulge in a rejuvenating spa treatment at the resort's wellness center. Afternoon cultural tour including visit to local village, traditional crafts demonstration, and authentic cuisine tasting. Evening at leisure.",
      activities: ["Spa treatment", "Village visit", "Cultural experience", "Local cuisine"],
      meals: ["Breakfast"],
    },
    {
      day: 5,
      title: "Adventure Day",
      description:
        "Choose from exciting optional activities: scuba diving, jet skiing, parasailing, or a fishing trip. Alternatively, relax by the pool or beach. Farewell dinner with live entertainment and beach bonfire.",
      activities: ["Optional water activities", "Beach relaxation", "Farewell dinner", "Bonfire"],
      meals: ["Breakfast", "Dinner"],
    },
    {
      day: 6,
      title: "Departure",
      description:
        "Enjoy a leisurely breakfast and final swim. Check-out and transfer to airport for your departure flight. Take home unforgettable memories of your tropical paradise adventure.",
      activities: ["Breakfast", "Check-out", "Airport transfer"],
      meals: ["Breakfast"],
    },
  ];

  const displayDays = days.length > 0 ? days : defaultItinerary;

  return (
    <div className="bg-white rounded-2xl shadow-md p-8">
      <h2 className="text-2xl font-bold text-dark mb-8">Detailed Itinerary</h2>

      <div className="space-y-8">
        {displayDays.map((day, index) => (
          <div key={index} className="relative pl-8 pb-8 border-l-2 border-secondary last:border-0 last:pb-0">
            {/* Day Badge */}
            <div className="absolute -left-6 top-0 w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold shadow-lg">
              {day.day}
            </div>

            {/* Day Content */}
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 ml-4 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-xl font-bold text-dark mb-2">
                Day {day.day}: {day.title}
              </h3>

              <p className="text-gray-700 leading-relaxed mb-4">{day.description}</p>

              {/* Activities */}
              {day.activities && day.activities.length > 0 && (
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-primary mb-2 flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    Activities:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {day.activities.map((activity, actIndex) => (
                      <span
                        key={actIndex}
                        className="px-3 py-1 bg-secondary/10 text-secondary text-sm rounded-full"
                      >
                        {activity}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Meals */}
              {day.meals && day.meals.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold text-primary mb-2 flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                      />
                    </svg>
                    Meals Included:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {day.meals.map((meal, mealIndex) => (
                      <span
                        key={mealIndex}
                        className="px-3 py-1 bg-accent/10 text-accent text-sm rounded-full font-medium"
                      >
                        {meal}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Important Notes */}
      <div className="mt-8 p-6 bg-blue-50 rounded-xl border border-blue-100">
        <h3 className="font-semibold text-dark mb-3 flex items-center gap-2">
          <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
              clipRule="evenodd"
            />
          </svg>
          Important Notes
        </h3>
        <ul className="text-sm text-gray-700 space-y-1">
          <li>• Itinerary is subject to change based on weather conditions and availability</li>
          <li>• Optional activities can be booked at additional cost</li>
          <li>• Comfortable clothing and sunscreen recommended</li>
          <li>• Please inform us of any dietary restrictions in advance</li>
        </ul>
      </div>
    </div>
  );
}
