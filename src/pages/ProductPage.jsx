import React, { useState, useEffect, useRef } from "react";
import { Helmet } from 'react-helmet-async';
import axios from "axios";
import ProductCard from "../components/ProductCard";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiFilter,
  FiX,
  FiArrowUp,
  FiArrowDown,
  FiCalendar,
} from "react-icons/fi";

const ProductPage = () => {
  // data
  const [products, setProducts] = useState([]);
  // filters & UI
  const [query, setQuery] = useState("");
  const [brandFilter, setBrandFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [qualityFilter, setQualityFilter] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [activeSort, setActiveSort] = useState(null);

  // pagination & loading
  const [page, setPage] = useState(1);
  const productsPerPage = 12;
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // mobile UI
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [isMobileSortOpen, setIsMobileSortOpen] = useState(false);

  const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";

  // data fetch
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${apiUrl}/api/products?type=watch`);
        setProducts(res.data || []);
        setError(false);
      } catch (err) {
        console.error("Failed to fetch products:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // derived filter sets
  const brands = [...new Set(products.map((p) => p.brand).filter(Boolean))];
  const categories = [
    ...new Set(products.map((p) => p.category).filter(Boolean)),
  ];
  const qualities = [
    ...new Set(products.map((p) => p.quality).filter(Boolean)),
  ];

  // local filter + sort pipeline
  const applyFilters = (list) => {
    const term = query.trim().toLowerCase();
    return list.filter((p) => {
      const nameMatch = term ? p.name.toLowerCase().includes(term) : true;
      const brandMatch = brandFilter ? p.brand === brandFilter : true;
      const categoryMatch = categoryFilter
        ? p.category === categoryFilter
        : true;
      const qualityMatch = qualityFilter ? p.quality === qualityFilter : true;
      const minMatch = minPrice ? p.price >= Number(minPrice) : true;
      const maxMatch = maxPrice ? p.price <= Number(maxPrice) : true;
      return (
        nameMatch &&
        brandMatch &&
        categoryMatch &&
        qualityMatch &&
        minMatch &&
        maxMatch
      );
    });
  };

  const applySort = (list, sort) => {
    const copy = [...list];
    switch (sort) {
      case "price_high":
        return copy.sort((a, b) => b.price - a.price);
      case "price_low":
        return copy.sort((a, b) => a.price - b.price);
      case "newest":
        return copy.sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
        );
      case "oldest":
        return copy.sort(
          (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
        );
      default:
        return copy;
    }
  };

  // recompute filtered & sorted whenever inputs change
  const filtered = applyFilters(products);
  const sorted = activeSort ? applySort(filtered, activeSort) : filtered;

  // pagination logic
  const totalPages = Math.max(1, Math.ceil(sorted.length / productsPerPage));
  useEffect(() => {
    // keep page in range if filters reduce number of pages
    if (page > totalPages) setPage(totalPages);
    // reset to page 1 on filter/sort change for better UX
    // we trigger page reset when user changes filters/sort by effect on those states
    // (make sure to not create infinite loop — handled by dependencies below)
    // we only reset when query/filters/sort change; separate logic handled below in effect
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [totalPages]);

  // reset page to 1 when filters or sort change
  useEffect(() => {
    setPage(1);
  }, [
    query,
    brandFilter,
    categoryFilter,
    qualityFilter,
    minPrice,
    maxPrice,
    activeSort,
  ]);

  const paginated = sorted.slice(
    (page - 1) * productsPerPage,
    page * productsPerPage,
  );

  // clear filters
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

  // pagination controls
  const handlePrev = () => {
    setPage((p) => Math.max(1, p - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const handleNext = () => {
    setPage((p) => Math.min(totalPages, p + 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Helmet>
        <title>Luxury Watches Collection | Best Replica Watches India</title>
        <meta name="description" content="Browse our exclusive collection of luxury clone watches and smart gadgets. Premium quality, best prices, and all-India delivery." />
        <meta name="keywords" content="luxury clone watches, replica watches India, first copy watches india, 7a quality watches, master copy watches online, rolex clone, omega replica, buy clone watches online, premium replica, shipping across india, cod available, audemars piguet clone, patek philippe replica, hublot first copy" />
        <meta property="og:title" content="Luxury Watches Collection | PrimeWatch.in" />
        <meta property="og:description" content="Explore premium replica watches with authentic designs. WhatsApp for exclusive deals." />
      </Helmet>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6 gap-4">
          <h1 className="text-2xl md:text-3xl font-bold">All Products</h1>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-full px-3 py-1 shadow-sm">
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products..."
                  className="outline-none w-56 sm:w-80 px-2 py-1 text-sm"
                />
                <button
                  onClick={() => {
                    /* optional: friendly focus behavior */
                  }}
                  className="text-amber-600 px-2 py-1 rounded-full hover:bg-amber-50"
                >
                  Search
                </button>
              </div>
            </div>

            {/* Sort dropdown (desktop) */}
            <div className="hidden md:block">
              <select
                className="bg-white border border-gray-200 rounded-md px-3 py-2 text-sm shadow-sm"
                value={activeSort || ""}
                onChange={(e) => setActiveSort(e.target.value || null)}
              >
                <option value="">Sort: Relevance</option>
                <option value="price_low">Price: Low to High</option>
                <option value="price_high">Price: High to Low</option>
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
              </select>
            </div>

            {/* Mobile filter/sort buttons */}
            <div className="md:hidden flex items-center gap-2">
              <button
                onClick={() => setIsMobileFilterOpen(true)}
                className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-md shadow-sm"
                aria-label="Open filters"
              >
                <FiFilter />
                <span className="text-sm">Filter</span>
              </button>
              <button
                onClick={() => setIsMobileSortOpen(true)}
                className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-md shadow-sm"
                aria-label="Open sort"
              >
                <FiArrowUp />
                <span className="text-sm">Sort</span>
              </button>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-5 gap-8">
          {/* LEFT: Filters - desktop only */}
          <motion.aside
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            className="hidden md:block md:col-span-1 sticky top-6 self-start"
          >
            <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-lg">Filters</h3>
                <button
                  onClick={clearFilters}
                  className="text-sm text-gray-500 hover:text-amber-600"
                >
                  Clear
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-600 mb-1">
                    Search
                  </label>
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Type to search..."
                    className="w-full bg-white border border-gray-200 px-3 py-2 rounded-md text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-600 mb-1">
                    Brand
                  </label>
                  <select
                    value={brandFilter}
                    onChange={(e) => setBrandFilter(e.target.value)}
                    className="w-full bg-white border border-gray-200 px-3 py-2 rounded-md text-sm"
                  >
                    <option value="">All Brands</option>
                    {brands.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-gray-600 mb-1">
                    Category
                  </label>
                  <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="w-full bg-white border border-gray-200 px-3 py-2 rounded-md text-sm"
                  >
                    <option value="">All Categories</option>
                    {categories.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-gray-600 mb-1">
                    Quality
                  </label>
                  <select
                    value={qualityFilter}
                    onChange={(e) => setQualityFilter(e.target.value)}
                    className="w-full bg-white border border-gray-200 px-3 py-2 rounded-md text-sm"
                  >
                    <option value="">All Qualities</option>
                    {qualities.map((q) => (
                      <option key={q} value={q}>
                        {q}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-sm text-gray-600 mb-1 block">
                      Min (₹)
                    </label>
                    <input
                      type="number"
                      value={minPrice}
                      onChange={(e) => setMinPrice(e.target.value)}
                      placeholder="0"
                      className="w-full bg-white border border-gray-200 px-3 py-2 rounded-md text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600 mb-1 block">
                      Max (₹)
                    </label>
                    <input
                      type="number"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                      placeholder="Any"
                      className="w-full bg-white border border-gray-200 px-3 py-2 rounded-md text-sm"
                    />
                  </div>
                </div>


              </div>
            </div>
          </motion.aside>

          {/* RIGHT: Products */}
          <section className="md:col-span-4">
            {loading ? (
              <div className="flex items-center justify-center h-72">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-amber-500" />
              </div>
            ) : error || products.length === 0 ? (
              <div className="text-center py-20">
                <div className="inline-flex items-center justify-center bg-white border border-gray-200 rounded-full p-6 shadow-sm">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-12 w-12 text-gray-300"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mt-4 text-gray-600">
                  No products available
                </h3>
                <p className="text-gray-500 mt-2">
                  We couldn't find any products in our collection
                </p>
              </div>
            ) : sorted.length === 0 ? (
              <div className="text-center py-20">
                <div className="inline-flex items-center justify-center bg-white border border-gray-200 rounded-full p-6 shadow-sm">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-12 w-12 text-gray-300"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mt-4 text-gray-600">
                  No matches found
                </h3>
                <p className="text-gray-500 mt-2">
                  Try adjusting filters or search
                </p>
                <button
                  onClick={clearFilters}
                  className="mt-4 px-6 py-2 bg-amber-500 text-white rounded-full"
                >
                  Clear All Filters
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
                      transition={{ duration: 0.18 }}
                    >
                      <ProductCard product={p} />
                    </motion.div>
                  ))}
                </div>

                {/* Pagination controls */}
                <div className="flex items-center justify-center gap-4 mt-8">
                  <button
                    onClick={handlePrev}
                    disabled={page === 1}
                    className={`px-4 py-2 rounded-md ${page === 1 ? "bg-gray-100 text-gray-400" : "bg-white border border-amber-200 text-amber-700 shadow-sm"}`}
                  >
                    ← Previous
                  </button>

                  <div className="text-sm text-gray-600">
                    Page <span className="font-semibold">{page}</span> of{" "}
                    <span className="font-semibold">{totalPages}</span>
                  </div>

                  <button
                    onClick={handleNext}
                    disabled={page === totalPages}
                    className={`px-4 py-2 rounded-md ${page === totalPages ? "bg-gray-100 text-gray-400" : "bg-white border border-amber-200 text-amber-700 shadow-sm"}`}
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
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ type: "spring", damping: 24 }}
            className="fixed inset-0 z-50 bg-white overflow-auto p-4"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Filters</h3>
              <button
                onClick={() => setIsMobileFilterOpen(false)}
                className="p-2 rounded-md border border-gray-200"
              >
                <FiX />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  Search
                </label>
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-full border border-gray-200 rounded-md px-3 py-2"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  Brand
                </label>
                <select
                  value={brandFilter}
                  onChange={(e) => setBrandFilter(e.target.value)}
                  className="w-full border border-gray-200 rounded-md px-3 py-2"
                >
                  <option value="">All Brands</option>
                  {brands.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  Category
                </label>
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="w-full border border-gray-200 rounded-md px-3 py-2"
                >
                  <option value="">All Categories</option>
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm text-gray-600 mb-1 block">
                    Min (₹)
                  </label>
                  <input
                    type="number"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    className="w-full border border-gray-200 rounded-md px-3 py-2"
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-600 mb-1 block">
                    Max (₹)
                  </label>
                  <input
                    type="number"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    className="w-full border border-gray-200 rounded-md px-3 py-2"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  Quality
                </label>
                <select
                  value={qualityFilter}
                  onChange={(e) => setQualityFilter(e.target.value)}
                  className="w-full border border-gray-200 rounded-md px-3 py-2"
                >
                  <option value="">All Qualities</option>
                  {qualities.map((q) => (
                    <option key={q} value={q}>
                      {q}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex gap-3 mt-4">
                <button
                  onClick={clearFilters}
                  className="flex-1 px-4 py-3 border border-gray-200 rounded-md"
                >
                  Clear
                </button>
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="flex-1 px-4 py-3 bg-amber-500 text-white rounded-md"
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
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ type: "spring", damping: 24 }}
            className="fixed inset-0 z-50 bg-white overflow-auto p-4"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Sort By</h3>
              <button
                onClick={() => setIsMobileSortOpen(false)}
                className="p-2 rounded-md border border-gray-200"
              >
                <FiX />
              </button>
            </div>

            <div className="space-y-3">
              <button
                onClick={() => {
                  setActiveSort("price_low");
                  setIsMobileSortOpen(false);
                }}
                className={`w-full text-left px-4 py-3 rounded-md ${activeSort === "price_low" ? "bg-amber-50 border border-amber-200" : "border border-gray-100 bg-white"}`}
              >
                Price: Low to High
              </button>
              <button
                onClick={() => {
                  setActiveSort("price_high");
                  setIsMobileSortOpen(false);
                }}
                className={`w-full text-left px-4 py-3 rounded-md ${activeSort === "price_high" ? "bg-amber-50 border border-amber-200" : "border border-gray-100 bg-white"}`}
              >
                Price: High to Low
              </button>
              <button
                onClick={() => {
                  setActiveSort("newest");
                  setIsMobileSortOpen(false);
                }}
                className={`w-full text-left px-4 py-3 rounded-md ${activeSort === "newest" ? "bg-amber-50 border border-amber-200" : "border border-gray-100 bg-white"}`}
              >
                Newest
              </button>
              <button
                onClick={() => {
                  setActiveSort("oldest");
                  setIsMobileSortOpen(false);
                }}
                className={`w-full text-left px-4 py-3 rounded-md ${activeSort === "oldest" ? "bg-amber-50 border border-amber-200" : "border border-gray-100 bg-white"}`}
              >
                Oldest
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProductPage;
