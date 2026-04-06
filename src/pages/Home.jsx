import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import { motion } from "framer-motion";
import OrderSteps from '../components/OrderSteps'
import Banner1 from "../assets/home.jpg";
import Banner2 from "../assets/banner2.png";
import Banner3 from "../assets/banner1.jpg";
import { NavLink } from "react-router-dom";
import Hero from '../components/home/Hero';
import { Helmet } from 'react-helmet-async';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [slide, setSlide] = useState(0);

  const heroSlides = [Banner1, Banner2, Banner3];

  useEffect(() => {
    axios
      .get("https://786.sanikabag.com/api/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  }, []);

  // undefined productType treated as "watch"
  const getType = (p) => p.productType?.toLowerCase() || "watch";

  const watches = products.filter((p) => getType(p) === "watch").slice(0, 6);
  const gadgets = products.filter((p) => getType(p) === "gadget").slice(0, 6);

  // Auto Slide
  useEffect(() => {
    const t = setInterval(() => {
      setSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4000);
    return () => clearInterval(t);
  }, []);

  const nextSlide = () => setSlide((s) => (s + 1) % heroSlides.length);
  const prevSlide = () =>
    setSlide((s) => (s === 0 ? heroSlides.length - 1 : s - 1));

  return (
    <div className="min-h-screen bg-white text-gray-900 overflow-hidden">
      <Helmet>
        <title>Home | PrimeWatch.in - Premium Luxury Clone Watches India</title>
        <meta name="description" content="Welcome to PrimeWatch.in, your destination for premium luxury clone watches and smart gadgets in India. Explore our curated high-quality index catalog." />
        <meta name="keywords" content="luxury clone watches, first copy watches india, 7a quality watches, master copy watches online, rolex clone, omega replica" />
      </Helmet>

      {/* ======================= FULL WIDTH CAROUSEL ======================= */}
      {/* <div className="relative w-screen left-[50%] right-[50%] -ml-[50vw] -mr-[50vw] h-[550px] overflow-hidden ">
        
        
        {heroSlides.map((img, index) => (
          <motion.img
            key={index}
            src={img}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{
              opacity: slide === index ? 1 : 0,
              scale: slide === index ? 1 : 1.12,
            }}
            transition={{ duration: 1 }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ))}

        <div className="absolute bottom-12 left-12">
          <motion.h1
            key={slide}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl font-bold text-gray-900"
          >
            Premium Luxury <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-600 to-amber-600">
              PrimeWatch Collection
            </span>
          </motion.h1>
        </div>

        <button
          onClick={prevSlide}
          className="absolute left-6 top-1/2 -translate-y-1/2 p-4 bg-white/60 backdrop-blur-xl border border-yellow-300 rounded-full hover:bg-white transition"
        >
          <FiChevronLeft className="text-3xl text-gray-800" />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-6 top-1/2 -translate-y-1/2 p-4 bg-white/60 backdrop-blur-xl border border-yellow-300 rounded-full hover:bg-white transition"
        >
          <FiChevronRight className="text-3xl text-gray-800" />
        </button>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
          {heroSlides.map((_, idx) => (
            <div
              key={idx}
              onClick={() => setSlide(idx)}
              className={`w-3 h-3 rounded-full cursor-pointer transition ${
                slide === idx ? "bg-yellow-600 scale-125" : "bg-gray-400"
              }`}
            ></div>
          ))}
        </div>
      </div> */}
      <Hero />
      {/* Order Process Section */}
      <OrderSteps />
      {/* ======================= CONTENT ======================= */}
      <div className="max-w-7xl mx-auto px-4">

        {/* WATCHES */}
        <h2 className="text-4xl font-bold text-center mb-12 relative">
          Luxury Watches
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-[3px] bg-gradient-to-r from-yellow-500 to-amber-600 rounded-full"></div>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
          {watches.map((p) => (
            <motion.div
              key={p._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <ProductCard product={p} />
            </motion.div>
          ))}
        </div>

        <div className="text-center mb-20">
          <NavLink
            to="/products"
            className="px-8 py-3 bg-gradient-to-r from-yellow-500 to-amber-600 text-gray-900 rounded-full font-semibold shadow-lg hover:opacity-90 transition"
          >
            View All Watches →
          </NavLink>
        </div>

        {/* GADGETS */}
        <h2 className="text-4xl font-bold text-center mb-12 relative">
          Smart Gadgets
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-[3px] bg-gradient-to-r from-yellow-500 to-amber-600 rounded-full"></div>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
          {gadgets.map((p) => (
            <motion.div
              key={p._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <ProductCard product={p} />
            </motion.div>
          ))}
        </div>

        <div className="text-center mb-20">
          <NavLink
            to="/gadgets"
            className="px-8 py-3 bg-gradient-to-r from-yellow-500 to-amber-600 text-gray-900 rounded-full font-semibold shadow-lg hover:opacity-90 transition"
          >
            View All Gadgets →
          </NavLink>
        </div>

      </div>
    </div>
  );
};

export default Home;
