import React from "react";
import { Watch, ShoppingCart, Package, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

const steps = [
  {
    icon: Watch,
    title: "Browse Selection",
    desc: "Explore our premium 1:1 luxury inventory catalog.",
  },
  {
    icon: ShoppingCart,
    title: "Secure Checkout",
    desc: "Sign-In to place your items and verify your address.",
  },
  {
    icon: Package,
    title: "Fast Dispatch",
    desc: "Item packed & dispatched inside accurate static timelines.",
  },
  {
    icon: ShieldCheck,
    title: "Track & Inspect",
    desc: "Track live status timeline directly inside your history panel.",
  },
];

const OrderSteps = () => {
  return (
    <section className="py-24 bg-stone-50/50 border-t border-b border-gray-100 overflow-hidden relative">
      {/* Background ambient light */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight"
          >
            How to Order
          </motion.h2>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-yellow-400 mx-auto rounded-full mb-6 shadow-md" />
          <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            Get your dream watch in just a few simple steps—secure, verified, and strictly hassle‑free.
          </p>
        </div>

        {/* Steps Grid (4 Columns) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                className="group relative bg-white rounded-2xl p-6 border border-gray-100 hover:border-amber-500/30 transition-all duration-300 shadow-xl hover:shadow-2xl"
              >
                {/* Step Number Top Badge */}
                <div className="absolute -top-3 -right-3 w-7 h-7 bg-gradient-to-r from-amber-500 to-yellow-400 text-black rounded-xl flex items-center justify-center text-xs font-black shadow-lg shadow-amber-500/10">
                  {index + 1}
                </div>

                {/* Icon Glass Grid */}
                <div className="w-14 h-14 mx-auto mb-5 rounded-xl bg-amber-500/5 border border-amber-500/10 group-hover:bg-gradient-to-br group-hover:from-amber-500 group-hover:to-yellow-400 flex items-center justify-center transition-all duration-500 shadow-inner group-hover:-translate-y-1">
                  <Icon className="w-6 h-6 text-amber-600 group-hover:text-black transition-colors duration-300" />
                </div>

                {/* Title */}
                <h3 className="text-center font-bold text-gray-900 text-base mb-2 group-hover:text-amber-600 transition">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-center text-gray-500 text-xs leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default OrderSteps;