import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MessageCircle, Instagram, MapPin, Phone, Mail, ShieldCheck, Clock, CheckCircle } from "lucide-react";
import logo from "../assets/logo_white.png";

const Footer = () => {
  return (
    <footer className="bg-black text-gray-400 pt-16 pb-8 border-t border-gray-950 relative overflow-hidden">
      {/* Ambient background glow for luxury feel */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-yellow-500/3 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-gray-900">

          {/* COLUMN 1: BRAND & SOCIALS */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <img src={logo} className="w-12 h-12 object-contain" alt="Prime Watch logo" />
              <h3 className="text-2xl font-bold tracking-wider text-white bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                PRIME WATCH
              </h3>
            </div>
            <p className="text-gray-400 leading-relaxed text-sm">
              Premium replica watches curated for those who appreciate luxury, craftsmanship, and timeless design layout without compromise.
            </p>

            {/* Social Icons (Lucide - Guaranteed load) */}
            <div className="flex items-center gap-4 pt-2">
              <motion.a
                href="https://wa.me/918102761121"
                target="_blank"
                whileHover={{ y: -4, scale: 1.05 }}
                className="w-11 h-11 rounded-xl bg-gray-950 border border-gray-800 flex items-center justify-center hover:border-green-500 hover:text-green-400 hover:shadow-lg hover:shadow-green-500/10 transition duration-300"
              >
                <MessageCircle className="w-5 h-5" />
              </motion.a>

              <motion.a
                href="https://www.instagram.com/primewatch_7/"
                target="_blank"
                whileHover={{ y: -4, scale: 1.05 }}
                className="w-11 h-11 rounded-xl bg-gray-950 border border-gray-800 flex items-center justify-center hover:border-pink-500 hover:text-pink-400 hover:shadow-lg hover:shadow-pink-500/10 transition duration-300"
              >
                <Instagram className="w-5 h-5" />
              </motion.a>
            </div>
          </div>

          {/* COLUMN 2: QUICK LINKS */}
          <div>
            <h4 className="text-xs font-black tracking-widest text-amber-500 uppercase mb-5">
              Navigation
            </h4>
            <ul className="space-y-3.5">
              {[
                { link: "/", label: "Home" },
                { link: "/products", label: "Watches" },
                { link: "/contact", label: "Contact Us" },
                { link: "/admin/login", label: "Dashboard" },
              ].map((item, i) => (
                <motion.li key={i} whileHover={{ x: 5 }}>
                  <Link
                    className="hover:text-amber-400 transition text-sm text-gray-400 hover:font-medium flex items-center gap-2 group"
                    to={item.link}
                  >
                    <span className="w-1 h-1 bg-gray-700 rounded-full group-hover:bg-amber-400 transition"></span>
                    {item.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: POLICIES */}
          <div>
            <h4 className="text-xs font-black tracking-widest text-amber-500 uppercase mb-5">
              Trust & Support
            </h4>
            <ul className="space-y-3.5">
              {[
                { link: "/privacy-policy", label: "Privacy Policy" },
                { link: "/terms-of-service", label: "Terms of Service" },
                { link: "/return-policy", label: "Return & Refund Policy" },
              ].map((item, i) => (
                <motion.li key={i} whileHover={{ x: 5 }}>
                  <Link
                    className="hover:text-amber-400 transition text-sm text-gray-400 hover:font-medium flex items-center gap-2 group"
                    to={item.link}
                  >
                    <span className="w-1 h-1 bg-gray-700 rounded-full group-hover:bg-amber-400 transition"></span>
                    {item.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* COLUMN 4: CONTACT */}
          <div>
            <h4 className="text-xs font-black tracking-widest text-amber-500 uppercase mb-5">
              Connect
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 group">
                <div className="w-9 h-9 bg-gray-950 border border-gray-900 rounded-lg flex items-center justify-center group-hover:border-amber-500 transition">
                  <MapPin className="text-amber-500 w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Location</p>
                  <span className="text-gray-300 text-sm">Patna, Bihar</span>
                </div>
              </li>

              <li className="flex items-start gap-3 group">
                <div className="w-9 h-9 bg-gray-950 border border-gray-900 rounded-lg flex items-center justify-center group-hover:border-amber-500 transition">
                  <Phone className="text-amber-500 w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">WhatsApp / Phone</p>
                  <a href="tel:+918102761121" className="text-gray-300 text-sm hover:text-amber-400 transition">
                    +91 8102761121
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3 group">
                <div className="w-9 h-9 bg-gray-950 border border-gray-900 rounded-lg flex items-center justify-center group-hover:border-amber-500 transition">
                  <Mail className="text-amber-500 w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Email Deck</p>
                  <a href="mailto:help.primewatch@gmail.com" className="text-gray-300 text-sm hover:text-amber-400 transition truncate block max-w-[180px]">
                    help.primewatch@gmail.com
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Trust & Safe Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-6 border-b border-gray-900 text-center">
          <div className="flex items-center justify-center gap-3 text-xs font-medium text-gray-400">
            <ShieldCheck className="text-amber-500 w-5 h-5" /> 100% Secure Checkout
          </div>
          <div className="flex items-center justify-center gap-3 text-xs font-medium text-gray-400">
            <Clock className="text-amber-500 w-5 h-5" /> 24/7 WhatsApp Support
          </div>
          <div className="flex items-center justify-center gap-3 text-xs font-medium text-gray-400">
            <CheckCircle className="text-amber-500 w-5 h-5" /> COD Inspection Available
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-6 text-center md:flex md:justify-between md:items-center text-gray-600">
          <p className="text-xs">
            © {new Date().getFullYear()} PRIME WATCH. All Rights Reserved.
          </p>

          <div className="flex justify-center gap-6 mt-4 md:mt-0 text-xs">
            <Link className="hover:text-amber-400 transition" to="/privacy-policy">
              Privacy Policy
            </Link>
            <Link className="hover:text-amber-400 transition" to="/terms-of-service">
              Terms of Service
            </Link>
            <Link className="hover:text-amber-400 transition" to="/return-policy">
              Return Policy
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
