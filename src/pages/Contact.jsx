import { useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from "react-icons/fa";
import Button from "../components/ui/Button";
import { fadeIn, fadeInUp } from "../utils/scrollAnimations";
import InquiryForm from "../components/InquiryForm";

const Contact = () => {
  // Handle contact form submission
  const handleContactSubmit = async (data) => {
    console.log("Contact Form Data:", data);
    toast.success("Message sent successfully! We'll get back to you soon.");
    // Here you would send data to your API
    // await fetch('/api/contact', { method: 'POST', body: JSON.stringify(data) });
  };

  const contactInfo = [
    {
      icon: FaPhone,
      title: "Phone",
      content: "+1 (234) 567-890",
      link: "tel:+1234567890"
    },
    {
      icon: FaEnvelope,
      title: "Email",
      content: "info@tourza.com",
      link: "mailto:info@tourza.com"
    },
    {
      icon: FaMapMarkerAlt,
      title: "Office",
      content: "123 Travel Street, Tourism City, TC 12345",
      link: null
    },
    {
      icon: FaClock,
      title: "Hours",
      content: "Mon-Fri: 9AM-6PM, Sat: 10AM-4PM",
      link: null
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-32 pb-20">
      {/* Hero Section */}
      <motion.section
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto px-6 mb-12"
      >
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-dark mb-6">
            Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Touch</span>
          </h1>
          <p className="text-xl text-gray-600">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>
      </motion.section>

      {/* Contact Info Cards */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto px-6 mb-16"
      >
        <div className="grid md:grid-cols-4 gap-6">
          {contactInfo.map((info, index) => (
            <motion.div
              key={index}
              variants={fadeIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl shadow-lg p-6 text-center"
            >
              <div className="w-14 h-14 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <info.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-bold text-dark mb-2">{info.title}</h3>
              {info.link ? (
                <a href={info.link} className="text-gray-600 hover:text-accent transition-colors">
                  {info.content}
                </a>
              ) : (
                <p className="text-gray-600">{info.content}</p>
              )}
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Contact Form & Map */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <InquiryForm
              onSubmit={handleContactSubmit}
              title="Send Us a Message"
              showTourField={true}
            />
          </motion.div>

          {/* Map Placeholder */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden h-full min-h-[500px]"
          >
            <div className="w-full h-full bg-gray-200 flex items-center justify-center">
              <div className="text-center p-8">
                <FaMapMarkerAlt className="w-16 h-16 text-accent mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-dark mb-2">Visit Our Office</h3>
                <p className="text-gray-600">
                  123 Travel Street<br />
                  Tourism City, TC 12345
                </p>
                <Button
                  variant="primary"
                  className="mt-6"
                  onClick={() => window.open("https://maps.google.com", "_blank")}
                >
                  Get Directions
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
};

export default Contact;
