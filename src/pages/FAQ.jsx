import { motion } from "framer-motion";
import Accordion from "../components/ui/Accordion";
import { fadeInUp } from "../utils/scrollAnimations";

const FAQ = () => {
  const faqData = [
    {
      title: "How do I book a tour with Tourza?",
      content: "Booking with Tourza is easy! Simply browse our tours, select your preferred package, fill out the inquiry form with your details, and our team will contact you within 24 hours to finalize your booking. You can also call us directly or visit our office."
    },
    {
      title: "What is included in the tour packages?",
      content: "Our tour packages typically include accommodation, daily breakfast, airport transfers, guided tours, entrance fees to attractions, and local transportation as specified in each tour. International flights, visa fees, travel insurance, and personal expenses are usually not included unless explicitly stated."
    },
    {
      title: "Can I customize a tour package?",
      content: "Absolutely! We specialize in creating customized travel experiences. Contact our team with your preferences, budget, and desired destinations, and we'll craft a personalized itinerary just for you. Customization may affect pricing based on your requirements."
    },
    {
      title: "What is your cancellation policy?",
      content: "Our cancellation policy varies by tour. Generally, cancellations made 30+ days before departure receive a full refund minus processing fees. 15-30 days: 50% refund. Less than 15 days: no refund. Some tours have different policies, which will be clearly stated during booking."
    },
    {
      title: "Do I need travel insurance?",
      content: "While not mandatory, we strongly recommend comprehensive travel insurance covering trip cancellation, medical emergencies, lost luggage, and other unforeseen events. We can recommend trusted insurance providers or you can purchase your own."
    },
    {
      title: "What documents do I need for international travel?",
      content: "You'll need a valid passport (with at least 6 months validity), appropriate visas for your destination countries, travel insurance documents, and booking confirmations. Some destinations require specific vaccinations. Our team will provide a detailed checklist after booking."
    },
    {
      title: "Are meals included in the tours?",
      content: "Most packages include daily breakfast. Some all-inclusive packages include all meals. Lunch and dinner are often not included to give you flexibility to explore local cuisine. Each tour description clearly states which meals are included."
    },
    {
      title: "What group sizes do you operate?",
      content: "We offer various group sizes: small groups (8-12 people), standard groups (15-20 people), private tours (just your party), and custom groups. Smaller groups offer more personalized experiences, while larger groups are more economical."
    },
    {
      title: "Do you offer payment plans?",
      content: "Yes! We offer flexible payment options. Typically, we require a 30% deposit to confirm your booking, with the balance due 30 days before departure. For early bookings (6+ months ahead), we can arrange installment plans. Contact us to discuss options."
    },
    {
      title: "What if I have dietary restrictions or special requirements?",
      content: "Please inform us of any dietary restrictions, allergies, medical conditions, or mobility concerns during booking. We'll make arrangements with hotels and restaurants to accommodate your needs. Most destinations can cater to vegetarian, vegan, halal, and other dietary requirements."
    },
    {
      title: "Are your tour guides multilingual?",
      content: "Yes! Most of our guides speak English fluently, and many speak additional languages including Spanish, French, German, Mandarin, and more. Let us know your language preference when booking, and we'll do our best to accommodate."
    },
    {
      title: "What happens if weather affects my tour?",
      content: "We have contingency plans for weather-related issues. If activities are cancelled due to weather, we'll arrange alternative experiences of equal value. We monitor weather forecasts and will inform you of any necessary itinerary adjustments."
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-32 pb-20">
      {/* Hero Section */}
      <motion.section
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        className="max-w-5xl mx-auto px-6 mb-12"
      >
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-dark mb-6">
            Frequently Asked <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Questions</span>
          </h1>
          <p className="text-xl text-gray-600">
            Find answers to common questions about booking, travel, and our services
          </p>
        </div>
      </motion.section>

      {/* FAQ Accordion */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="max-w-4xl mx-auto px-6"
      >
        <Accordion items={faqData} />
      </motion.section>

      {/* Still Have Questions CTA */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto px-6 mt-16"
      >
        <div className="bg-gradient-to-r from-primary to-accent rounded-3xl p-12 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Still Have Questions?
          </h2>
          <p className="text-xl mb-8 text-white/90">
            Our travel experts are here to help. Contact us for personalized assistance.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center px-8 py-4 bg-white text-primary font-bold rounded-full shadow-xl hover:shadow-2xl transition-shadow"
            >
              Contact Us
            </motion.a>
            <motion.a
              href="tel:+1234567890"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-bold rounded-full border-2 border-white hover:bg-white/20 transition-colors"
            >
              Call: +1 (234) 567-890
            </motion.a>
          </div>
        </div>
      </motion.section>
    </main>
  );
};

export default FAQ;
