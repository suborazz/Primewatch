import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import { Helmet } from 'react-helmet-async';
import { motion } from "framer-motion";
import { UserPlus } from "lucide-react";
import logo from "../assets/logo.svg";

export default function Register() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", password: "" });
  const [error, setError] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Front-end Explicit Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      return setError("Please provide a valid email address (e.g., test@gmail.com)");
    }

    const phoneRegex = /^\d{10}$/;
    const cleanPhone = formData.phone.replace(/\D/g, "");
    if (!phoneRegex.test(cleanPhone)) {
      return setError("Please provide a valid 10-digit phone number");
    }

    try {
      const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";
      const res = await axios.post(`${apiUrl}/api/auth/register`, {
        ...formData,
        phone: cleanPhone // send sanitized
      });
      if (res.data.success) {
        login(res.data.user, res.data.token);
        navigate("/");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <Helmet>
        <title>Register | PrimeWatch.in - Create Account</title>
        <meta name="description" content="Create a PrimeWatch.in account today to track orders, assemble carts, and access exclusive luxury watches datasets." />
        <meta name="keywords" content="register primewatch, create account, sign up watch store" />
      </Helmet>
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl shadow-gray-200/50 overflow-hidden flex flex-col md:flex-row border border-gray-100"
      >
        {/* Left: Branding Panel (Hidden on Mobile) */}
        <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 p-12 text-white flex-col justify-between relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,transparent_40%,white_100%)]"></div>
          <div className="relative z-10">
            <h3 className="text-2xl font-black tracking-widest text-amber-500">PRIME WATCH</h3>
            <p className="text-gray-400 text-[10px] font-bold tracking-widest mt-1 uppercase">Ultimate Luxury Experience</p>
          </div>

          <div className="relative z-10 flex flex-col items-center justify-center flex-1">
            <motion.img 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.9 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              src={logo} 
              className="h-28 w-28 object-contain brightness-0 invert drop-shadow-[0_0_20px_rgba(245,158,11,0.35)]"
            />
          </div>
          <div className="relative z-10">
            <p className="text-3xl font-extrabold leading-tight">Create your account context settings.</p>
            <p className="text-gray-400 text-xs mt-3 leading-relaxed">Sign up to securely access your carts timelines and checkouts without friction accurately datasets setups.</p>
          </div>
        </div>

        {/* Right: Form Panel */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center bg-white">
          <div className="mb-6">
            <h2 className="text-2xl font-black text-gray-900">Get Started</h2>
            <p className="text-xs font-bold text-gray-400 mt-1">Provide credentials to activate records catalogs.</p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-100 p-3 rounded-xl mb-4 text-center">
              <p className="text-xs text-red-500 font-bold">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-gray-500 block mb-1 ml-1">Full Name</label>
              <input 
                type="text" 
                name="name" 
                placeholder="John Doe" 
                className="w-full border border-gray-200 bg-gray-50/30 p-2.5 rounded-xl text-gray-900 font-bold text-sm outline-none focus:border-amber-500 focus:bg-white transition-all shadow-sm" 
                value={formData.name} 
                onChange={handleChange} 
                required 
              />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-500 block mb-1 ml-1">Email <span className="text-red-500">*</span></label>
              <input 
                type="email" 
                name="email" 
                placeholder="example@gmail.com" 
                className="w-full border border-gray-200 bg-gray-50/30 p-2.5 rounded-xl text-gray-900 font-bold text-sm outline-none focus:border-amber-500 focus:bg-white transition-all shadow-sm" 
                value={formData.email} 
                onChange={handleChange} 
                required
              />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-500 block mb-1 ml-1">Phone Number <span className="text-red-500">*</span></label>
              <input 
                type="text" 
                name="phone" 
                placeholder="98XXXXXXXX" 
                className="w-full border border-gray-200 bg-gray-50/30 p-2.5 rounded-xl text-gray-900 font-bold text-sm outline-none focus:border-amber-500 focus:bg-white transition-all shadow-sm" 
                value={formData.phone} 
                onChange={handleChange} 
                required
              />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-500 block mb-1 ml-1">Password</label>
              <input 
                type="password" 
                name="password" 
                placeholder="••••••••" 
                className="w-full border border-gray-200 bg-gray-50/30 p-2.5 rounded-xl text-gray-900 font-bold text-sm outline-none focus:border-amber-500 focus:bg-white transition-all shadow-sm" 
                value={formData.password} 
                onChange={handleChange} 
                required 
              />
            </div>

            <button type="submit" className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:opacity-95 text-white font-black py-3 rounded-xl flex items-center justify-center gap-1.5 shadow-lg shadow-amber-300/30 font-bold mt-2 transition-all">
              <UserPlus className="w-4 h-4" /> Create Account
            </button>
          </form>

          <p className="text-xs text-center text-gray-500 mt-6">
             Already a member? <Link to="/login" className="text-amber-500 font-bold hover:underline">Sign In</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
