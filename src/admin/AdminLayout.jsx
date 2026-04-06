import React, { useEffect } from "react";
import { Helmet } from 'react-helmet-async';
import { Link, useNavigate, Outlet, useLocation } from "react-router-dom";
import { LayoutDashboard, ShoppingBag, PlusCircle, ShoppingCart, LogOut, Watch, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

const AdminLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin/login");
  };

  // Protect all admin routes inside this layout
  useEffect(() => {
    if (!localStorage.getItem("adminToken")) {
      navigate("/admin/login");
    }
  }, [navigate]);

  const menuItems = [
    { title: "Dashboard", path: "/admin/dashboard", icon: <LayoutDashboard className="w-5 h-5" /> },
    { title: "View Products", path: "/admin/products", icon: <ShoppingBag className="w-5 h-5" /> },
    { title: "Add Product", path: "/admin/add", icon: <PlusCircle className="w-5 h-5" /> },
    { title: "View Orders", path: "/admin/orders", icon: <ShoppingCart className="w-5 h-5" /> },
    { title: "Customer Leads", path: "/admin/leads", icon: <MessageCircle className="w-5 h-5" /> },
  ];

  return (
    <div className="flex h-screen bg-white">
      <Helmet>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      {/* Sidebar Panel */}
      <motion.aside 
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="w-64 bg-white border-r border-gray-100 flex flex-col justify-between py-6 px-4 shadow-sm"
      >
        <div>
          {/* Logo / Title area */}
          <div className="flex items-center gap-2 px-3 mb-8">
            <Watch className="w-7 h-7 text-amber-500 font-bold" />
            <span className="text-xl font-black bg-gradient-to-r from-amber-500 to-amber-600 bg-clip-text text-transparent">
              Prime Watch
            </span>
            <span className="text-xs bg-amber-50 text-amber-600 px-1.5 py-0.5 rounded font-bold">Admin</span>
          </div>

          <nav className="space-y-1">
            {menuItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-all ${
                    isActive
                      ? "bg-amber-500 text-white shadow-lg shadow-amber-300/20"
                      : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                  }`}
                >
                  {item.icon}
                  {item.title}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Logout area footer sidebar */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm text-red-500 hover:bg-red-50 hover:text-red-600 transition-all border border-transparent hover:border-red-100"
        >
          <LogOut className="w-5 h-5" strokeWidth={2.5} />
          Logout Panel
        </button>
      </motion.aside>

      {/* Main Workspace Frame */}
      <main className="flex-1 overflow-auto p-6 md:p-8">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
