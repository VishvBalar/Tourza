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
      content: "+91 98765 43210",
      link: "tel:+919876543210"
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
      content: "415, White House, Opp. Swaminarayan Mandir, Bapunagar, Ahmedabad",
      link: null
    },
    {
      icon: FaClock,
      title: "Hours",
      content: "Mon-Sat: 9AM-7PM, Sun: Closed",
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

          {/* Map & Address Section */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-xl overflow-hidden h-full min-h-[600px] flex flex-col border border-gray-100"
          >
            {/* Google Map - 55% */}
            <div className="w-full" style={{ height: '55%', minHeight: '390px' }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.4426849844895!2d72.61688807507166!3d23.04682701605109!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e86f4e6c8e4c9%3A0x5f7c8e8e8e8e8e8e!2sBapunagar%2C%20Ahmedabad%2C%20Gujarat%20380024!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Tourza Office Location"
              ></iframe>
            </div>

            {/* Address Details - 45% */}
            <div className="w-full relative" style={{ height: '45%', minHeight: '210px' }}>
              {/* Decorative Background Pattern */}
              <div className="absolute inset-0 opacity-5">
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-primary to-accent rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-40 h-40 bg-gradient-to-tr from-accent to-orange-500 rounded-full blur-3xl"></div>
              </div>

              <div className="relative h-full p-6 flex flex-col justify-center bg-gradient-to-br from-white via-gray-50 to-white">
                <div className="text-center">
                  {/* Icon with gradient background */}
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-2xl shadow-lg mb-4 transform hover:scale-110 transition-transform">
                    <FaMapMarkerAlt className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-2xl font-bold text-dark mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    Visit Our Office
                  </h3>

                  <div className="text-gray-700 space-y-1.5 mb-6 max-w-md mx-auto">
                    <p className="font-bold text-dark text-lg">415, White House</p>
                    <p className="text-sm">Opp. Swaminarayan Mandir</p>
                    <p className="text-sm">Nr. Shyam Shikhar, Bapunagar</p>
                    <p className="text-sm font-semibold text-accent">Ahmedabad, Gujarat - 380024</p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
                    <Button
                      variant="primary"
                      className="shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
                      onClick={() => window.open("https://www.google.com/maps/search/?api=1&query=415+White+House+Bapunagar+Ahmedabad+Gujarat+380024", "_blank")}
                    >
                      <div className="flex items-center gap-2">
                        <FaMapMarkerAlt className="w-4 h-4" />
                        Get Directions
                      </div>
                    </Button>

                    <a
                      href="tel:+919876543210"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-white border-2 border-accent text-accent font-semibold rounded-full hover:bg-accent hover:text-white transition-all shadow-md hover:shadow-lg"
                    >
                      <FaPhone className="w-4 h-4" />
                      Call Us
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
};

export default Contact;
