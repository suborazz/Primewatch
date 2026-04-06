import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { ArrowLeft, Clock, CreditCard, Box, MapPin, MessageSquare } from "lucide-react";

const OrderList = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";

  useEffect(() => {
    if (!localStorage.getItem("adminToken")) {
      navigate("/admin/login");
    }
  }, [navigate]);

  const fetchOrders = async () => {
    try {
      const res = await axios.get(`${apiUrl}/api/orders`);
      if (res.data.success) {
        setOrders(res.data.orders);
      }
    } catch (err) {
      console.error("Error fetching orders:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (orderId, newStatus) => {
    try {
      const res = await axios.put(`${apiUrl}/api/orders/${orderId}/status`, {
        status: newStatus,
      });
      if (res.data.success) {
        setOrders((prev) =>
          prev.map((o) => (o._id === orderId ? { ...o, status: newStatus } : o))
        );
      }
    } catch (err) {
      alert("Failed to update status");
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Pending": return "bg-amber-50 text-amber-700 border-amber-100";
      case "Dispatched": return "bg-blue-50 text-blue-700 border-blue-100";
      case "Delivered": return "bg-green-50 text-green-700 border-green-100";
      case "Cancelled": return "bg-red-50 text-red-700 border-red-100";
      default: return "bg-gray-50 text-gray-700";
    }
  };

  if (loading) return <div className="p-8 text-center text-gray-400 font-bold">Loading Orders Catalog...</div>;

  return (
    <div className="w-full">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-black text-gray-900 bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text">📦 Manage Orders</h1>
          <p className="text-xs font-bold text-gray-400 mt-1">Review active submissions and dispatched rates streams.</p>
        </div>
        <Link to="/admin/dashboard" className="flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-gray-900 transition-colors">
          <ArrowLeft className="w-3.5 h-3.5" /> Dashboard
        </Link>
      </div>

      {orders.length === 0 ? (
        <div className="text-center text-gray-400 py-16 bg-white rounded-3xl border border-gray-100 shadow-sm">
          No orders placed yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {orders.map((order) => (
            <div 
              key={order._id} 
              className="bg-white rounded-3xl p-5 border border-gray-100 shadow-md shadow-gray-100/40 hover:shadow-xl hover:border-gray-200/60 transition-all duration-300"
            >
              <div className="flex justify-between items-start border-b pb-4 mb-4 border-gray-100">
                
                {/* Client Info */}
                <div>
                  <h3 className="font-extrabold text-gray-900 text-lg flex items-center gap-1.5">
                    {order.customer?.name}
                  </h3>
                  <div className="flex flex-col gap-0.5 mt-1">
                    <span className="text-gray-500 font-bold text-xs flex items-center gap-1">
                      <MessageSquare className="w-3 h-3" /> {order.customer?.whatsapp}
                    </span>
                    <span className="text-gray-400 font-medium text-xs flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> {order.customer?.pincode}
                    </span>
                  </div>
                </div>

                {/* Status controllers */}
                <div className="flex flex-col items-end gap-2">
                  <span className={`px-2.5 py-1 rounded-lg text-xs font-black border ${getStatusColor(order.status)}`}>
                    {order.status}
                  </span>
                  <select 
                    value={order.status} 
                    onChange={(e) => updateStatus(order._id, e.target.value)}
                    className="bg-gray-50/80 border border-gray-200 rounded-lg px-2 py-1 text-xs font-bold text-gray-700 outline-none cursor-pointer focus:border-gray-300"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Dispatched">Dispatched</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>
              </div>

              {/* Client Address meta row */}
              <div className="bg-gray-50/50 rounded-xl p-3 mb-4 border border-gray-100/60">
                <span className="text-[10px] font-black uppercase text-gray-400">Shipping Address</span>
                <p className="text-gray-600 text-xs font-bold mt-0.5 leading-relaxed">{order.customer?.address}</p>
              </div>

              {/* Items and Financial layout grid sets */}
              <div className="space-y-4">
                <div className="bg-gray-50/30 rounded-xl p-3 border border-gray-100/60">
                  <span className="text-[10px] font-black uppercase text-gray-400 block mb-2">Items Summary</span>
                  <div className="space-y-1.5">
                    {order.items?.map((i, index) => (
                      <div key={index} className="flex justify-between items-center text-xs">
                        <span className="text-gray-800 font-bold">{i.name}</span>
                        <span className="text-gray-500 font-black">₹{i.price?.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Financial Totals */}
                <div className="bg-amber-50/40 rounded-xl p-4 border border-amber-100/60 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center text-amber-700">
                      <CreditCard className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[10px] font-black uppercase text-gray-400">Payment</span>
                      <p className="text-xs font-extrabold text-amber-800 uppercase tracking-wide">{order.paymentMethod}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-black uppercase text-gray-400">Grand Total</span>
                    <p className="text-lg font-black text-amber-600">₹{order.totalAmount?.toLocaleString()}</p>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
};

export default OrderList;
