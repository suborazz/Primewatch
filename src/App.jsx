import React, { Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route, Outlet } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
const GadgetPage = lazy(() => import("./pages/GadgetPage"));
const NotFoundPage = lazy(() => import("./components/NotFoundPage"));
const ProductPage = lazy(() => import("./pages/ProductPage"));
const Contact = lazy(() => import("./pages/Contact"));
const TermsConditions = lazy(() => import("./pages/TermsConditions"));
const ReturnPolicy = lazy(() => import("./pages/ReturnPolicy"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));

const Home = lazy(() => import("./pages/Home"));
const ProductDetail = lazy(() => import("./pages/ProductDetail"));
const AdminLogin = lazy(() => import("./pages/AdminLogin"));
const AdminLayout = lazy(() => import("./admin/AdminLayout"));
const AdminDashboard = lazy(() => import("./admin/AdminDashboard"));
const AddProduct = lazy(() => import("./admin/AddProduct"));
const ProductList = lazy(() => import("./admin/ProductList"));
const EditProduct = lazy(() => import("./admin/EditProduct"));
const OrderList = lazy(() => import("./admin/OrderList"));
const LeadsList = lazy(() => import("./admin/LeadsList"));

const Register = lazy(() => import("./pages/Register"));
const Login = lazy(() => import("./pages/Login"));
const TrackOrder = lazy(() => import("./pages/TrackOrder"));
const MyOrders = lazy(() => import("./pages/MyOrders"));

const PublicLayout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
};

const App = () => {
  return (
    <CartProvider>
      <Router>
        <ScrollToTop />
        <Suspense fallback={<div className="p-4">Loading...</div>}>
          <Routes>
            {/* Public Layout Views */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/my-orders" element={<MyOrders />} />
              <Route path="/order/track/:id" element={<TrackOrder />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/products" element={<ProductPage />} />
              <Route path="/gadgets" element={<GadgetPage />} />
              <Route path="/return-policy" element={<ReturnPolicy />} />
              <Route path="/terms-of-service" element={<TermsConditions />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            </Route>

            {/* Standalone Routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="*" element={<NotFoundPage />} />

            {/* Admin Routes */}
            <Route element={<AdminLayout />}>
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/add" element={<AddProduct />} />
              <Route path="/admin/products" element={<ProductList />} />
              <Route path="/admin/edit/:id" element={<EditProduct />} />
              <Route path="/admin/orders" element={<OrderList />} />
              <Route path="/admin/leads" element={<LeadsList />} />
            </Route>
          </Routes>
        </Suspense>
      </Router>
    </CartProvider>
  );
};

export default App;
