import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";

  const fetchProducts = async () => {
    try {
      const token = localStorage.getItem("adminToken");
      const res = await axios.get(`${apiUrl}/api/products/admin`, {
        headers: {
          Authorization: token,
        },
      });
      setProducts(res.data);
    } catch (err) {
      console.error("Error fetching products", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure to delete this product?")) return;
    try {
      const token = localStorage.getItem("adminToken");
      await axios.delete(`${apiUrl}/api/products/${id}`, {
        headers: {
          Authorization: token,
        },
      });
      setProducts((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      console.error("Delete failed", err);
      alert("Delete failed. Check console.");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  if (loading) return <p className="text-center p-4">Loading...</p>;

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-3xl font-black text-gray-900 bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text">
            📋 Product Catalog
          </h2>
          <p className="text-xs font-bold text-gray-400 mt-1">Manage all submitted item profiles overview.</p>
        </div>
        <Link to="/admin/add" className="bg-amber-500 text-white font-bold text-sm px-4 py-2.5 rounded-xl shadow-lg shadow-amber-300/30 hover:bg-amber-600 transition-all flex items-center gap-2">
          ➕ Add Product
        </Link>
      </div>

      <div className="overflow-x-auto bg-white border border-gray-100/80 shadow-md shadow-gray-100/40 rounded-2xl">
        <table className="min-w-full table-auto border-collapse text-left text-gray-900">
          <thead className="bg-[#fbfcff] border-b border-gray-100 text-xs font-black text-gray-600 uppercase tracking-wider">
            <tr>
              <th className="p-4">Image</th>
              <th className="p-4">Name</th>
              <th className="p-4">Brand</th>
              <th className="p-4">Model</th>
              <th className="p-4">For</th>
              <th className="p-4">Sell ₹</th>
              <th className="p-4">Buy ₹</th>
              <th className="p-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="text-sm border-t border-gray-50 divide-y divide-gray-100 font-medium">
            {products.map((product) => {
              const imageUrl = product.imageUrls?.[0]?.url || product.imageUrls?.[0] || "";
              const fullImageUrl = imageUrl.startsWith("http") ? imageUrl : `${apiUrl}${imageUrl}`;

              return (
                <tr key={product._id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="p-4">
                    <div className="w-16 h-16 bg-gray-50 rounded-xl overflow-hidden border border-gray-100">
                      <img
                        src={fullImageUrl}
                        alt={product.name}
                        className="w-full h-full object-cover"
                        onError={(e) => { e.target.src = "https://placehold.co/100x100?text=No+Image"; }}
                      />
                    </div>
                  </td>
                  <td className="p-4 font-bold text-gray-900">{product.name}</td>
                  <td className="p-4">
                    <span className="bg-gray-100 text-gray-700 font-black text-xs px-2 py-0.5 rounded-md">
                      {product.brand || "-"}
                    </span>
                  </td>
                  <td className="p-4 text-gray-500 font-medium">{product.model || "-"}</td>
                  <td className="p-4 text-gray-500 font-medium">{product.forWhom || "-"}</td>
                  <td className="p-4 text-amber-600 font-black">₹{product.price?.toLocaleString()}</td>
                  <td className="p-4 text-gray-400 font-medium">₹{product.buyPrice ? product.buyPrice?.toLocaleString() : "-"}</td>
                  <td className="p-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <Link
                        to={`/admin/edit/${product._id}`}
                        className="bg-blue-50 text-blue-600 font-black px-3 py-1.5 rounded-lg text-xs hover:bg-blue-100 hover:text-blue-700 transition"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(product._id)}
                        className="bg-red-50 text-red-600 font-black px-3 py-1.5 rounded-lg text-xs hover:bg-red-100 hover:text-red-700 transition"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductList;
