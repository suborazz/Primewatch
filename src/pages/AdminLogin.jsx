import React, { useEffect, useState } from "react";
import { Helmet } from 'react-helmet-async';
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  // 🔐 Redirect if already logged in
  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (token) {
      navigate("/admin/dashboard");
    }
  }, [navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("https://786.sanikabag.com/api/admin/login", { email, password });
      localStorage.setItem("adminToken", res.data.token);
      setMsg("Login successful!");
      navigate("/admin/dashboard");
    } catch (err) {
      setMsg("Invalid email or password");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center text-black">
      <Helmet>
        <title>Admin Login | PrimeWatch.in</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <div className="max-w-md mx-auto p-6 mt-10 bg-white shadow-lg rounded-lg">
        <h2 className="text-2xl font-bold mb-4 text-center">Admin Login</h2>
        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full border p-2 rounded"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full border p-2 rounded"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button
            type="submit"
            className="w-full bg-black text-white py-2 rounded hover:bg-gray-800"
          >
            Login
          </button>
          {msg && (
            <p className="text-center mt-2 text-sm text-red-600">{msg}</p>
          )}
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
