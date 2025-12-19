import { motion } from "framer-motion";
import { fadeInUp } from "../utils/scrollAnimations";

const Terms = () => {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-32 pb-20">
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        className="max-w-4xl mx-auto px-6"
      >
        <h1 className="text-5xl font-bold text-dark mb-6">Terms & Conditions</h1>
        <p className="text-gray-500 mb-12">Last updated: December 2024</p>

        <div className="prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-dark mb-4">1. Acceptance of Terms</h2>
            <p className="text-gray-700 leading-relaxed">
              By accessing and using Tourza's services, you accept and agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, you must not use our services.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-dark mb-4">2. Booking and Payment</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              All bookings are subject to availability and confirmation. Payment terms include:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>A deposit of 30% is required to confirm your booking</li>
              <li>Full payment must be received 30 days before departure</li>
              <li>Prices are in USD unless otherwise stated</li>
              <li>Prices are subject to change until full payment is received</li>
              <li>We accept major credit cards and bank transfers</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-dark mb-4">3. Cancellation Policy</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Cancellation fees apply as follows:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>30+ days before departure: Full refund minus 10% processing fee</li>
              <li>15-29 days before departure: 50% refund</li>
              <li>14 days or less before departure: No refund</li>
              <li>No-show: No refund</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mt-4">
              Some tours may have different cancellation policies, which will be clearly stated at the time of booking.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-dark mb-4">4. Travel Documents</h2>
            <p className="text-gray-700 leading-relaxed">
              You are responsible for ensuring you have valid passports, visas, and other required travel documents. Tourza is not liable for any issues arising from inadequate documentation. We recommend checking entry requirements well in advance of your departure date.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-dark mb-4">5. Travel Insurance</h2>
            <p className="text-gray-700 leading-relaxed">
              We strongly recommend purchasing comprehensive travel insurance covering trip cancellation, medical emergencies, lost luggage, and other unforeseen circumstances. Tourza is not responsible for any losses that would have been covered by insurance.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-dark mb-4">6. Health and Safety</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Travelers must:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>Disclose any medical conditions that may affect travel</li>
              <li>Obtain necessary vaccinations before travel</li>
              <li>Follow safety guidelines provided by guides and staff</li>
              <li>Ensure they are fit for the activities included in the tour</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-dark mb-4">7. Changes to Itinerary</h2>
            <p className="text-gray-700 leading-relaxed">
              While we make every effort to operate tours as advertised, we reserve the right to make changes due to weather, safety concerns, or circumstances beyond our control. We will provide alternative arrangements of equal or greater value when possible.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-dark mb-4">8. Liability</h2>
            <p className="text-gray-700 leading-relaxed">
              Tourza acts as an agent for various service providers and is not liable for their acts or omissions. Our liability is limited to the tour price paid. We are not responsible for delays, losses, damages, or injuries arising from circumstances beyond our control.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-dark mb-4">9. Behavior and Conduct</h2>
            <p className="text-gray-700 leading-relaxed">
              We reserve the right to refuse service or remove any traveler who behaves inappropriately, endangers others, or disrupts the tour. No refunds will be given in such cases.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-dark mb-4">10. Contact Information</h2>
            <p className="text-gray-700 leading-relaxed">
              For questions about these terms, please contact us:
            </p>
            <div className="mt-4 p-6 bg-gray-100 rounded-lg">
              <p className="text-gray-700"><strong>Email:</strong> legal@tourza.com</p>
              <p className="text-gray-700"><strong>Phone:</strong> +1 (234) 567-890</p>
              <p className="text-gray-700"><strong>Address:</strong> 123 Travel Street, Tourism City, TC 12345</p>
            </div>
          </section>
        </div>
      </motion.div>
    </main>
  );
};

export default Terms;
