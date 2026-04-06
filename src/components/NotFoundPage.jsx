import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaHome, FaSearch, FaShoppingBag } from 'react-icons/fa';

const NotFoundPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex flex-col items-center justify-center px-4 py-12"
    >
      <div className="max-w-3xl w-full text-center">
        {/* Decorative elements */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-teal-900 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
        <div className="absolute top-1/3 right-10 w-48 h-48 bg-purple-900 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-amber-900 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
        
        {/* Main content */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="relative z-10"
        >
          <div className="text-9xl font-bold text-gray-100 mb-4">
            <motion.span 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="block"
            >
              4
            </motion.span>
            <motion.span 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="block text-teal-400"
            >
              0
            </motion.span>
            <motion.span 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="block"
            >
              4
            </motion.span>
          </div>
          
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-4xl md:text-5xl font-bold text-gray-100 mb-6"
          >
            Lost in the Cosmos
          </motion.h1>
          
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.0 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto mb-10"
          >
            The page you're seeking has drifted into the void. Perhaps it's exploring 
            distant galaxies or simply hiding in the cosmic dust.
          </motion.p>
          
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="flex flex-wrap justify-center gap-6"
          >
            <Link to="/">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-teal-600 to-teal-700 text-white px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-3 group"
              >
                <FaHome className="text-xl transition-transform group-hover:scale-110" />
                <span className="font-semibold text-lg">Return Home</span>
              </motion.button>
            </Link>
            
            <Link to="/products">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-gray-800 to-gray-900 border border-gray-700 text-white px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-3 group"
              >
                <FaShoppingBag className="text-xl transition-transform group-hover:scale-110" />
                <span className="font-semibold text-lg">Explore Products</span>
              </motion.button>
            </Link>
          </motion.div>
          
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.4 }}
            className="mt-12"
          >
            <div className="relative max-w-md mx-auto">
              <input
                type="text"
                placeholder="Search for products..."
                className="w-full px-6 py-4 rounded-full bg-gray-800 border border-gray-700 text-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent shadow-sm placeholder-gray-500"
              />
              <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-teal-600 text-white p-3 rounded-full hover:bg-teal-700 transition">
                <FaSearch />
              </button>
            </div>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Footer */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="mt-16 text-center text-gray-500"
      >
        <p className="mb-2">© 2023 Stellar Store. All rights reserved.</p>
        <div className="flex justify-center gap-4">
          <a href="#" className="hover:text-teal-400 transition">Terms</a>
          <a href="#" className="hover:text-teal-400 transition">Privacy</a>
          <a href="#" className="hover:text-teal-400 transition">Contact</a>
        </div>
      </motion.div>
      
      {/* Stars decoration */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-gray-600 animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 3}px`,
              height: `${Math.random() * 3}px`,
              animationDuration: `${2 + Math.random() * 5}s`,
              opacity: `${0.2 + Math.random() * 0.8}`,
            }}
          />
        ))}
      </div>
    </motion.div>
  );
};

export default NotFoundPage;