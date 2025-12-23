import { useState } from "react";
import { motion } from "framer-motion";
import { FaPaperPlane, FaCheckCircle } from "react-icons/fa";

export default function InquiryForm({
  tourName = "",
  tourId = null,
  onSubmit = null,
  title = "Send Inquiry",
  showTourField = false,
  showPrice = false,
  price = null,
  originalPrice = null,
  discount = null
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    guests: "2",
    tourName: tourName,
    tourId: tourId,
    message: ""
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ""
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone is required";
    }

    if (!formData.date) {
      newErrors.date = "Date is required";
    }

    if (!formData.guests || formData.guests < 1) {
      newErrors.guests = "At least 1 guest required";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Prepare data for API
      const apiData = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        preferredDate: formData.date,
        numberOfGuests: parseInt(formData.guests),
        message: formData.message.trim(),
        ...(tourId && { tourId: tourId }),
        ...(tourName && { tourName: tourName }),
        submittedAt: new Date().toISOString()
      };

      // If custom onSubmit handler provided, use it
      if (onSubmit) {
        await onSubmit(apiData);
      } else {
        // Default API call (replace with your actual endpoint)
        console.log("Inquiry Data:", apiData);
        // await fetch('/api/inquiries', {
        //   method: 'POST',
        //   headers: { 'Content-Type': 'application/json' },
        //   body: JSON.stringify(apiData)
        // });
      }

      setSubmitSuccess(true);

      // Reset form after 3 seconds
      setTimeout(() => {
        setFormData({
          name: "",
          email: "",
          phone: "",
          date: "",
          guests: "2",
          tourName: tourName,
          tourId: tourId,
          message: ""
        });
        setSubmitSuccess(false);
      }, 3000);

    } catch (error) {
      console.error("Error submitting inquiry:", error);
      setErrors({ submit: "Failed to send inquiry. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl sm:rounded-3xl p-6 sm:p-8 text-center border-2 border-green-200"
      >
        <FaCheckCircle className="w-12 h-12 sm:w-16 sm:h-16 text-green-500 mx-auto mb-3 sm:mb-4" />
        <h3 className="text-xl sm:text-2xl font-bold text-green-700 mb-2">Inquiry Sent!</h3>
        <p className="text-sm sm:text-base text-green-600">
          Thank you for your inquiry. We'll get back to you within 24 hours.
        </p>
      </motion.div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      {/* Price Header (if showPrice is true) */}
      {showPrice && price && (
        <div className="bg-gradient-to-r from-primary to-accent p-4 sm:p-6 text-center rounded-t-2xl sm:rounded-t-3xl flex-shrink-0">
          {discount && (
            <div className="mb-2">
              <span className="inline-block bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                {discount}% OFF - Limited Time!
              </span>
            </div>
          )}
          <p className="text-white/90 text-xs sm:text-sm mb-1 sm:mb-2">Starting from</p>
          {originalPrice && (
            <div className="text-white/70 text-sm sm:text-base line-through mb-1">
              ₹{originalPrice}
            </div>
          )}
          <div className="flex items-baseline gap-1.5 sm:gap-2 justify-center">
            <span className="text-3xl sm:text-4xl font-bold text-white">₹{price}</span>
            <span className="text-white/80 text-base sm:text-lg">/person</span>
          </div>
          {originalPrice && (
            <p className="text-white/80 text-xs mt-2">
              Save ₹{parseInt(originalPrice) - parseInt(price)} per person
            </p>
          )}
        </div>
      )}

      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        onSubmit={handleSubmit}
        className={`bg-white shadow-2xl p-5 sm:p-6 md:p-8 flex-grow flex flex-col ${showPrice && price ? 'rounded-b-2xl sm:rounded-b-3xl -mt-1' : 'rounded-2xl sm:rounded-3xl'}`}
      >
        <h3 className="text-xl sm:text-2xl font-bold text-dark mb-4 sm:mb-6">{title}</h3>

        <div className="flex-grow">
          {/* Name Field */}
          <div className="mb-3 sm:mb-4">
        <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1.5 sm:mb-2">
          Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Your name"
          className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base rounded-lg sm:rounded-xl border-2 ${
            errors.name ? "border-red-300" : "border-gray-200"
          } focus:border-accent focus:outline-none transition-colors`}
        />
        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
      </div>

      {/* Email Field */}
      <div className="mb-3 sm:mb-4">
        <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1.5 sm:mb-2">
          Email <span className="text-red-500">*</span>
        </label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="your@email.com"
          className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base rounded-lg sm:rounded-xl border-2 ${
            errors.email ? "border-red-300" : "border-gray-200"
          } focus:border-accent focus:outline-none transition-colors`}
        />
        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
      </div>

      {/* Phone Field */}
      <div className="mb-3 sm:mb-4">
        <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1.5 sm:mb-2">
          Phone <span className="text-red-500">*</span>
        </label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="+1 (555) 000-0000"
          className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base rounded-lg sm:rounded-xl border-2 ${
            errors.phone ? "border-red-300" : "border-gray-200"
          } focus:border-accent focus:outline-none transition-colors`}
        />
        {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
      </div>

      {/* Date Field */}
      <div className="mb-3 sm:mb-4">
        <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1.5 sm:mb-2">
          Preferred Date <span className="text-red-500">*</span>
        </label>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          min={new Date().toISOString().split('T')[0]}
          className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base rounded-lg sm:rounded-xl border-2 ${
            errors.date ? "border-red-300" : "border-gray-200"
          } focus:border-accent focus:outline-none transition-colors`}
        />
        {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date}</p>}
      </div>

      {/* Guests Field */}
      <div className="mb-3 sm:mb-4">
        <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1.5 sm:mb-2">
          Number of Guests <span className="text-red-500">*</span>
        </label>
        <input
          type="number"
          name="guests"
          value={formData.guests}
          onChange={handleChange}
          min="1"
          max="50"
          className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base rounded-lg sm:rounded-xl border-2 ${
            errors.guests ? "border-red-300" : "border-gray-200"
          } focus:border-accent focus:outline-none transition-colors`}
        />
        {errors.guests && <p className="text-red-500 text-xs mt-1">{errors.guests}</p>}
      </div>

      {/* Tour Name Field (if showTourField is true) */}
      {showTourField && (
        <div className="mb-3 sm:mb-4">
          <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1.5 sm:mb-2">
            Tour Name
          </label>
          <input
            type="text"
            name="tourName"
            value={formData.tourName}
            onChange={handleChange}
            placeholder="Which tour are you interested in?"
            className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base rounded-lg sm:rounded-xl border-2 border-gray-200 focus:border-accent focus:outline-none transition-colors"
          />
        </div>
      )}

      {/* Message Field */}
      <div className="mb-4 sm:mb-6">
        <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1.5 sm:mb-2">
          Message <span className="text-red-500">*</span>
        </label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows="3"
          placeholder="Tell us about your requirements..."
          className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base rounded-lg sm:rounded-xl border-2 ${
            errors.message ? "border-red-300" : "border-gray-200"
          } focus:border-accent focus:outline-none transition-colors resize-none`}
        />
        {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
      </div>

      {/* Submit Error */}
      {errors.submit && (
        <div className="mb-3 sm:mb-4 p-2.5 sm:p-3 bg-red-50 border border-red-200 rounded-lg sm:rounded-xl">
          <p className="text-red-600 text-xs sm:text-sm">{errors.submit}</p>
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-gradient-to-r from-primary to-accent text-white font-bold py-3 sm:py-4 text-sm sm:text-base rounded-lg sm:rounded-xl hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <>
            <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            <span>Sending...</span>
          </>
        ) : (
          <>
            <FaPaperPlane className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>Send Inquiry</span>
          </>
        )}
      </button>
        </div>

      {/* Additional Info */}
      <div className="mt-4 sm:mt-6 space-y-1.5 sm:space-y-2 flex-shrink-0">
        <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600">
          <FaCheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-green-500 flex-shrink-0" />
          <span>Free consultation</span>
        </div>
        <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600">
          <FaCheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-green-500 flex-shrink-0" />
          <span>Best price guarantee</span>
        </div>
        <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600">
          <FaCheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-green-500 flex-shrink-0" />
          <span>24-hour response time</span>
        </div>
      </div>
    </motion.form>
    </div>
  );
}
