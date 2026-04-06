import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Home, ShoppingBag, Contact, Search, LogIn, ArrowRight } from "lucide-react";
import axios from "axios";
import { useCart } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext"; // Added AuthContext
import logo from "../assets/logo.svg";
import CheckoutModal from "./CheckoutModal";
import { User, LogOut } from "lucide-react"; // Match icons

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [allProducts, setAllProducts] = useState([]);
  const [filteredResults, setFilteredResults] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false); 
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false); 

  const { cartItems, removeFromCart, getTotalPrice } = useCart();
  const { user, logout } = React.useContext(AuthContext); // Injected User Context
  const navigate = useNavigate();

  const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const res = await axios.get(`${apiUrl}/api/products`);
        setAllProducts(res.data || []);
      } catch (err) {
        console.log("Error loading all products:", err);
      }
    };
    fetchAll();
  }, [apiUrl]);

  // Local search filter (no API needed)
  const handleSearch = (value) => {
    setQuery(value);

    if (!value.trim()) {
      setFilteredResults([]);
      return;
    }

    const term = value.toLowerCase();

    const matches = allProducts.filter((p) =>
      p.name.toLowerCase().includes(term),
    );

    setFilteredResults(matches);
    setShowDropdown(true);
  };

  const goToProduct = (id) => {
    navigate(`/product/${id}`);
    setQuery("");
    setShowDropdown(false);
    setIsOpen(false);
  };

  return (
    <>
      {/* TOP ANNOUNCEMENT BAR 📢 */}
      <div className="bg-gradient-to-r from-amber-600 to-amber-500 text-white text-xs py-2 font-bold tracking-wide shadow-md relative overflow-hidden z-50">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            duration: 15,
            ease: "linear",
          }}
          className="flex whitespace-nowrap w-max"
        >
          {/* First Half */}
          <div className="flex items-center gap-10 px-8">
            <span className="flex items-center gap-1 text-yellow-200">🔥 PREPAID OFFER: FLAT 10% OFF ON ONLINE PAYMENTS!</span>
            <span className="opacity-30">|</span>
            <span>🚚 FREE SHIPPING (PAN INDIA)</span>
            <span className="opacity-30">|</span>
            <span>🔒 CASH ON DELIVERY (INSPECT & PAY)</span>
          </div>
          {/* Second Half (Duplicate for seamless loop) */}
          <div className="flex items-center gap-10 px-8">
            <span className="flex items-center gap-1 text-yellow-200">🔥 PREPAID OFFER: FLAT 10% OFF ON ONLINE PAYMENTS!</span>
            <span className="opacity-30">|</span>
            <span>🚚 FREE SHIPPING (PAN INDIA)</span>
            <span className="opacity-30">|</span>
            <span>🔒 CASH ON DELIVERY (INSPECT & PAY)</span>
          </div>
        </motion.div>
      </div>

      {/* TOP NAV */}
      <motion.nav
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm px-6 py-3.5 flex items-center justify-between"
      >
        {/* LOGO */}
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} className="h-10 w-10" />
          <span className="text-2xl font-bold text-gray-900 tracking-wide">
            PRIME WATCH
          </span>
        </Link>

        {/* DESKTOP NAV LINKS */}
        <div className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
          <Link to="/products" className="hover:text-amber-600 transition">
            Watches
          </Link>
          <Link to="/gadgets" className="hover:text-amber-600 transition">
            Gadgets
          </Link>
          <Link to="/contact" className="hover:text-amber-600 transition">
            Contact
          </Link>
        </div>

        {/* DESKTOP SEARCH & CART */}
        <div className="hidden md:flex items-center gap-5">
          <div className="relative w-64">
            <div className="relative">
              <input
                value={query}
                onChange={(e) => handleSearch(e.target.value)}
                onFocus={() => query.length > 0 && setShowDropdown(true)}
                type="text"
                placeholder="Search products..."
                className="w-full border text-black border-gray-300 rounded-full px-4 py-2 pl-11 shadow-sm focus:ring-2 focus:ring-amber-400 outline-none text-sm"
              />
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            </div>

            {/* RESULTS DROPDOWN */}
            <AnimatePresence>
              {showDropdown && filteredResults.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="absolute w-full bg-white border border-gray-200 mt-2 rounded-xl shadow-lg max-h-64 overflow-auto z-50"
                >
                  {filteredResults.map((item) => (
                    <div
                      key={item._id}
                      onClick={() => goToProduct(item._id)}
                      className="flex gap-3 p-3 hover:bg-gray-50 cursor-pointer items-center border-b border-gray-50/50"
                    >
                      <img
                        src={item.imageUrls?.[0]?.url?.startsWith("http") ? item.imageUrls[0].url : `${apiUrl}${item.imageUrls?.[0]?.url}`}
                        className="w-10 h-10 rounded-lg object-cover bg-gray-100"
                        onError={(e) => { e.target.src = "https://placehold.co/100x100?text=No+Image"; }}
                      />
                      <span className="text-gray-700 text-xs font-bold">{item.name}</span>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* User Profile / Login Desktop */}
          {user ? (
            <div className="flex items-center gap-3 border-r pr-4 border-gray-200/60">
              <Link to="/my-orders" className="text-xs font-black text-gray-800 hover:text-amber-500 flex items-center gap-1 transition-all" title="View My Orders">
                <User className="w-4 h-4 text-amber-500" /> {user.name.split(" ")[0]}
              </Link>
              <button onClick={logout} className="text-gray-400 hover:text-red-500 p-1 rounded-md transition duration-200" title="Sign Out">
                 <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <Link to="/login" className="text-gray-600 hover:text-amber-500 font-black text-xs flex items-center gap-1 border-r pr-4 border-gray-200/60">
              <User className="w-4 h-4" /> Login
            </Link>
          )}

          {/* Cart Icon on Desktop 🛒 */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative text-gray-700 hover:text-amber-600 transition p-2 hover:bg-gray-100 rounded-full"
          >
            <ShoppingBag className="w-6 h-6" />
            {cartItems.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center border-2 border-white">
                {cartItems.length}
              </span>
            )}
          </button>
        </div>

        {/* MOBILE ACTIONS (Cart + Menu) */}
        <div className="flex items-center gap-3 md:hidden">
          {/* Cart on Mobile 🛒 */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative text-gray-700 p-2 hover:bg-gray-100 rounded-lg border border-gray-200"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartItems.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {cartItems.length}
              </span>
            )}
          </button>

          {/* MOBILE MENU BUTTON */}
          <button
            className="bg-gray-100 border border-gray-300 rounded-lg p-2"
            onClick={() => setIsOpen(true)}
          >
            <Menu className="text-gray-700" />
          </button>
        </div>
      </motion.nav>

      {/* MOBILE SLIDE MENU */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            className="fixed top-0 right-0 w-80 h-screen bg-white shadow-2xl z-50 px-6 py-6"
          >
            <div className="flex justify-end">
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 bg-gray-100 rounded-lg border border-gray-300"
              >
                <X className="text-gray-700" />
              </button>
            </div>

            {/* MOBILE SEARCH */}
            <div className="mt-6">
              <div className="relative">
                <input
                  value={query}
                  onChange={(e) => handleSearch(e.target.value)}
                  type="text"
                  placeholder="Search..."
                  className="w-full border border-gray-300 rounded-full px-4 py-3 pl-12 shadow-sm focus:ring-2 focus:ring-amber-400 outline-none text-black"
                />
                <Search className="absolute left-4 top-3.5 text-gray-400" />
              </div>

              {/* MOBILE DROPDOWN */}
              {filteredResults.length > 0 && (
                <div className="bg-white border border-gray-200 rounded-xl shadow-md mt-2 max-h-60 overflow-auto">
                  {filteredResults.map((item) => (
                    <div
                      key={item._id}
                      onClick={() => goToProduct(item._id)}
                      className="flex items-center gap-3 p-3 hover:bg-gray-50 cursor-pointer border-b border-gray-50/50"
                    >
                      <img
                        src={item.imageUrls?.[0]?.url?.startsWith("http") ? item.imageUrls[0].url : `${apiUrl}${item.imageUrls?.[0]?.url}`}
                        className="w-12 h-12 rounded-lg object-cover bg-gray-50"
                        onError={(e) => { e.target.src = "https://placehold.co/100x100?text=No+Image"; }}
                      />
                      <span className="text-gray-800 text-sm font-bold">{item.name}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* LINKS */}
            <div className="mt-10 space-y-6 font-medium text-gray-800 text-lg flex flex-col items-center">
              <Link to="/" onClick={() => setIsOpen(false)}>
                Home
              </Link>
              <Link to="/products" onClick={() => setIsOpen(false)}>
                Watches
              </Link>
              <Link to="/gadgets" onClick={() => setIsOpen(false)}>
                Gadgets
              </Link>
              <Link to="/contact" onClick={() => setIsOpen(false)}>
                Contact
              </Link>

              {/* Mobile Auth Profile */}
              <div className="pt-6 border-t border-gray-100 w-full flex flex-col items-center gap-4">
                {user ? (
                  <>
                    <div className="flex items-center gap-1.5">
                      <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
                        <User className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-black text-gray-800">{user.name}</span>
                    </div>
                    <Link to="/my-orders" onClick={() => setIsOpen(false)} className="text-xs font-bold text-amber-600 flex items-center gap-1 hover:underline">
                      View My Orders <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <button onClick={() => { logout(); setIsOpen(false); }} className="text-xs font-bold text-red-500 hover:underline flex items-center gap-1">
                      <LogOut className="w-3.5 h-3.5" /> Log out
                    </button>
                  </>
                ) : (
                  <Link to="/login" onClick={() => setIsOpen(false)} className="bg-gradient-to-r from-amber-500 to-amber-600 text-white font-black text-sm p-3 rounded-2xl flex items-center justify-center gap-2 w-full shadow-lg shadow-amber-300/30">
                    <LogIn className="w-4 h-4" /> Sign In securely
                  </Link>
                )}
              </div>
            </div>

            <div className="absolute bottom-6 left-0 w-full text-center text-gray-400 text-sm">
              © {new Date().getFullYear()} Prime Watch
            </div>
          </motion.div>
        )}
        {isCartOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            className="fixed top-0 right-0 w-80 md:w-96 h-screen bg-white shadow-2xl z-50 px-6 py-6 flex flex-col"
          >
            <div className="flex justify-between items-center border-b pb-4">
              <h3 className="text-xl font-bold flex items-center gap-2 text-gray-900">
                <ShoppingBag className="text-amber-500" /> Your Cart
              </h3>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 bg-gray-100 rounded-lg border border-gray-100 hover:bg-gray-200"
              >
                <X className="text-gray-700 w-5 h-5" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-auto mt-4 space-y-4">
              {cartItems.length === 0 ? (
                <div className="text-center text-gray-400 mt-20">Your cart is empty.</div>
              ) : (
                cartItems.map((item) => (
                  <div key={item._id} className="flex justify-between items-center border-b pb-3 border-gray-100">
                    <div className="flex gap-3">
                      <img
                        src={item.imageUrls?.[0]?.url?.startsWith("http") ? item.imageUrls[0].url : `${apiUrl}${item.imageUrls?.[0]?.url || item.imageUrls?.[0]}`}
                        className="w-12 h-12 object-cover rounded-md bg-gray-50"
                        onError={(e) => { e.target.src = "https://placehold.co/100x100?text=No+Image"; }}
                      />
                      <div>
                        <h4 className="text-sm font-semibold text-gray-800 line-clamp-1">{item.name}</h4>
                        <p className="text-xs text-amber-600 font-bold mt-1">₹{item.price?.toLocaleString()}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => removeFromCart(item._id)}
                      className="text-red-400 hover:text-red-600 p-1 bg-white rounded-lg hover:bg-red-50 transition"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Total & Checkout */}
            {cartItems.length > 0 && (
              <div className="border-t pt-4">
                <div className="flex justify-between font-bold text-lg text-gray-900">
                  <span>Total:</span>
                  <span className="text-amber-600">₹{getTotalPrice()?.toLocaleString()}</span>
                </div>
                <button
                  onClick={() => {
                    setIsCheckoutOpen(true);
                  }}
                  className="w-full mt-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:opacity-90 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-sm transition"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </motion.div>
        )}
        <CheckoutModal 
          isOpen={isCheckoutOpen} 
          onClose={() => setIsCheckoutOpen(false)} 
          cartItems={cartItems} 
          total={getTotalPrice()} 
        />
      </AnimatePresence>
    </>
  );
};

export default Navbar;
