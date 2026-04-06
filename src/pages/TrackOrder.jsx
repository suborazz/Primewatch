import React, { useState, useEffect } from "react";
import { Helmet } from 'react-helmet-async';
import { useParams, Link } from "react-router-dom";
import { CheckCircle, Clock, Truck, ShoppingBag, ArrowLeft } from "lucide-react";
import axios from "axios";
import { motion } from "framer-motion";

export default function TrackOrder() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await axios.get(`${apiUrl}/api/orders/${id}`);
        if (res.data.success) {
          setOrder(res.data.order);
        } else {
          setError("Order not found.");
        }
      } catch (err) {
        setError("Error fetching order details.");
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [id, apiUrl]);

  const statuses = ["Pending", "Dispatched", "Delivered"];
  const currentStatusIndex = order ? statuses.indexOf(order.status) : 0;

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500"></div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4">
        <p className="text-red-500 font-bold mb-4">{error || "Order not found"}</p>
        <Link to="/" className="text-amber-500 hover:underline flex items-center gap-1 font-bold">
          <ArrowLeft className="w-4 h-4" /> Go Back Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50/30 py-10 px-4">
      <Helmet>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <div className="max-w-3xl mx-auto">
        
        {/* Back navigation */}
        <Link to="/" className="inline-flex items-center gap-1 text-sm font-bold text-gray-500 hover:text-amber-500 mb-6 transition">
          <ArrowLeft className="w-4 h-4" /> Keep Shopping
        </Link>

        {/* Main Card */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }} 
          animate={{ opacity: 1, y: 0 }} 
          className="bg-white rounded-3xl border border-gray-100 shadow-xl shadow-gray-200/40 overflow-hidden"
        >
          {/* Header */}
          <div className="p-6 md:p-8 bg-gradient-to-r from-gray-900 to-gray-800 text-white flex justify-between items-center">
            <div>
              <p className="text-[10px] text-gray-400 font-bold tracking-widest uppercase">Unique Order ID</p>
              <h1 className="text-xl font-black text-amber-500 mt-0.5">ORD-{order._id.toString().toUpperCase().slice(-8)}</h1>
            </div>
            <div className="bg-amber-500/10 border border-amber-500/20 text-amber-500 text-xs font-black px-4 py-2 rounded-full">
              {order.status}
            </div>
          </div>

          <div className="p-6 md:p-8 space-y-8">
            {/* 🚦 Tracking Timeline Stepper */}
            <div>
              <h3 className="text-sm font-black text-gray-900 mb-6">Delivery Timeline</h3>
              <div className="flex items-center justify-between relative px-2">
                <div className="absolute top-4 left-6 right-6 h-0.5 bg-gray-100 z-0">
                  <div 
                    className="h-full bg-amber-500 transition-all duration-500" 
                    style={{ width: `${(currentStatusIndex / (statuses.length - 1)) * 100}%` }}
                  ></div>
                </div>

                {statuses.map((step, index) => {
                  const isCompleted = index <= currentStatusIndex;
                  const isCurrent = index === currentStatusIndex;

                  return (
                    <div key={step} className="flex flex-col items-center relative z-10">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center border font-bold text-xs transition-all ${
                        isCompleted 
                          ? "bg-amber-500 border-amber-500 text-white shadow-lg shadow-amber-300/30" 
                          : "bg-white border-gray-200 text-gray-400"
                      }`}>
                        {isCompleted ? <CheckCircle className="w-4 h-4" /> : index + 1}
                      </div>
                      <span className={`text-[10px] sm:text-xs font-black mt-2 ${
                        isCurrent ? "text-amber-600" : isCompleted ? "text-gray-800" : "text-gray-400"
                      }`}>
                        {step}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <hr className="border-gray-100" />

            <div className="grid md:grid-cols-2 gap-6">
              {/* Product Listing */}
              <div>
                <h3 className="text-xs font-black text-gray-400 tracking-widest uppercase mb-3">Ordered Items</h3>
                <div className="space-y-3 bg-gray-50/50 p-4 rounded-2xl border border-gray-100/60">
                  {order.items?.map((item, index) => (
                    <div key={index} className="flex justify-between items-center text-sm">
                      <div className="flex items-center gap-1.5">
                        <ShoppingBag className="w-4 h-4 text-amber-500" />
                        <span className="font-bold text-gray-800 line-clamp-1">{item.name}</span>
                      </div>
                      <span className="text-amber-600 font-extrabold">₹{item.price?.toLocaleString()}</span>
                    </div>
                  ))}
                  <div className="border-t border-gray-200 mt-3 pt-3 flex justify-between font-black text-gray-900">
                    <span>Grand Total:</span>
                    <span className="text-amber-500">₹{order.totalAmount?.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Delivery info address detail */}
              <div>
                <h3 className="text-xs font-black text-gray-400 tracking-widest uppercase mb-3">Delivery Information</h3>
                <div className="space-y-2 bg-gray-50/50 p-4 rounded-2xl border border-gray-100/60 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400 font-bold">Recipient:</span>
                    <span className="text-gray-800 font-black">{order.customer?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400 font-bold">WhatsApp:</span>
                    <span className="text-gray-800 font-black">{order.customer?.whatsapp}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400 font-bold">Pincode:</span>
                    <span className="text-gray-800 font-black">{order.customer?.pincode}</span>
                  </div>
                  <div className="flex flex-col mt-2 pt-2 border-t border-gray-100">
                    <span className="text-gray-400 font-bold text-xs">Address:</span>
                    <span className="text-gray-700 font-bold mt-0.5 leading-relaxed text-xs">{order.customer?.address}</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </motion.div>

      </div>
    </div>
  );
}
