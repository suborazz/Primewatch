import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { Watch, ShoppingBag } from "lucide-react";

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [brandCounts, setBrandCounts] = useState({});
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";
        const res = await axios.get(`${apiUrl}/api/products`);
        setProducts(res.data);
        setTotal(res.data.length);

        const brandStats = {};
        res.data.forEach((prod) => {
          const brand = prod.brand || "Unknown";
          brandStats[brand] = (brandStats[brand] || 0) + 1;
        });

        setBrandCounts(brandStats);
      } catch (err) {
        console.error("Error fetching products", err);
      }
    };

    fetchProducts();
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-6xl mx-auto"
    >
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text">
          Dashboard Overview
        </h1>
        <p className="text-sm font-bold text-gray-500 mt-1">Metrics, stat views, and quick product items overview.</p>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="group bg-white p-6 rounded-3xl border border-gray-100 shadow-md shadow-gray-100/50 flex items-center justify-between hover:-translate-y-1 hover:shadow-xl hover:border-amber-200 transition-all duration-300 cursor-pointer">
          <div>
            <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest">Total Watches</h3>
            <p className="text-4xl font-black text-gray-900 mt-2 transition-colors group-hover:text-amber-600 font-sans tracking-tight">{total}</p>
          </div>
          <div className="p-4 bg-amber-50 rounded-2xl text-amber-500 transition-all group-hover:bg-amber-100 group-hover:scale-105 shadow-sm shadow-amber-100/40">
            <Watch className="w-7 h-7" strokeWidth={2.5} />
          </div>
        </div>

        {Object.entries(brandCounts).map(([brand, count]) => (
          <div key={brand} className="group bg-white p-6 rounded-3xl border border-gray-100 shadow-md shadow-gray-100/50 flex items-center justify-between hover:-translate-y-1 hover:shadow-xl hover:border-blue-200 transition-all duration-300 cursor-pointer">
            <div>
              <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest">{brand}</h3>
              <p className="text-4xl font-black text-gray-900 mt-2 group-hover:text-blue-600 transition-colors font-sans tracking-tight">{count}</p>
            </div>
            <div className="p-4 bg-blue-50/50 text-blue-500 rounded-2xl group-hover:bg-blue-100 transition-all group-hover:scale-105 shadow-sm shadow-blue-100/30">
              <ShoppingBag className="w-7 h-7" />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default AdminDashboard;
