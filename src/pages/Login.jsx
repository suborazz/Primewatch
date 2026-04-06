import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import { Helmet } from 'react-helmet-async';
import { motion } from "framer-motion";
import { LogIn } from "lucide-react";
import logo from "../assets/logo.svg";

export default function Login() {
  const [formData, setFormData] = useState({ identifier: "", password: "" });
  const [error, setError] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const { identifier, password } = formData;
    if (!identifier.trim() || !password) {
      return setError("Please enter your credentials");
    }

    // Smart validation
    if (identifier.includes("@")) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(identifier)) {
        return setError("Please provide a valid email format");
      }
    } else {
      const phoneRegex = /^\d{10}$/;
      // strip any spaces/dashes for comparison validation
      const cleanPhone = identifier.replace(/\D/g, "");
      if (!phoneRegex.test(cleanPhone)) {
        return setError("Invalid phone format (must be 10 digits)");
      }
    }

    try {
      const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";
      const res = await axios.post(`${apiUrl}/api/auth/login`, formData);
      if (res.data.success) {
        login(res.data.user, res.data.token);
        navigate("/");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <Helmet>
        <title>Login | PrimeWatch.in - Access Account</title>
        <meta name="description" content="Sign in to your PrimeWatch.in account to view orders, track shipping, and manage addresses safely." />
        <meta name="keywords" content="login primewatch, account access, track watch order" />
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
            <p className="text-3xl font-extrabold leading-tight">Secure Access & Exclusive Records.</p>
            <p className="text-gray-400 text-xs mt-3 leading-relaxed">Log in to view your orders timeline, manage your cart synchronise with premium nodes streams transparently.</p>
          </div>
        </div>

        {/* Right: Form Panel */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center bg-white">
          <div className="mb-8">
            <h2 className="text-2xl font-black text-gray-900">Welcome Back</h2>
            <p className="text-xs font-bold text-gray-400 mt-1">Enter your credentials to manage your dashboard.</p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-100 p-3 rounded-xl mb-4 text-center">
              <p className="text-xs text-red-500 font-bold">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="text-xs font-bold text-gray-500 block mb-1.5 ml-1">Email or Phone</label>
              <input 
                type="text" 
                name="identifier" 
                placeholder="example@gmail.com" 
                className="w-full border border-gray-200 bg-gray-50/30 p-3 rounded-xl text-gray-900 font-bold text-sm outline-none focus:border-amber-500 focus:bg-white transition-all shadow-sm" 
                value={formData.identifier} 
                onChange={handleChange} 
                required 
              />
            </div>
            <div>
              <div className="flex justify-between items-center mb-1.5 ml-1">
                <label className="text-xs font-bold text-gray-500 block">Password</label>
                <Link to="#" className="text-[10px] font-bold text-amber-500 hover:underline">Forgot?</Link>
              </div>
              <input 
                type="password" 
                name="password" 
                placeholder="••••••••" 
                className="w-full border border-gray-200 bg-gray-50/30 p-3 rounded-xl text-gray-900 font-bold text-sm outline-none focus:border-amber-500 focus:bg-white transition-all shadow-sm" 
                value={formData.password} 
                onChange={handleChange} 
                required 
              />
            </div>

            <button type="submit" className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:opacity-95 text-white font-black py-3 rounded-xl flex items-center justify-center gap-1.5 shadow-lg shadow-amber-300/30 font-bold mt-2 transition-all">
              <LogIn className="w-4 h-4" /> Sign In
            </button>
          </form>

          <p className="text-xs text-center text-gray-500 mt-6">
             Don&apos;t have an account? <Link to="/register" className="text-amber-500 font-bold hover:underline">Create One</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
