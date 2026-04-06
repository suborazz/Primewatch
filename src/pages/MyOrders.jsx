import React, { useState, useEffect, useContext } from "react";
import { Helmet } from 'react-helmet-async';
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { ShoppingBag, ArrowRight, Clock, CheckCircle, Package } from "lucide-react";
import axios from "axios";
import { motion } from "framer-motion";

export default function MyOrders() {
  const { user } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem("userToken");
        const res = await axios.get(`${apiUrl}/api/orders/user/${user.id}`, {
          headers: { Authorization: token }
        });
        if (res.data.success) {
          setOrders(res.data.orders || []);
        }
      } catch (err) {
        console.error("Error fetching orders:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user, apiUrl, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50/40 py-10 px-4">
      <Helmet>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <div className="max-w-4xl mx-auto">
        
        <header className="mb-8">
          <h1 className="text-2xl font-black text-gray-900 flex items-center gap-2">
            <Package className="text-amber-500 w-6 h-6" /> My Purchase History
          </h1>
          <p className="text-xs text-gray-500 mt-1 font-bold">Track and view summaries of all your online purchases.</p>
        </header>

        {orders.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="bg-white rounded-3xl border border-gray-100 p-12 text-center shadow-lg shadow-gray-100/30 flex flex-col items-center justify-center"
          >
            <div className="w-16 h-16 rounded-3xl bg-amber-50 flex items-center justify-center text-amber-500 mb-4 border border-amber-100/40">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-black text-gray-900">No Orders Found Yet!</h3>
            <p className="text-gray-400 text-xs mt-1 max-w-sm leading-relaxed font-medium">You haven't placed any orders with this account dashboard yet.</p>
            <Link to="/products" className="bg-gradient-to-r from-amber-500 to-amber-600 text-white font-black py-2.5 px-6 rounded-xl text-sm shadow-md mt-6 hover:opacity-90">
               Start Shopping
            </Link>
          </motion.div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <motion.div 
                key={order._id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm shadow-gray-100/50 hover:shadow-md transition-all flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black text-amber-500 tracking-wider">
                      ORD-{order._id.toString().toUpperCase().slice(-8)}
                    </span>
                    <span className={`text-[10px] font-black px-2.5 py-1 rounded-full border ${
                      order.status === "Delivered" 
                        ? "bg-green-50 border-green-100 text-green-600" 
                        : "bg-amber-50 border-amber-100 text-amber-600"
                    }`}>
                      {order.status}
                    </span>
                  </div>
                  <p className="text-sm font-bold text-gray-800 mt-1.5 line-clamp-1">
                    {order.items?.length} Item(s) Purchased
                  </p>
                  <p className="text-[10px] text-gray-400 font-bold mt-0.5">
                    Placed on {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>

                <div className="flex items-center justify-between w-full md:w-auto md:gap-6 border-t md:border-t-0 pt-3 md:pt-0">
                  <div>
                    <p className="text-xs text-gray-400 font-bold">Total Amount</p>
                    <p className="text-base font-black text-gray-900">₹{order.totalAmount?.toLocaleString()}</p>
                  </div>
                  <Link 
                    to={`/order/track/${order._id}`}
                    className="flex items-center gap-1 text-sm font-black text-amber-600 hover:text-amber-700 transition"
                  >
                    Track <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
