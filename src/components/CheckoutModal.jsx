import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CreditCard, Truck, ShoppingBag, Loader, Lock, Check } from "lucide-react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

const CheckoutModal = ({ isOpen, onClose, cartItems, total }) => {
  const { user } = React.useContext(AuthContext); // Injected User Context
  const [info, setInfo] = useState({ name: "", whatsapp: "", address: "", pincode: "" });
  const [method, setMethod] = useState("prepaid"); // prepaid OR cod
  const [loading, setLoading] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(null); // Success screen

  const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";

  // Load Razorpay SDK Script 📜
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
    
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const handleChange = (e) => {
    setInfo({ ...info, [e.target.name]: e.target.value });
  };

  const saveOrderToDB = async (paymentId = null) => {
    try {
      const res = await axios.post(`${apiUrl}/api/orders/create`, {
        customer: info,
        userId: user?.id, // Map ownership
        items: cartItems.map(i => ({ product: i._id, name: i.name, price: i.price })),
        totalAmount: total,
        paymentMethod: method,
        paymentId
      });
      if (res.data.success) {
        setOrderSuccess(res.data.order);
        return res.data.order;
      }
    } catch (err) {
      console.error("Failed to save order in DB:", err);
    }
  };

  const handleRazorpayPayment = async () => {
    setLoading(true);
    try {
      // 1. Create Order in Backend 💸
      const res = await axios.post(`${apiUrl}/api/payment/create-order`, {
        amount: total,
      });

      if (!res.data.success) throw new Error("Backend order failed");
      const { order } = res.data;

      // 2. Open Razorpay Checkouts Layout 🛠️
      const options = {
        key: "rzp_live_SSc7qjHqeY81eF", // Updated with live credentials
        amount: order.amount,
        currency: order.currency,
        name: "Prime Watch",
        description: "Quality Inspection Order",
        order_id: order.id,
        handler: async (response) => {
          // 3. Verify Payment
          try {
            const verifyRes = await axios.post(`${apiUrl}/api/payment/verify-payment`, {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });

            if (verifyRes.data.success) {
              await saveOrderToDB(response.razorpay_payment_id);
              alert("Payment Successful! Items order finalized.");
              onClose();
            } else {
              alert("Signature invalid. Verification crashed.");
            }
          } catch (err) {
            alert("Payment signature crashed verification.");
          }
        },
        prefill: {
          name: info.name,
          contact: info.whatsapp,
        },
        theme: { color: "#D97706" }, // Amber 600
      };

      const rzp = new window.Razorpay(options);
      rzp.open();

    } catch (error) {
      console.error(error);
      alert("Error generating Razorpay Order ID. Verify backend connection.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (method === "cod") {
      await saveOrderToDB(); // Save to database first
      
      // Standard WhatsApp order redirect summary
      const summary = `*New COD order order request*%0A` +
                      `Name: ${info.name}%0A` +
                      `WhatsApp: ${info.whatsapp}%0A` +
                      `Address: ${info.address}%0A` +
                      `Pincode: ${info.pincode}%0A%0A` +
                      `*Items Details:*%0A` +
                      `${cartItems.map(i => `- ${i.name} (₹${i.price})`).join('%0A')}%0A%0A` +
                      `*Grand Total: ₹${total}*`;
                      
      window.open(`https://wa.me/918102761121?text=${summary}`, "_blank");
      onClose();
    } else {
      // Execute Razorpay Flow
      handleRazorpayPayment();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-white/95 backdrop-blur-xl border border-gray-100 rounded-3xl w-full max-w-lg shadow-2xl relative z-10 p-6 overflow-auto max-h-[90vh]"
          >
            {orderSuccess ? (
              <div className="flex flex-col items-center justify-center py-6 text-center">
                <div className="w-14 h-14 rounded-full bg-green-50 flex items-center justify-center text-green-600 mb-4 animate-bounce border border-green-100/50">
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black text-gray-900">Order Placed Successfully!</h3>
                <p className="text-gray-400 text-xs mt-1 max-w-xs leading-relaxed">Your order record was saved. Track delivery timeline updates transparently.</p>

                <div className="bg-gray-50/80 border border-gray-100 p-4 rounded-xl w-full mt-6 text-left">
                  <p className="text-gray-400 font-bold text-[10px] tracking-widest uppercase">Tracking ID</p>
                  <p className="text-amber-500 font-black text-sm mt-0.5">ORD-{orderSuccess._id.toString().toUpperCase().slice(-8)}</p>
                </div>

                <Link 
                  to={`/order/track/${orderSuccess._id}`} 
                  onClick={onClose} 
                  className="bg-gradient-to-r from-amber-500 to-amber-600 text-white font-black py-3 px-6 rounded-xl flex items-center gap-1.5 shadow-lg shadow-amber-300/30 mt-6 w-full justify-center text-sm"
                >
                   Track My Order Now
                </Link>
                
                <button onClick={onClose} className="text-xs font-bold text-gray-400 hover:text-gray-600 mt-4">
                  Close Overlay
                </button>
              </div>
            ) : (
              <>
                {/* Header */}
                <div className="flex justify-between items-center border-b pb-4 mb-5">
                  <h3 className="text-xl font-extrabold text-gray-900 flex items-center gap-2">
                    <ShoppingBag className="text-amber-500" /> Checkout Details
                  </h3>
                  <button 
                    onClick={onClose} 
                    className="p-1.5 hover:bg-gray-100 rounded-lg border border-gray-100 transition"
                  >
                    <X className="w-5 h-5 text-gray-500" />
                  </button>
                </div>

                {!user ? (
                  <div className="flex flex-col items-center justify-center py-8 text-center">
                    <div className="w-14 h-14 rounded-3xl bg-amber-50 flex items-center justify-center text-amber-500 mb-4 animate-pulse border border-amber-100">
                      <Lock className="w-6 h-6" />
                    </div>
                    <h4 className="text-lg font-black text-gray-900">Sign In to Continue</h4>
                    <p className="text-gray-400 text-xs mt-1 max-w-xs leading-relaxed font-medium">Placing orders requires absolute identity validation. Please login or Create account before proceeding.</p>

                    <Link 
                      to="/login" 
                      onClick={onClose} 
                      className="bg-gradient-to-r from-amber-500 to-amber-600 text-white font-black py-3 px-6 rounded-xl flex items-center gap-1.5 shadow-lg shadow-amber-300/30 font-bold mt-5 w-full justify-center text-sm"
                    >
                       Continue to Login 
                    </Link>

                    <p className="text-xs text-gray-500 mt-4 font-medium">
                      New here? <Link to="/register" onClick={onClose} className="text-amber-500 font-bold hover:underline">Create Account</Link>
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-bold text-gray-500 mb-1 block">Full Name</label>
                        <input 
                          name="name" value={info.name} onChange={handleChange} required
                          placeholder="John Doe"
                          className="w-full bg-gray-50 border border-gray-100 rounded-xl px-3 py-2 text-sm outline-none focus:border-amber-500 text-gray-900 font-medium"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-gray-500 mb-1 block">WhatsApp No</label>
                        <input 
                          name="whatsapp" value={info.whatsapp} onChange={handleChange} required
                          placeholder="+91 XXXXX XXXXX"
                          className="w-full bg-gray-50 border border-gray-100 rounded-xl px-3 py-2 text-sm outline-none focus:border-amber-500 text-gray-900 font-medium"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-gray-500 mb-1 block">Delivery Address</label>
                      <textarea 
                        name="address" value={info.address} onChange={handleChange} required
                        placeholder="Street No, Area, Landmark"
                        rows="2"
                        className="w-full bg-gray-50 border border-gray-100 rounded-xl px-3 py-2 text-sm outline-none focus:border-amber-500 resize-none text-gray-900 font-medium"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-gray-500 mb-1 block">Pincode</label>
                      <input 
                        name="pincode" value={info.pincode} onChange={handleChange} required
                        placeholder="110001"
                        className="w-full bg-gray-50 border border-gray-100 rounded-xl px-3 py-2 text-sm outline-none focus:border-amber-500 text-gray-900 font-medium"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-gray-500 mb-2 block">Choose Payment Method</label>
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={() => setMethod("prepaid")}
                          className={`flex items-center justify-center gap-2 p-3 rounded-xl border font-bold text-sm transition-all ${
                            method === "prepaid" 
                              ? "border-amber-500 bg-amber-50/50 text-amber-600 shadow-sm" 
                              : "border-gray-100 bg-gray-50 text-gray-600"
                          }`}
                        >
                          <CreditCard className="w-4 h-4" /> RazorPay
                        </button>
                        <button
                          type="button"
                          onClick={() => setMethod("cod")}
                          className={`flex items-center justify-center gap-2 p-3 rounded-xl border font-bold text-sm transition-all ${
                            method === "cod" 
                              ? "border-amber-500 bg-amber-50/50 text-amber-600 shadow-sm" 
                              : "border-gray-100 bg-gray-50 text-gray-600"
                          }`}
                        >
                          <Truck className="w-4 h-4" /> COD
                        </button>
                      </div>
                    </div>

                    <div className="bg-amber-50/40 rounded-xl p-3 border border-amber-100">
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-600 font-medium">Order Total:</span>
                        <span className="text-base font-black text-amber-600">₹{total?.toLocaleString()}</span>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-white font-black py-3 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 shadow-lg shadow-amber-500/10 disabled:opacity-50"
                    >
                      {loading ? <Loader className="animate-spin w-4 h-4" /> : "Verify and Submit Order"}
                    </button>
                  </form>
                )}
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CheckoutModal;
