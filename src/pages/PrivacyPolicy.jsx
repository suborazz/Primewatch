import React from "react";
import { Helmet } from 'react-helmet-async';
import { motion } from "framer-motion";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-white relative overflow-hidden text-gray-800">
      <Helmet>
        <title>Privacy Policy | PrimeWatch.in</title>
        <meta name="description" content="Read the privacy policy of PrimeWatch.in regarding user data collection, security, and cookie usage for a safe shopping experience." />
        <meta name="keywords" content="privacy policy, data safety, primewatch legal, secure checkout" />
      </Helmet>
      {/* Background Glows for warmth */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-10 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-yellow-500/3 rounded-full blur-3xl"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 max-w-4xl mx-auto px-6 py-16"
      >
        {/* Header Section */}
        <div className="text-center mb-12">
          <motion.h1
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700 bg-clip-text text-transparent"
          >
            Privacy Policy
          </motion.h1>
          <p className="text-xs text-amber-600 font-bold tracking-widest uppercase mt-3">
            Last Updated: {new Date().toLocaleDateString()}
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-yellow-400 mx-auto mt-4 rounded-full shadow-lg shadow-amber-500/20"></div>
        </div>

        {/* Content Card (Light Glassmorphism) */}
        <div className="bg-white/80 backdrop-blur-xl border border-gray-100 rounded-3xl p-6 md:p-10 shadow-2xl space-y-10">
          {/* Section 1 */}
          <section className="group">
            <h2 className="text-xl font-extrabold text-gray-900 mb-3 flex items-center gap-3 group-hover:text-amber-600 transition">
              <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-600 text-sm font-black">
                01
              </span>
              Information We Collect
            </h2>
            <p className="text-gray-600 leading-relaxed pl-11">
              When you visit <strong className="text-amber-600">Prime Watch</strong> or execute an order, we collect essential identifiers including your name, delivery address, WhatsApp contact prompts, and items array for static coordination routers.
            </p>
          </section>

          {/* Section 2 */}
          <section className="group">
            <h2 className="text-xl font-extrabold text-gray-900 mb-3 flex items-center gap-3 group-hover:text-amber-600 transition">
              <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-600 text-sm font-black">
                02
              </span>
              How We Use It
            </h2>
            <div className="text-gray-600 leading-relaxed pl-11">
              <p>We process extracted data strictly to:</p>
              <ul className="list-disc pl-5 space-y-2 mt-3 text-gray-600">
                <li className="hover:text-gray-900 transition">Fulfill and stream order buffers flawlessly.</li>
                <li className="hover:text-gray-900 transition">Initialize direct WhatsApp delivery notifications.</li>
                <li className="hover:text-gray-900 transition">Streamline accurate Cash on Delivery (COD) Inspection timings.</li>
              </ul>
            </div>
          </section>

          {/* Section 3 */}
          <section className="group">
            <h2 className="text-xl font-extrabold text-gray-900 mb-3 flex items-center gap-3 group-hover:text-amber-600 transition">
              <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-600 text-sm font-black">
                03
              </span>
              Data Security
            </h2>
            <p className="text-gray-600 leading-relaxed pl-11">
              Safety is our operational standard. We absolutely never sell or leak coordinate structures with external marketers. Databanks are restricted safely maintaining strict delivery encryption.
            </p>
          </section>

          {/* Section 4 */}
          <section className="group">
            <h2 className="text-xl font-extrabold text-gray-900 mb-3 flex items-center gap-3 group-hover:text-amber-600 transition">
              <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-600 text-sm font-black">
                04
              </span>
              Cookies Framework
            </h2>
            <p className="text-gray-600 leading-relaxed pl-11">
              Lightweight cache cookies are deployed solely to preserve cart quantities maintaining speedy descriptive layouts loads seamlessly without lag triggers.
            </p>
          </section>

          {/* Section 5 */}
          <section className="group border-t border-gray-100 pt-8 mt-12">
            <h2 className="text-xl font-extrabold text-gray-900 mb-3 flex items-center gap-3 group-hover:text-amber-600 transition">
              <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-gradient-to-br from-amber-500 to-yellow-500 text-black text-sm font-black shadow-lg">
                📧
              </span>
              Contact Us
            </h2>
            <div className="pl-11">
              <p className="text-gray-600">If you have query buffers regarding your data profiles, contact our deck:</p>
              <a
                href="mailto:help.primewatch@gmail.com"
                className="mt-2 inline-block text-amber-600 font-extrabold text-lg hover:text-amber-500 transition duration-300 underline underline-offset-4"
              >
                help.primewatch@gmail.com
              </a>
            </div>
          </section>
        </div>
      </motion.div>
    </div>
  );
};

export default PrivacyPolicy;
