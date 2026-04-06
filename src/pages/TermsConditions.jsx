import React from "react";
import { Helmet } from 'react-helmet-async';
import { motion } from "framer-motion";
import { AlertTriangle, Shield, Package, Mail, Smartphone } from "lucide-react";

const TermsConditions = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-950 text-white py-16 px-4">
      <Helmet>
        <title>Terms & Conditions | PrimeWatch.in</title>
        <meta name="description" content="Review the Terms & Conditions for shopping at PrimeWatch.in, including delivery unboxing video rules & jurisdiction overview." />
        <meta name="keywords" content="terms and conditions, legal status, unboxing video policy, replacement rules" />
      </Helmet>
      {/* Animated background elements */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-gradient-to-br from-amber-500/10 to-orange-600/10 blur-xl"
          style={{
            width: 100 + Math.random() * 100,
            height: 100 + Math.random() * 100,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 10 + Math.random() * 20, repeat: Infinity }}
        />
      ))}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 shadow-2xl relative z-10"
      >
        <h1 className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-amber-400 to-orange-500 text-transparent bg-clip-text">
          Terms & Conditions
        </h1>
        
        <div className="space-y-8">
          {/* Purchase Policy */}
          <motion.div 
            whileHover={{ scale: 1.01 }}
            className="bg-gray-800/70 border border-gray-700 rounded-xl p-6"
          >
            <div className="flex items-start gap-4">
              <AlertTriangle className="h-6 w-6 text-amber-400 mt-1 flex-shrink-0" />
              <div>
                <h2 className="text-xl font-semibold mb-2">Purchase & Returns Policy</h2>
                <p className="text-gray-400">
                  All watch purchases are final. Returns are only accepted if the watch is damaged and not working at delivery. No returns for any other reasons.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Delivery Requirements */}
          <motion.div 
            whileHover={{ scale: 1.01 }}
            className="bg-gray-800/70 border border-gray-700 rounded-xl p-6"
          >
            <div className="flex items-start gap-4">
              <Package className="h-6 w-6 text-cyan-400 mt-1 flex-shrink-0" />
              <div>
                <h2 className="text-xl font-semibold mb-2">Delivery & Unboxing Video</h2>
                <p className="text-gray-400 mb-4">
                  Customers must record an unboxing video showing the entire unpacking process. Claims of damage will only be considered with video evidence.
                </p>
                <ul className="space-y-3 pl-5">
                  <li className="flex items-start gap-2">
                    <span className="bg-amber-500/20 text-amber-400 rounded-full h-5 w-5 flex items-center justify-center text-xs mt-0.5 flex-shrink-0">!</span>
                    <span>Video must clearly show package condition before opening</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="bg-amber-500/20 text-amber-400 rounded-full h-5 w-5 flex items-center justify-center text-xs mt-0.5 flex-shrink-0">!</span>
                    <span>Show all sides of the watch clearly</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="bg-amber-500/20 text-amber-400 rounded-full h-5 w-5 flex items-center justify-center text-xs mt-0.5 flex-shrink-0">!</span>
                    <span>Video must be unedited and timestamped</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Product Information */}
          <motion.div 
            whileHover={{ scale: 1.01 }}
            className="bg-gray-800/70 border border-amber-500/30 rounded-xl p-6"
          >
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Shield className="h-6 w-6 text-amber-400" />
              Product Information
            </h2>
            <div className="space-y-4 pl-2">
              <div className="flex gap-3">
                <div className="bg-amber-500/20 text-amber-400 rounded-full h-6 w-6 flex items-center justify-center flex-shrink-0">!</div>
                <p>All watches sold on PrimeWatch.in are clone/replica watches</p>
              </div>
              <div className="flex gap-3">
                <div className="bg-amber-500/20 text-amber-400 rounded-full h-6 w-6 flex items-center justify-center flex-shrink-0">!</div>
                <p>No warranty provided - replacement only for delivery defects</p>
              </div>
            </div>
          </motion.div>

          {/* Jurisdiction */}
          <motion.div 
            whileHover={{ scale: 1.01 }}
            className="bg-gray-800/70 border border-gray-700 rounded-xl p-6"
          >
            <div className="flex items-start gap-4">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-blue-400">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              <div>
                <h2 className="text-xl font-semibold mb-2">Jurisdiction</h2>
                <p className="text-gray-400">
                  All transactions are subject to the jurisdiction of Patna, Bihar, India. Any disputes will be resolved in the courts of Patna.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Contact Information */}
          <motion.div 
            whileHover={{ scale: 1.01 }}
            className="bg-gray-800/70 border border-blue-500/30 rounded-xl p-6"
          >
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Smartphone className="h-6 w-6 text-blue-400" />
              Contact Information
            </h2>
            <div className="space-y-4 pl-2">
              <div className="flex gap-3 items-center">
                <Mail className="h-5 w-5 text-blue-400" />
                <p>Email: <span className="text-blue-400">help.primewatch@gmail.com</span></p>
              </div>
              <div className="flex gap-3 items-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-green-400">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                <p>WhatsApp: <a href="https://wa.me/918102761121" className="text-green-400">+91 8102761121</a></p>
              </div>
              <p className="text-gray-400 text-sm mt-2">
                We typically respond within 24 hours on WhatsApp. Please allow some time for our team to get back to you.
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default TermsConditions;