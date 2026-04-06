import React, { useState, useEffect } from "react";
import { Helmet } from 'react-helmet-async';
import axios from "axios";
import ProductCard from "../components/ProductCard";
import { motion, AnimatePresence } from "framer-motion";
import { FiFilter, FiX, FiArrowUp } from "react-icons/fi";

const GadgetPage = () => {
  // Gadget data only
  const [products, setProducts] = useState([]);

  // Filters
  const [query, setQuery] = useState("");
  const [brandFilter, setBrandFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [qualityFilter, setQualityFilter] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [activeSort, setActiveSort] = useState(null);

  // UI states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Pagination
  const [page, setPage] = useState(1);
  const productsPerPage = 12;

  // Mobile modals
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [isMobileSortOpen, setIsMobileSortOpen] = useState(false);

  const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";

  // Fetch products
  useEffect(() => {
    const fetchGadgets = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${apiUrl}/api/products?type=gadget`);
        setProducts(res.data || []);
        setError(false);
      } catch (err) {
        console.error("Failed to load gadgets:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchGadgets();
  }, [apiUrl]);

  // Unique filter options
  const brands = [...new Set(products.map((p) => p.brand).filter(Boolean))];
  const categories = [...new Set(products.map((p) => p.category).filter(Boolean))];
  const qualities = [...new Set(products.map((p) => p.quality).filter(Boolean))];

  // Apply search + filter logic
  const applyFilters = (list) => {
    const term = query.trim().toLowerCase();
    return list.filter((p) => {
      const nameMatch = term ? p.name.toLowerCase().includes(term) : true;
      const brandMatch = brandFilter ? p.brand === brandFilter : true;
      const categoryMatch = categoryFilter ? p.category === categoryFilter : true;
      const qualityMatch = qualityFilter ? p.quality === qualityFilter : true;

      const minMatch = minPrice ? p.price >= Number(minPrice) : true;
      const maxMatch = maxPrice ? p.price <= Number(maxPrice) : true;

      return nameMatch && brandMatch && categoryMatch && qualityMatch && minMatch && maxMatch;
    });
  };

  // Sorting logic
  const applySort = (list, sort) => {
    const copy = [...list];
    switch (sort) {
      case "price_high":
        return copy.sort((a, b) => b.price - a.price);
      case "price_low":
        return copy.sort((a, b) => a.price - b.price);
      case "newest":
        return copy.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      case "oldest":
        return copy.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
      default:
        return copy;
    }
  };

  // Combine filters and sorting
  const filtered = applyFilters(products);
  const sorted = activeSort ? applySort(filtered, activeSort) : filtered;

  // Pagination
  const totalPages = Math.max(1, Math.ceil(sorted.length / productsPerPage));

  useEffect(() => setPage(1), [
    query,
    brandFilter,
    categoryFilter,
    qualityFilter,
    minPrice,
    maxPrice,
    activeSort,
  ]);

  const paginated = sorted.slice((page - 1) * productsPerPage, page * productsPerPage);

  // Clear all filters
  const clearFilters = () => {
    setQuery("");
    setBrandFilter("");
    setCategoryFilter("");
    setQualityFilter("");
    setMinPrice("");
    setMaxPrice("");
    setActiveSort(null);
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Helmet>
        <title>Smart Gadgets & Accessories | PrimeWatch.in</title>
        <meta name="description" content="Shop premium smart gadgets, wireless earbuds, and accessories. High quality at affordable prices with fast shipping in India." />
        <meta name="keywords" content="smart gadgets, airpods clone, smartwatch replica, premium gadgets india, electronic accessories, buy gadgets online, noise canceling earbuds copy, apple watch clone, ultra smartwatch clone, high quality tech wear, gadgets cash on delivery" />
        <meta property="og:title" content="Smart Gadgets & Accessories | PrimeWatch.in" />
        <meta property="og:description" content="Explore top-quality smart accessories and gadgets. Order easily on WhatsApp." />
      </Helmet>
      <div className="max-w-7xl mx-auto px-4 py-8">

        {/* PAGE HEADER */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl md:text-3xl font-bold">Gadgets</h1>

          {/* SEARCH BAR (desktop) */}
          <div className="hidden sm:block bg-white border border-gray-200 rounded-full px-3 py-1 shadow-sm flex items-center">
            <input
              className="outline-none w-56 sm:w-80 px-2 py-1 text-sm"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search gadgets..."
            />
          </div>

          {/* Mobile filter/sort */}
          <div className="md:hidden flex gap-2">
            <button
              onClick={() => setIsMobileFilterOpen(true)}
              className="px-3 py-2 bg-white border border-gray-200 rounded-md shadow-sm flex items-center gap-2"
            >
              <FiFilter /> Filter
            </button>

            <button
              onClick={() => setIsMobileSortOpen(true)}
              className="px-3 py-2 bg-white border border-gray-200 rounded-md shadow-sm flex items-center gap-2"
            >
              <FiArrowUp /> Sort
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-5 gap-8">

          {/* LEFT FILTER SIDEBAR (desktop) */}
          <aside className="hidden md:block col-span-1 sticky top-6">
            <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">

              <div className="flex justify-between mb-4">
                <h3 className="font-semibold text-lg">Filters</h3>
                <button onClick={clearFilters} className="text-sm text-gray-500 hover:text-amber-600">
                  Clear
                </button>
              </div>

              <div className="space-y-4">

                {/* Search */}
                <input
                  className="w-full bg-white border border-gray-200 px-3 py-2 rounded-md text-sm"
                  placeholder="Search..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />

                {/* Brand */}
                <select
                  className="w-full bg-white border border-gray-200 px-3 py-2 rounded-md text-sm"
                  value={brandFilter}
                  onChange={(e) => setBrandFilter(e.target.value)}
                >
                  <option value="">All Brands</option>
                  {brands.map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                </select>

                {/* Category */}
                <select
                  className="w-full bg-white border border-gray-200 px-3 py-2 rounded-md text-sm"
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                >
                  <option value="">All Categories</option>
                  {categories.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>

                {/* Quality */}
                <select
                  className="w-full bg-white border border-gray-200 px-3 py-2 rounded-md text-sm"
                  value={qualityFilter}
                  onChange={(e) => setQualityFilter(e.target.value)}
                >
                  <option value="">All Qualities</option>
                  {qualities.map((q) => (
                    <option key={q}>{q}</option>
                  ))}
                </select>

                {/* PRICE RANGE */}
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="number"
                    placeholder="Min ₹"
                    className="bg-white border border-gray-200 px-3 py-2 rounded-md text-sm"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                  />
                  <input
                    type="number"
                    placeholder="Max ₹"
                    className="bg-white border border-gray-200 px-3 py-2 rounded-md text-sm"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                  />
                </div>

                {/* Sort */}
                <div>
                  <h4 className="text-sm font-medium mb-2">Sort By</h4>
                  <div className="space-y-2">
                    <button
                      onClick={() => setActiveSort("price_low")}
                      className={`w-full px-3 py-2 rounded-md text-left text-sm ${activeSort === "price_low"
                          ? "bg-amber-50 border border-amber-200"
                          : "bg-white border border-gray-200"
                        }`}
                    >
                      Price: Low to High
                    </button>
                    <button
                      onClick={() => setActiveSort("price_high")}
                      className={`w-full px-3 py-2 rounded-md text-left text-sm ${activeSort === "price_high"
                          ? "bg-amber-50 border border-amber-200"
                          : "bg-white border border-gray-200"
                        }`}
                    >
                      Price: High to Low
                    </button>
                    <button
                      onClick={() => setActiveSort("newest")}
                      className={`w-full px-3 py-2 rounded-md text-left text-sm ${activeSort === "newest"
                          ? "bg-amber-50 border border-amber-200"
                          : "bg-white border border-gray-200"
                        }`}
                    >
                      Newest
                    </button>
                    <button
                      onClick={() => setActiveSort("oldest")}
                      className={`w-full px-3 py-2 rounded-md text-left text-sm ${activeSort === "oldest"
                          ? "bg-amber-50 border border-amber-200"
                          : "bg-white border border-gray-200"
                        }`}
                    >
                      Oldest
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* RIGHT: PRODUCT GRID */}
          <section className="md:col-span-4">
            {loading ? (
              <div className="flex justify-center items-center h-72">
                <div className="animate-spin h-12 w-12 border-t-2 border-amber-500 rounded-full"></div>
              </div>
            ) : error ? (
              <div className="text-center py-20">
                <h3 className="text-xl font-semibold text-gray-600">Failed to load gadgets</h3>
              </div>
            ) : sorted.length === 0 ? (
              <div className="text-center py-20">
                <h3 className="text-xl font-semibold text-gray-600">No gadgets found</h3>
                <button
                  onClick={clearFilters}
                  className="mt-4 px-6 py-2 bg-amber-500 text-white rounded-full"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {paginated.map((p) => (
                    <motion.div
                      key={p._id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ProductCard product={p} />
                    </motion.div>
                  ))}
                </div>

                {/* Pagination */}
                <div className="flex justify-center items-center gap-4 mt-8">
                  <button
                    disabled={page === 1}
                    onClick={() => setPage(page - 1)}
                    className={`px-4 py-2 rounded-md ${page === 1
                        ? "bg-gray-100 text-gray-400"
                        : "bg-white border border-amber-200 text-amber-700"
                      }`}
                  >
                    ← Previous
                  </button>

                  <span className="text-sm text-gray-600">
                    Page <b>{page}</b> of <b>{totalPages}</b>
                  </span>

                  <button
                    disabled={page === totalPages}
                    onClick={() => setPage(page + 1)}
                    className={`px-4 py-2 rounded-md ${page === totalPages
                        ? "bg-gray-100 text-gray-400"
                        : "bg-white border border-amber-200 text-amber-700"
                      }`}
                  >
                    Next →
                  </button>
                </div>
              </>
            )}
          </section>
        </div>
      </div>

      {/* MOBILE FILTER MODAL */}
      <AnimatePresence>
        {isMobileFilterOpen && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            className="fixed inset-0 z-50 bg-white p-4 overflow-auto"
          >
            <div className="flex justify-between mb-4">
              <h3 className="text-lg font-semibold">Filters</h3>
              <button className="p-2 border border-gray-200 rounded-md" onClick={() => setIsMobileFilterOpen(false)}>
                <FiX />
              </button>
            </div>

            <div className="space-y-4">
              <input
                className="w-full border border-gray-200 rounded-md px-3 py-2"
                placeholder="Search gadgets..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />

              <select
                value={brandFilter}
                onChange={(e) => setBrandFilter(e.target.value)}
                className="w-full border border-gray-200 rounded-md px-3 py-2"
              >
                <option value="">All Brands</option>
                {brands.map((b) => <option key={b}>{b}</option>)}
              </select>

              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full border border-gray-200 rounded-md px-3 py-2"
              >
                <option value="">All Categories</option>
                {categories.map((c) => <option key={c}>{c}</option>)}
              </select>

              <select
                value={qualityFilter}
                onChange={(e) => setQualityFilter(e.target.value)}
                className="w-full border border-gray-200 rounded-md px-3 py-2"
              >
                <option value="">All Qualities</option>
                {qualities.map((q) => <option key={q}>{q}</option>)}
              </select>

              <div className="grid grid-cols-2 gap-3">
                <input
                  type="number"
                  placeholder="Min ₹"
                  className="border border-gray-200 rounded-md px-3 py-2"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                />
                <input
                  type="number"
                  placeholder="Max ₹"
                  className="border border-gray-200 rounded-md px-3 py-2"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-3 mt-4">
                <button onClick={clearFilters} className="border border-gray-200 py-3 rounded-md">
                  Clear
                </button>
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="bg-amber-500 text-white py-3 rounded-md"
                >
                  Apply
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MOBILE SORT MODAL */}
      <AnimatePresence>
        {isMobileSortOpen && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            className="fixed inset-0 z-50 bg-white p-4 overflow-auto"
          >
            <div className="flex justify-between mb-4">
              <h3 className="text-lg font-semibold">Sort By</h3>
              <button className="p-2 border border-gray-200 rounded-md" onClick={() => setIsMobileSortOpen(false)}>
                <FiX />
              </button>
            </div>

            <div className="space-y-3">
              <button className={`w-full p-3 rounded-md border ${activeSort === "price_low" ? "border-amber-300 bg-amber-50" : "border-gray-200"}`}
                onClick={() => { setActiveSort("price_low"); setIsMobileSortOpen(false); }}>
                Price: Low → High
              </button>

              <button className={`w-full p-3 rounded-md border ${activeSort === "price_high" ? "border-amber-300 bg-amber-50" : "border-gray-200"}`}
                onClick={() => { setActiveSort("price_high"); setIsMobileSortOpen(false); }}>
                Price: High → Low
              </button>

              <button className={`w-full p-3 rounded-md border ${activeSort === "newest" ? "border-amber-300 bg-amber-50" : "border-gray-200"}`}
                onClick={() => { setActiveSort("newest"); setIsMobileSortOpen(false); }}>
                Newest First
              </button>

              <button className={`w-full p-3 rounded-md border ${activeSort === "oldest" ? "border-amber-300 bg-amber-50" : "border-gray-200"}`}
                onClick={() => { setActiveSort("oldest"); setIsMobileSortOpen(false); }}>
                Oldest First
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default GadgetPage;
