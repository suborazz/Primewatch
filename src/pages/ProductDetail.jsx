import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from "framer-motion";
import {
  FaWhatsapp,
  FaFacebookF,
  FaTwitter,
  FaCopy,
  FaRupeeSign,
  FaStar,
  FaTruck,
  FaShareAlt,
  FaHeart,
  FaShoppingBag,
} from "react-icons/fa";
import { useCart } from "../context/CartContext";

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [mainImage, setMainImage] = useState("");
  const [copied, setCopied] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const [activeTab, setActiveTab] = useState("description");

  const staticReviews = [
    { name: "Rohit Sharma", rating: 5, comment: "Value for money! Case quality is top-notch back weight feels exact original.", date: "1 week ago" },
    { name: "Amit Patel", rating: 4, comment: "Looks identical to original frame. Inspect-&-Pay COD makes it very secure triggers.", date: "2 weeks ago" },
    { name: "Suresh Gupta", rating: 5, comment: "Extremely satisfied setup. Inspection and payment accurately speed flawlessly properly.", date: "4 days ago" },
    { name: "Rahul Verma", rating: 5, comment: "Bezel alignment and date cyclops correctly aligned. Automatic movement triggers heavy builds.", date: "1 month ago" },
    { name: "Anil Singh", rating: 5, comment: "Authentic design frame. Heavy deployment locks accurate securely satisfying layouts.", date: "3 days ago" },
    { name: "Sneha Reddy", rating: 4, comment: "Superb details finishing. Sapphire dial does not scratch easily correctly tested.", date: "2 months ago" },
    { name: "Manish Kumar", rating: 5, comment: "Fully recommended identical master copy correctly synchronized properly.", date: "1 week ago" }
  ];

  const fetchProduct = async () => {
    try {
      const res = await axios.get(
        `https://786.sanikabag.com/api/products/${id}`
      );
      const fetchedProduct = res.data;
      setProduct(fetchedProduct);
      const first =
        fetchedProduct.imageUrls?.[0]?.url ||
        fetchedProduct.imageUrls?.[0] ||
        "";
      setMainImage(first);
    } catch (err) {
      console.error("Error fetching product:", err);
    }
  };

  useEffect(() => {
    fetchProduct();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleWhatsAppOrder = (paymentType) => {
    if (!product) return;
    const deliveryCharge = paymentType === "cod" ? 200 : 100;
    const message = `Hello, I want to order:
🕒 *${product.name}*
💰 Price: ₹${product.price}
🚚 Delivery Charge: ₹${deliveryCharge}
Payment Type: ${paymentType.toUpperCase()}
Product Link: ${window.location.href}`;
    const whatsappURL = `https://wa.me/918102761121?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappURL, "_blank");
  };

  const handleCopyLink = () => {
    navigator.clipboard
      .writeText(window.location.href)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
  };

  const handleAddToCart = () => {
    addToCart(product);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  if (!product) {
    return (
      <div className="flex justify-center items-center min-h-[60vh] bg-white py-12">
        <div className="animate-pulse flex flex-col items-center">
          <div className="bg-white rounded-xl w-64 h-64 mb-4 border border-gray-200" />
          <div className="bg-white rounded h-6 w-48 mb-2 border border-gray-200" />
          <div className="bg-white rounded h-4 w-32 border border-gray-200" />
        </div>
      </div>
    );
  }

  const shareUrl = window.location.href;

  return (
    <div className="min-h-screen bg-white text-gray-900 py-8 relative overflow-hidden">
      <Helmet>
        <title>{product.name} | Best Luxury Clone Watches India</title>
        <meta name="description" content={product.description?.substring(0, 150) || "Buy high quality clone watches in India."} />
        <meta name="keywords" content={`${product.name}, ${product.brand || ""}, clone watch, replica watch, luxury watch india, buy online`} />
        <meta property="og:title" content={`${product.name} | PrimeWatch.in`} />
        <meta property="og:description" content={product.description?.substring(0, 150)} />
        <meta property="og:image" content={product.imageUrls?.[0] ? `https://786.sanikabag.com${product.imageUrls[0].url || product.imageUrls[0]}` : "https://primewatch.in/images/social-preview.jpg"} />
        <meta property="og:url" content={window.location.href} />
        <meta name="twitter:title" content={product.name} />
        <meta name="twitter:description" content={product.description?.substring(0, 150)} />
        <meta name="twitter:image" content={product.imageUrls?.[0] ? `https://786.sanikabag.com${product.imageUrls[0].url || product.imageUrls[0]}` : "https://primewatch.in/images/social-preview.jpg"} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org/",
            "@type": "Product",
            "name": product.name,
            "description": product.description || "Premium detail description overview.",
            "image": [
              product.imageUrls?.[0] ? `https://786.sanikabag.com${product.imageUrls[0].url || product.imageUrls[0]}` : "https://primewatch.in/images/social-preview.jpg"
            ],
            "brand": {
              "@type": "Brand",
              "name": product.brand || "PrimeWatch"
            },
            "offers": {
              "@type": "Offer",
              "url": window.location.href,
              "priceCurrency": "INR",
              "price": product.price,
              "availability": "https://schema.org/InStock"
            }
          })}
        </script>
      </Helmet>
      {/* Subtle decorative floating shapes (light, gold) */}
      <div className="pointer-events-none fixed inset-0 z-0">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0.06 }}
            animate={{ opacity: [0.02, 0.08, 0.02] }}
            transition={{
              duration: 8 + (i % 5),
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute rounded-full bg-gradient-to-br from-yellow-200 to-amber-200 blur-2xl"
            style={{
              width: 80 + (i % 5) * 10,
              height: 80 + (i % 5) * 10,
              top: `${(i * 17) % 100}%`,
              left: `${(i * 13) % 100}%`,
            }}
          />
        ))}
      </div>

      <AnimatePresence>
        {showNotification && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-6 right-6 bg-emerald-600 text-white px-6 py-3 rounded-lg shadow-lg z-50 flex items-center gap-3"
          >
            <FaShoppingBag />
            <span>Added to cart successfully!</span>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto px-4 relative z-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* LEFT: Gallery */}
          <div className="w-full">
            <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
              <div className="relative">
                <motion.img
                  key={mainImage}
                  src={mainImage ? `https://786.sanikabag.com${mainImage}` : ""}
                  alt={product.name}
                  className="w-full h-[460px] md:h-[520px] object-contain bg-white p-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.45 }}
                />

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsLiked(!isLiked)}
                  className={`absolute top-4 right-4 p-2 rounded-full transition-shadow border ${isLiked
                      ? "bg-rose-500 border-rose-500 text-white shadow"
                      : "bg-white border-gray-200 text-gray-700 shadow-sm"
                    }`}
                  aria-label="Like product"
                >
                  <FaHeart />
                </motion.button>

                {/* Badge */}
                {(product.isNew || product.bestSeller) && (
                  <div className="absolute top-4 left-4 rounded-full px-3 py-1 text-sm font-semibold bg-gradient-to-r from-yellow-500 to-amber-600 text-white shadow">
                    {product.badge ||
                      (product.isNew
                        ? "New Arrival"
                        : product.bestSeller
                          ? "Best Seller"
                          : "")}
                  </div>
                )}
              </div>

              {/* Thumbnails */}
              <div className="px-4 py-4 border-t border-gray-100">
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {product.imageUrls?.map((imgObj, i) => {
                    const url = imgObj?.url || imgObj;
                    return (
                      <motion.div
                        key={i}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex-shrink-0 cursor-pointer"
                        onClick={() => setMainImage(url)}
                      >
                        <img
                          src={`https://786.sanikabag.com${url}`}
                          alt={`thumb-${i}`}
                          className={`w-20 h-20 object-cover rounded-xl border transition-all ${mainImage === url
                              ? "border-amber-400 shadow-md"
                              : "border-gray-200 hover:border-amber-300"
                            }`}
                        />
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Details */}
          <motion.div
            initial={{ x: 10, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.12 }}
            className="w-full"
          >
            <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6">
              <div className="mb-4">
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight">
                  {product.name}
                </h1>

                <div className="flex items-center gap-3 mt-3">
                  <div className="flex text-yellow-500 -ml-1">
                    <FaStar className="h-4 w-4" />
                    <FaStar className="h-4 w-4" />
                    <FaStar className="h-4 w-4" />
                    <FaStar className="h-4 w-4" />
                    <FaStar className="h-4 w-4 text-gray-300" />
                  </div>
                  <span className="text-sm text-gray-500">(124 reviews)</span>
                </div>

                {/* Price - prominent on desktop, visible on tablet & up */}
                <div className="mt-4">
                  <p className="text-3xl md:text-4xl font-extrabold text-gray-900 flex items-center gap-2">
                    <FaRupeeSign className="text-xl text-amber-500" />
                    <span>{product.price?.toLocaleString()}</span>
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    Inclusive of all taxes
                  </p>
                </div>
              </div>

              {/* Tabs */}
              <div className="mb-6">
                <div className="flex gap-2 overflow-auto">
                  <button
                    onClick={() => setActiveTab("description")}
                    className={`py-2 px-4 text-sm font-medium rounded-tl-xl rounded-bl-xl ${activeTab === "description"
                        ? "text-amber-600 border-b-2 border-amber-500"
                        : "text-gray-600 hover:text-amber-500"
                      }`}
                  >
                    Description
                  </button>
                  <button
                    onClick={() => setActiveTab("specifications")}
                    className={`py-2 px-4 text-sm font-medium ${activeTab === "specifications"
                        ? "text-amber-600 border-b-2 border-amber-500"
                        : "text-gray-600 hover:text-amber-500"
                      }`}
                  >
                    Specifications
                  </button>
                  <button
                    onClick={() => setActiveTab("features")}
                    className={`py-2 px-4 text-sm font-medium rounded-tr-xl rounded-br-xl ${activeTab === "features"
                        ? "text-amber-600 border-b-2 border-amber-500"
                        : "text-gray-600 hover:text-amber-500"
                      }`}
                  >
                    Features
                  </button>
                </div>

                <div className="mt-4 text-gray-700">
                  {activeTab === "description" && (
                    <p className="text-gray-700 leading-relaxed">
                      {product.description}
                    </p>
                  )}

                  {activeTab === "specifications" && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-gray-700">
                      {(() => {
                        const type = product.productType || "watch"; // default for old products

                        return (
                          <>
                            {/* BRAND (always visible) */}
                            {product.brand && (
                              <div>
                                <strong className="text-gray-500">
                                  Brand:
                                </strong>
                                <div>{product.brand}</div>
                              </div>
                            )}

                            {/* FOR (watch only) */}
                            {type === "watch" && product.forWhom && (
                              <div>
                                <strong className="text-gray-500">For:</strong>
                                <div>{product.forWhom}</div>
                              </div>
                            )}

                            {/* QUALITY (always) */}
                            {product.quality && (
                              <div>
                                <strong className="text-gray-500">
                                  Quality:
                                </strong>
                                <div>{product.quality}</div>
                              </div>
                            )}

                            {/* MODEL (always) */}
                            {product.model && (
                              <div>
                                <strong className="text-gray-500">
                                  Model:
                                </strong>
                                <div>{product.model}</div>
                              </div>
                            )}

                            {/* WEIGHT (watch only) */}
                            {type === "watch" && product.weight && (
                              <div>
                                <strong className="text-gray-500">
                                  Weight:
                                </strong>
                                <div>{product.weight}</div>
                              </div>
                            )}

                            {/* CASE SIZE (watch only) */}
                            {type === "watch" && product.caseSize && (
                              <div>
                                <strong className="text-gray-500">
                                  Case Size:
                                </strong>
                                <div>{product.caseSize}</div>
                              </div>
                            )}

                            {/* MOVEMENT (watch only) */}
                            {type === "watch" && product.movement && (
                              <div>
                                <strong className="text-gray-500">
                                  Movement:
                                </strong>
                                <div>{product.movement}</div>
                              </div>
                            )}

                            {/* GLASS (watch only) */}
                            {type === "watch" && product.glass && (
                              <div>
                                <strong className="text-gray-500">
                                  Glass Type:
                                </strong>
                                <div>{product.glass}</div>
                              </div>
                            )}

                            {/* BEcomponent */}
                            {type === "watch" && product.bezel && (
                              <div>
                                <strong className="text-gray-500">
                                  Bezel:
                                </strong>
                                <div>{product.bezel}</div>
                              </div>
                            )}

                            {/* PACKAGING */}
                            {product.packaging?.basicBoxFree && (
                              <div>
                                <strong className="text-gray-500">
                                  Packaging:
                                </strong>
                                <div>Basic box included</div>
                              </div>
                            )}

                            {product.packaging?.originalAvailable && (
                              <div>
                                <strong className="text-gray-500">
                                  Original Box:
                                </strong>
                                <div>
                                  ₹{product.packaging.extraCharge} extra
                                </div>
                              </div>
                            )}

                            {/* COD */}
                            {product.codAvailable && (
                              <div>
                                <strong className="text-gray-500">COD:</strong>
                                <div>Available</div>
                              </div>
                            )}
                          </>
                        );
                      })()}
                    </div>
                  )}

                  {activeTab === "features" && (
                    <ul className="list-disc pl-5 text-gray-700 space-y-2">
                      {product.features?.map((f, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="text-amber-400 mt-0.5">•</span>
                          <span>{f}</span>
                        </li>
                      )) || (
                          <li className="text-gray-500">No features listed.</li>
                        )}
                    </ul>
                  )}
                </div>
              </div>

              {/* Trust Assurance Badge 🛡️ */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mb-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-100 flex items-center gap-3 shadow-sm"
              >
                <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 text-xl border border-green-200">
                  <FaShoppingBag />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900">Product Authenticity Check Verified</h4>
                  <p className="text-xs text-gray-600 mt-0.5">Premium 1:1 Quality Replica - Standard automatic movement sweep verified.</p>
                </div>
              </motion.div>

              {/* Delivery Options */}
              <div className="mb-6 p-4 bg-gradient-to-r from-yellow-50 to-amber-50 rounded-xl border border-gray-100">
                <h3 className="font-semibold text-gray-900 flex items-center gap-2 mb-3">
                  <FaTruck className="text-amber-500" /> Delivery Options
                </h3>

                <div className="flex flex-col sm:flex-row gap-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleWhatsAppOrder("cod")}
                    className="flex-1 px-4 py-3 rounded-lg bg-white border border-amber-100 text-amber-700 shadow-sm text-left"
                  >
                    <div className="text-sm font-semibold">
                      Cash on Delivery
                    </div>
                    <div className="text-xs text-gray-500">₹200 Advance</div>
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleWhatsAppOrder("prepaid")}
                    className="flex-1 px-4 py-3 rounded-lg bg-white border border-sky-100 text-sky-700 shadow-sm text-left"
                  >
                    <div className="text-sm font-semibold">Prepaid</div>
                    <div className="text-xs text-gray-500">₹100 Advance</div>
                  </motion.button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleWhatsAppOrder("cod")}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-amber-500 text-white font-semibold shadow-md"
                >
                  <FaWhatsapp />
                  <span>Buy Now</span>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleAddToCart}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-800 shadow-sm"
                >
                  <FaShoppingBag />
                  <span>Add to Cart</span>
                </motion.button>
              </div>

              {/* Share Section */}
              <div className="mt-6 pt-6 border-t border-gray-100">
                <h4 className="text-lg font-semibold text-gray-900 flex items-center gap-3 mb-3">
                  <FaShareAlt className="text-amber-500" /> Share this product
                </h4>

                <div className="flex flex-wrap gap-3">
                  <motion.a
                    whileHover={{ y: -4 }}
                    href={`https://wa.me/?text=${encodeURIComponent(shareUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600 hover:bg-green-100"
                    aria-label="Share on WhatsApp"
                  >
                    <FaWhatsapp />
                  </motion.a>

                  <motion.a
                    whileHover={{ y: -4 }}
                    href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 hover:bg-blue-100"
                    aria-label="Share on Facebook"
                  >
                    <FaFacebookF />
                  </motion.a>

                  <motion.a
                    whileHover={{ y: -4 }}
                    href={`https://twitter.com/intent/tweet?url=${shareUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-sky-50 flex items-center justify-center text-sky-600 hover:bg-sky-100"
                    aria-label="Share on Twitter"
                  >
                    <FaTwitter />
                  </motion.a>

                  <motion.button
                    whileHover={{ y: -4 }}
                    onClick={handleCopyLink}
                    className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-gray-600 hover:bg-gray-100"
                    aria-label="Copy link"
                  >
                    <FaCopy />
                  </motion.button>
                </div>

                {copied && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-green-600 mt-3 text-sm"
                  >
                    Link copied to clipboard!
                  </motion.p>
                )}
              </div>
            </div>
          </motion.div>
        </div>

        {/* ===================== REVIEWS SECTION 🌟 ===================== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-16 bg-white/80 backdrop-blur-xl border border-gray-100 rounded-3xl p-6 md:p-10 shadow-2xl"
        >
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b pb-6 border-gray-100 mb-8">
            <div>
              <h2 className="text-2xl font-black text-gray-900 flex items-center gap-2">
                <span className="text-amber-500">★</span> Customer Reviews
              </h2>
              <p className="text-sm text-gray-400 font-medium mt-0.5">Highly Rated by 124+ Indian Buyers</p>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="text-center">
                <span className="text-3xl font-black text-gray-900">4.8</span>
                <span className="text-sm font-bold text-gray-400">/ 5</span>
              </div>
              <div className="flex text-amber-500 text-lg">
                {[...Array(5)].map((_, i) => <span key={i}>★</span>)}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {staticReviews.map((rev, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -4 }}
                className="bg-gray-50/50 border border-gray-100/50 rounded-2xl p-5 hover:bg-white hover:shadow-xl transition-all duration-300"
              >
                <div className="flex justify-between items-center mb-3">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-600 font-extrabold text-sm">
                      {rev.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-sm font-extrabold text-gray-900">{rev.name}</h4>
                      <p className="text-[10px] text-gray-400 font-bold">{rev.date}</p>
                    </div>
                  </div>
                  
                  <div className="flex text-amber-500 text-xs">
                    {[...Array(rev.rating)].map((_, i) => <span key={i}>★</span>)}
                  </div>
                </div>

                <p className="text-gray-600 text-sm leading-relaxed">&quot;{rev.comment}&quot;</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default ProductDetail;
