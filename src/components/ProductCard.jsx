import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
const ProductCard = ({ product }) => {
  const mainImage = product.imageUrls?.[0]?.url;

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 200 }}
      className="group bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
    >
      <Link
        to={`/product/${product._id}`}
        className="flex md:flex-col"
      >

        {/* IMAGE */}
        <div className="relative w-36 h-36 md:w-full md:h-64 flex-shrink-0 overflow-hidden">

          <img
            src={`https://786.sanikabag.com${mainImage}`}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          />

          {/* Wishlist Button */}
          <button className="absolute top-3 right-3 bg-white/90 backdrop-blur p-2 rounded-full shadow hover:bg-white transition">
            <Heart/>
          </button>

          {/* Badge */}
          {(product.badge || product.isNew || product.bestSeller) && (
            <span className="absolute top-3 left-3 text-xs bg-amber-500 text-white px-2 py-1 rounded-full">
              {product.badge ||
                (product.isNew ? "New" : "Best Seller")}
            </span>
          )}
        </div>

        {/* CONTENT */}
        <div className="flex flex-col justify-between p-4 flex-1">

          {/* Name */}
          <h2 className="font-bold text-gray-900 text-sm md:text-base line-clamp-1">
            {product.name}
          </h2>

          {/* Bottom */}
          <div className="flex items-center justify-between mt-4">

            {/* Price */}
            <span className="text-base font-black text-amber-600">
              ₹{product.price}
            </span>

          </div>

        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;