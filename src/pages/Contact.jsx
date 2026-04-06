import React, { useState } from "react";
import { Helmet } from 'react-helmet-async';
import { motion } from "framer-motion";
import { Phone, Mail, MessageCircle, MapPin, Send } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import axios from "axios";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    whatsapp: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, whatsapp, email, message } = formData;

    try {
      const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";
      // 1. Log Inquiry Save to Admin Dashboard Database 🛡️
      await axios.post(`${apiUrl}/api/leads/create`, formData);
    } catch (err) {
      console.error("Failed to log inquiry onto DB:", err);
    }

    // 2. Continuous fallback to WhatsApp 🚀
    const text = `Hello Prime Watch Team! %0A%0A` +
      `*Name:* ${name}%0A` +
      `*WhatsApp:* ${whatsapp}%0A` +
      `*Email:* ${email}%0A` +
      `*Message:* ${message}`;

    window.open(`https://wa.me/918102761121?text=${text}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-white relative overflow-hidden text-gray-800 py-16 px-4">
      <Helmet>
        <title>Contact Us | PrimeWatch.in - Customer Support</title>
        <meta name="description" content="Get in touch with PrimeWatch.in for queries regarding our luxury clone watches. Chat with our live WhatsApp concierge or submit a query letter." />
        <meta name="keywords" content="contact primewatch, customer support replica watches, whatsapp number india watch, watch replacement help, luxury watch experts support, return policy help" />
        <meta property="og:title" content="Contact Us | PrimeWatch.in" />
        <meta property="og:description" content="Contact our luxury watch experts for support or query answers." />
      </Helmet>
      {/* Background ambient lighting glows */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-yellow-500/3 rounded-full blur-3xl"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-6xl mx-auto relative z-10"
      >
        {/* Header */}
        <div className="text-center mb-12">
          <motion.h1
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700 bg-clip-text text-transparent"
          >
            Get In Touch
          </motion.h1>
          <p className="text-gray-500 max-w-xl mx-auto mt-3 text-sm md:text-base leading-relaxed">
            Have questions about our collection or your order? Our luxury watch experts are here or over live chat to assist you.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-yellow-400 mx-auto mt-4 rounded-full shadow-lg shadow-amber-500/20"></div>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">

          {/* COLUMN 1: INFORMATION CARDS (2/5 span) */}
          <div className="lg:col-span-2 space-y-5">

            {/* WhatsApp Concierge Card */}
            <motion.div
              whileHover={{ y: -4 }}
              className="bg-white/80 backdrop-blur-xl border border-gray-100 rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="flex items-center gap-4">
                <div className="bg-green-50 px-4 py-4 rounded-2xl group-hover:bg-green-500 group-hover:text-white transition-all duration-300">
                  <MessageCircle className="h-6 w-6 text-green-500 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-0.5">
                    Live Concierge
                  </h3>
                  <p className="text-xs text-gray-500 mb-1">Response time: <span className="text-green-500 font-bold">~5 Mins</span></p>
                  <a
                    href="https://wa.me/918102761121"
                    target="_blank"
                    rel="noreferrer"
                    className="text-lg font-extrabold text-gray-900 group-hover:text-amber-500 transition-colors"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Phone Card */}
            <motion.div
              whileHover={{ y: -4 }}
              className="bg-white/80 backdrop-blur-xl border border-gray-100 rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="flex items-center gap-4">
                <div className="bg-amber-50 px-4 py-4 rounded-2xl group-hover:bg-gradient-to-r group-hover:from-amber-500 group-hover:to-yellow-400 group-hover:text-black transition-all duration-300">
                  <Phone className="h-6 w-6 text-amber-600 group-hover:text-black transition-colors" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-0.5">
                    Call Center
                  </h3>
                  <a
                    href="tel:+918102761121"
                    className="text-lg font-extrabold text-gray-900 group-hover:text-amber-500 transition-colors"
                  >
                    +91 8102761121
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Email Card */}
            <motion.div
              whileHover={{ y: -4 }}
              className="bg-white/80 backdrop-blur-xl border border-gray-100 rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="flex items-center gap-4">
                <div className="bg-amber-50 px-4 py-4 rounded-2xl group-hover:bg-gradient-to-r group-hover:from-amber-500 group-hover:to-yellow-400 group-hover:text-black transition-all duration-300">
                  <Mail className="h-6 w-6 text-amber-600 group-hover:text-black transition-colors" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-0.5">
                    Emails Deck
                  </h3>
                  <a
                    href="mailto:help.primewatch@gmail.com"
                    className="text-base font-extrabold text-gray-900 group-hover:text-amber-500 transition-colors truncate block max-w-[200px]"
                  >
                    help.primewatch@gmail.com
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Location Card */}
            <motion.div
              whileHover={{ y: -4 }}
              className="bg-white/80 backdrop-blur-xl border border-gray-100 rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="flex items-center gap-4">
                <div className="bg-amber-50 px-4 py-4 rounded-2xl group-hover:bg-gradient-to-r group-hover:from-amber-500 group-hover:to-yellow-400 group-hover:text-black transition-all duration-300">
                  <MapPin className="h-6 w-6 text-amber-600 group-hover:text-black transition-colors" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-0.5">
                    Corporate address
                  </h3>
                  <span className="text-lg font-extrabold text-gray-900 group-hover:text-amber-500 transition-colors">
                    Patna, Bihar
                  </span>
                </div>
              </div>
            </motion.div>

          </div>

          {/* COLUMN 2: CONTACT FORM (3/5 span) */}
          <div className="lg:col-span-3 bg-white/80 backdrop-blur-xl border border-gray-100 rounded-3xl p-8 shadow-2xl">
            <h2 className="text-xl font-extrabold text-gray-900 mb-6">
              Send a Query Letter
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs font-bold text-gray-500 mb-1.5 block">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                    className="w-full bg-stone-50/50 border border-gray-100 rounded-xl px-4 py-3 text-sm outline-none focus:border-amber-500 transition-colors shadow-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 mb-1.5 block">WhatsApp Number</label>
                  <input
                    type="text"
                    name="whatsapp"
                    value={formData.whatsapp}
                    onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                    required
                    className="w-full bg-stone-50/50 border border-gray-100 rounded-xl px-4 py-3 text-sm outline-none focus:border-amber-500 transition-colors shadow-sm"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-500 mb-1.5 block">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  required
                  className="w-full bg-stone-50/50 border border-gray-100 rounded-xl px-4 py-3 text-sm outline-none focus:border-amber-500 transition-colors shadow-sm"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-500 mb-1.5 block">Message / Product Query</label>
                <textarea
                  rows="4"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="I am interested in ordering the Rolex Submariner..."
                  required
                  className="w-full bg-stone-50/50 border border-gray-100 rounded-xl px-4 py-3 text-sm outline-none focus:border-amber-500 transition-colors shadow-sm resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-amber-500 to-yellow-400 text-black font-black py-3.5 rounded-xl shadow-lg shadow-amber-500/10 hover:shadow-amber-500/30 transform hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                Submit to WhatsApp
              </button>
            </form>
          </div>

        </div>
      </motion.div>
    </div>
  );
};

export default Contact;