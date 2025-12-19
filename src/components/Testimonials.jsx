export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Jowinn Beran",
      avatar: "https://randomuser.me/api/portraits/women/65.jpg",
      rating: 5,
      text: "My testimonia dolor sit amet, consectetur etacom seruming vith fasve auraitiatione. We non us ullametse fidegnie and Lorem yateo.",
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-dark mb-10">Testimonials</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.id}
              className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all"
            >
              {/* Avatar and Info */}
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover border-4 border-secondary/20"
                />
                <div>
                  <h3 className="font-bold text-dark">{testimonial.name}</h3>
                  {/* Star Rating */}
                  <div className="flex gap-1 mt-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <svg
                        key={i}
                        className="w-4 h-4 fill-accent"
                        viewBox="0 0 20 20"
                      >
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-600 leading-relaxed">{testimonial.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
