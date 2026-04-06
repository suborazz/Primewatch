import React from "react";
import { ArrowRight, ShoppingBag, ShieldCheck, Award, Lock } from "lucide-react";
import HeroImg from "../../assets/heroImg.png";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="relative pt-24 pb-20 md:pt-36 md:pb-28 overflow-hidden bg-white text-gray-900">
      {/* Subtle ambient lighting glows for warmth */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-yellow-500/3 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center lg:text-left"
          >
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 px-4 py-1.5 rounded-full mb-6">
              <ShieldCheck className="w-4 h-4 text-amber-600" />
              <span className="text-xs font-bold uppercase tracking-widest text-amber-600">
                Guaranteed 1:1 High Quality
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] mb-6 tracking-tight text-gray-900">
              Timeless Elegance
              <br />
              <span className="bg-gradient-to-r from-amber-600 to-yellow-500 bg-clip-text text-transparent">
                On Your Wrist
              </span>
            </h1>

            <p className="text-gray-600 text-base md:text-lg mb-8 max-w-xl lg:mx-0 mx-auto leading-relaxed">
              Discover our curated inventory of premium watches without compromise. From classic Sophistication to modern precision frameworks.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link to="/products" className="group inline-flex items-center justify-center px-8 py-3.5 bg-gradient-to-r from-amber-500 to-yellow-500 text-black font-extrabold rounded-full shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 hover:opacity-95 transform hover:-translate-y-0.5 transition-all duration-300">
                <ShoppingBag className="w-5 h-5 mr-2" />
                Shop Now
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform font-bold" />
              </Link>
              <Link to="/contact" className="inline-flex items-center justify-center px-8 py-3.5 border border-gray-300 text-gray-700 font-bold rounded-full bg-white/40 backdrop-blur-md hover:border-gray-900 hover:text-gray-900 transition duration-300 shadow-sm">
                Learn More
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="mt-12 grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0 text-gray-400 text-center lg:text-left">
              <div className="flex flex-col items-center lg:items-start gap-1">
                <Award className="w-5 h-5 text-amber-500 mb-1" />
                <span className="text-gray-900 font-semibold text-xs">Quality Inspect</span>
                <span className="text-[10px] text-gray-500">Premium Grading</span>
              </div>
              <div className="flex flex-col items-center lg:items-start gap-1 border-x border-gray-100">
                <Lock className="w-5 h-5 text-amber-500 mb-1" />
                <span className="text-gray-900 font-semibold text-xs">Secure COD</span>
                <span className="text-[10px] text-gray-500">Inspect & Pay</span>
              </div>
              <div className="flex flex-col items-center lg:items-start gap-1">
                <ShieldCheck className="w-5 h-5 text-amber-500 mb-1" />
                <span className="text-gray-900 font-semibold text-xs">Fast Shipping</span>
                <span className="text-[10px] text-gray-500">Doorstep Delivery</span>
              </div>
            </div>
          </motion.div>

          {/* Right Visual */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="relative flex justify-center items-center"
          >
            {/* Outer Glow behind image */}
            <div className="absolute w-72 h-72 md:w-80 md:h-80 bg-amber-500/10 rounded-full blur-3xl z-0 animate-pulse" />

            {/* Main Image Frame (Glassmorphism Light) */}
            <div className="relative z-10 w-72 h-72 md:w-80 md:h-80 bg-white backdrop-blur-xl border border-gray-100 rounded-[3rem] shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500 overflow-hidden flex items-center justify-center">
               <img src={HeroImg} alt="Luxury Watch" className="w-full h-full object-cover p-6 scale-110" />
            </div>

            {/* Floating Mini Cards */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-4 -right-4 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl p-3 border border-gray-100 flex items-center space-x-2 z-20"
            >
              <div className="w-10 h-10 bg-gradient-to-r from-amber-500 to-yellow-400 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/20">
                <span className="text-white text-xs font-black">NEW</span>
              </div>
              <div>
                <p className="text-[10px] text-gray-500">Arrival</p>
                <p className="font-bold text-xs text-gray-900">Chrono Sport</p>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 2 }}
              className="absolute -bottom-4 -left-4 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl p-3 border border-gray-100 flex items-center space-x-2 z-20"
            >
              <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center border border-gray-200">
                <span className="text-amber-500 text-xs font-black">LTD</span>
              </div>
              <div>
                <p className="text-[10px] text-gray-500">Limited</p>
                <p className="font-bold text-xs text-gray-900">Classic Gold</p>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
