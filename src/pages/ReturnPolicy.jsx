import React from "react";
import { Helmet } from 'react-helmet-async';
import { motion } from "framer-motion";
import { RefreshCw, XCircle, CheckCircle } from "lucide-react";

const ReturnPolicy = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-950 text-white py-16 px-4">
      <Helmet>
        <title>Return & Replacement Policy | PrimeWatch.in</title>
        <meta name="description" content="Check our Return and Replacement Policy for damaged deliveries or defective movements. Safe & reliable service." />
        <meta name="keywords" content="return policy, replacement process, defective watch swap, item guarantee" />
      </Helmet>
      {/* Animated background elements (same as other pages) */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-gradient-to-br from-cyan-500/10 to-blue-600/10 blur-xl"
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
          Return & Replacement Policy
        </h1>
        
        <div className="space-y-8">
          {/* General Policy Card */}
          <motion.div 
            whileHover={{ scale: 1.01 }}
            className="bg-gray-800/70 border border-gray-700 rounded-xl p-6"
          >
            <div className="flex items-start gap-4">
              <XCircle className="h-6 w-6 text-red-400 mt-1 flex-shrink-0" />
              <div>
                <h2 className="text-xl font-semibold mb-2">No Returns Accepted</h2>
                <p className="text-gray-400">
                  We do not accept returns for any products unless they arrive damaged or defective.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Replacement Policy Card */}
          <motion.div 
            whileHover={{ scale: 1.01 }}
            className="bg-gray-800/70 border border-gray-700 rounded-xl p-6"
          >
            <div className="flex items-start gap-4">
              <RefreshCw className="h-6 w-6 text-cyan-400 mt-1 flex-shrink-0" />
              <div>
                <h2 className="text-xl font-semibold mb-2">Direct Replacement Policy</h2>
                <p className="text-gray-400 mb-4">
                  We provide immediate replacements for products with manufacturing defects or damage during delivery.
                </p>
                <ul className="space-y-3 pl-5">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-400 mt-0.5 flex-shrink-0" />
                    <span>Faulty watches (not working, damaged movement)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-400 mt-0.5 flex-shrink-0" />
                    <span>Physical damage (cracked glass, broken straps)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-400 mt-0.5 flex-shrink-0" />
                    <span>Wrong item delivered</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Process Card */}
          <motion.div 
            whileHover={{ scale: 1.01 }}
            className="bg-gray-800/70 border border-amber-500/30 rounded-xl p-6"
          >
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-amber-400">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              </svg>
              Replacement Process
            </h2>
            <ol className="space-y-4 pl-2">
              <li className="flex gap-3">
                <div className="bg-amber-500/20 text-amber-400 rounded-full h-6 w-6 flex items-center justify-center flex-shrink-0">1</div>
                <p>Email us at <span className="text-cyan-400">help.primewatch@gmail.com</span> within 7 days of delivery</p>
              </li>
              <li className="flex gap-3">
                <div className="bg-amber-500/20 text-amber-400 rounded-full h-6 w-6 flex items-center justify-center flex-shrink-0">2</div>
                <p>Include clear photos/video of the damaged product</p>
              </li>
              <li className="flex gap-3">
                <div className="bg-amber-500/20 text-amber-400 rounded-full h-6 w-6 flex items-center justify-center flex-shrink-0">3</div>
                <p>We'll verify and arrange pickup for the defective item</p>
              </li>
              <li className="flex gap-3">
                <div className="bg-amber-500/20 text-amber-400 rounded-full h-6 w-6 flex items-center justify-center flex-shrink-0">4</div>
                <p>New replacement shipped within 3 business days after verification</p>
              </li>
            </ol>
          </motion.div>

          {/* Non-eligible Card */}
          <motion.div 
            whileHover={{ scale: 1.01 }}
            className="bg-gray-800/70 border border-gray-700 rounded-xl p-6"
          >
            <div className="flex items-start gap-4">
              <XCircle className="h-6 w-6 text-red-400 mt-1 flex-shrink-0" />
              <div>
                <h2 className="text-xl font-semibold mb-2">Non-Eligible Cases</h2>
                <ul className="space-y-2 text-gray-400">
                  <li className="flex items-start gap-2">
                    <XCircle className="h-5 w-5 text-red-400 mt-0.5 flex-shrink-0" />
                    <span>Minor scratches from normal use</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <XCircle className="h-5 w-5 text-red-400 mt-0.5 flex-shrink-0" />
                    <span>Damage caused by misuse or accidents</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <XCircle className="h-5 w-5 text-red-400 mt-0.5 flex-shrink-0" />
                    <span>Products older than 7 days from delivery</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default ReturnPolicy;