import React, { useState } from "react";
import axios from "axios";
import { parseProductDescription } from "../utils/parseProductDescription";
import { motion } from "framer-motion";
import { UploadCloud, Sparkles, ImagePlus } from "lucide-react";

const AddProduct = () => {
  const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";

  const [formData, setFormData] = useState({
    name: "", price: "", buyPrice: "", description: "",
    images: [], brand: "", forWhom: "", quality: "",
    model: "", weight: "", caseSize: "", features: [],
    productType: "", movement: "", glass: "", bezel: "",
  });

  const [rawDescription, setRawDescription] = useState("");
  const [previewImages, setPreviewImages] = useState([]);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setFormData((prev) => ({ ...prev, images: files }));
    const previews = files.map((file) => URL.createObjectURL(file));
    setPreviewImages(previews);
  };

  const handleParse = () => {
    const parsed = parseProductDescription(rawDescription);
    setFormData((prev) => ({
      ...prev, ...parsed,
      description: parsed.description || prev.description,
      price: parsed.price || prev.price,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.images.length < 3) {
      setMessage("❌ Please upload at least 3 images.");
      return;
    }

    const data = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      if (key === "images") {
        value.forEach((img) => data.append("images", img));
      } else if (Array.isArray(value)) {
        value.forEach((v) => data.append(key, v));
      } else {
        data.append(key, value);
      }
    });

    try {
      const token = localStorage.getItem("adminToken");
      await axios.post(`${apiUrl}/api/products`, data, {
        headers: {
          "Content-Type": "multipart/form-data", Authorization: token,
        },
      });

      setMessage("✅ Product uploaded successfully!");
      setFormData({
        name: "", price: "", buyPrice: "", description: "",
        images: [], brand: "", forWhom: "", quality: "",
        model: "", weight: "", caseSize: "", features: [],
        productType: "", movement: "", glass: "", bezel: "",
      });
      setRawDescription("");
      setPreviewImages([]);
    } catch (err) {
      setMessage("❌ Error uploading product.");
      console.log(err);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full"
    >
      <div className="mb-8">
        <h2 className="text-3xl font-black text-gray-900 bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text">
          ➕ Add New Product
        </h2>
        <p className="text-xs font-bold text-gray-500 mt-1">Submit item profiles with manual entries or description parsing.</p>
      </div>

      {/* parser assistant frame */}
      <div className="bg-gradient-to-br from-amber-50 to-amber-100/40 p-5 rounded-3xl border border-amber-200/60 mb-8 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-5 h-5 text-amber-500 animate-pulse" />
          <h3 className="text-sm font-black text-amber-800">Auto-Fill Assistant</h3>
        </div>
        <textarea
          rows="4"
          placeholder="Paste full raw product description text here to automatically translate fields mapping..."
          value={rawDescription}
          onChange={(e) => setRawDescription(e.target.value)}
          className="w-full border border-amber-200 bg-white/80 p-3 rounded-xl text-gray-900 font-medium text-sm outline-none focus:border-amber-500 resize-none shadow-sm"
        />
        <button onClick={handleParse} className="mt-3 bg-white hover:bg-amber-500 hover:text-white border border-amber-200 text-amber-700 font-bold text-xs px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-sm shadow-amber-200/30 transition-all">
          ✨ Auto-Fill Fields Breakdown
        </button>
      </div>

      {/* Main Core Form layout */}
      <form onSubmit={handleSubmit} className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-md shadow-gray-100/40 space-y-6">
        
        <div className="border-b pb-3 mb-2 flex justify-between items-center">
            <h3 className="text-base font-black text-gray-800">Basic Information</h3>
            <span className="text-xs font-bold text-gray-400">* Required</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-gray-500 mb-1 block">Product Name *</label>
            <input type="text" name="name" className="w-full border border-gray-100 bg-gray-50/50 p-2.5 rounded-xl text-gray-900 font-bold text-sm outline-none focus:border-amber-500" value={formData.name} onChange={handleChange} required />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-500 mb-1 block">Brand</label>
            <input type="text" name="brand" className="w-full border border-gray-100 bg-gray-50/50 p-2.5 rounded-xl text-gray-900 font-bold text-sm outline-none focus:border-amber-500" value={formData.brand} onChange={handleChange} />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div>
            <label className="text-xs font-bold text-gray-500 mb-1 block">Sell Price * (₹)</label>
            <input type="number" name="price" className="w-full border border-gray-100 bg-gray-50/50 p-2.5 rounded-xl text-amber-600 font-black text-sm outline-none focus:border-amber-500" value={formData.price} onChange={handleChange} required />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-500 mb-1 block">Buy Price (₹)</label>
            <input type="number" name="buyPrice" placeholder="Internal Only" className="w-full border border-gray-100 bg-gray-50/50 p-2.5 rounded-xl text-gray-900 font-bold text-sm outline-none focus:border-amber-500" value={formData.buyPrice} onChange={handleChange} />
          </div>
          <div className="col-span-2 md:col-span-1">
            <label className="text-xs font-bold text-gray-500 mb-1 block">For (Target) *</label>
            <select name="forWhom" value={formData.forWhom} onChange={handleChange} className="w-full border border-gray-100 bg-gray-50/50 p-2.5 rounded-xl text-gray-900 font-bold text-sm outline-none focus:border-amber-500" required>
              <option value="">Select Target</option>
              <option value="Men">Men</option>
              <option value="Women">Women</option>
              <option value="Unisex">Unisex</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-gray-500 mb-1 block">Product Type *</label>
            <select name="productType" value={formData.productType} onChange={handleChange} className="w-full border border-gray-100 bg-gray-50/50 p-2.5 rounded-xl text-gray-900 font-bold text-sm outline-none focus:border-amber-500" required>
              <option value="">Select Category</option>
              <option value="watch">Watch</option>
              <option value="gadget">Gadget</option>
              <option value="accessory">Accessory</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-bold text-gray-500 mb-1 block">Quality</label>
            <input type="text" name="quality" className="w-full border border-gray-100 bg-gray-50/50 p-2.5 rounded-xl text-gray-900 font-bold text-sm outline-none focus:border-amber-500" value={formData.quality} onChange={handleChange} />
          </div>
        </div>

        <div>
          <label className="text-xs font-bold text-gray-500 mb-1 block">Description</label>
          <textarea name="description" rows={3} className="w-full border border-gray-100 bg-gray-50/50 p-2.5 rounded-xl text-gray-900 font-medium text-sm outline-none focus:border-amber-500 resize-none" value={formData.description} onChange={handleChange} />
        </div>

        <div className="border-b pb-3 pt-2">
            <h3 className="text-base font-black text-gray-800">Advanced Specifications Details</h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div>
            <label className="text-xs font-bold text-gray-500 mb-1 block">Model</label>
            <input type="text" name="model" className="w-full border border-gray-100 bg-gray-50/50 p-2.5 rounded-xl text-gray-900 font-bold text-sm outline-none focus:border-amber-500" value={formData.model} onChange={handleChange} />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-500 mb-1 block">Weight</label>
            <input type="text" name="weight" className="w-full border border-gray-100 bg-gray-50/50 p-2.5 rounded-xl text-gray-900 font-bold text-sm outline-none focus:border-amber-500" value={formData.weight} onChange={handleChange} />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-500 mb-1 block">Case Size</label>
            <input type="text" name="caseSize" className="w-full border border-gray-100 bg-gray-50/50 p-2.5 rounded-xl text-gray-900 font-bold text-sm outline-none focus:border-amber-500" value={formData.caseSize} onChange={handleChange} />
          </div>
        </div>

        {/* Watch Specific inputs */}
        {formData.productType === "watch" && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="space-y-4 border-l-4 border-amber-400 pl-4 py-2 mt-2 bg-amber-50/20 rounded-r-xl">
            <h4 className="font-bold text-xs text-amber-800">Watch Specifications:</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className="text-xs font-bold text-gray-500 mb-1 block">Movement</label>
                <input type="text" name="movement" placeholder="Automatic Miyota, Quartz" className="w-full border border-amber-100/80 bg-white p-2.5 rounded-xl text-gray-900 font-medium text-sm outline-none focus:border-amber-500" value={formData.movement} onChange={handleChange} />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 mb-1 block">Glass Type</label>
                <input type="text" name="glass" placeholder="Sapphire, Mineral" className="w-full border border-amber-100/80 bg-white p-2.5 rounded-xl text-gray-900 font-medium text-sm outline-none focus:border-amber-500" value={formData.glass} onChange={handleChange} />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 mb-1 block">Bezel</label>
                <input type="text" name="bezel" placeholder="Ceramic, Steel" className="w-full border border-amber-100/80 bg-white p-2.5 rounded-xl text-gray-900 font-medium text-sm outline-none focus:border-amber-500" value={formData.bezel} onChange={handleChange} />
              </div>
            </div>
          </motion.div>
        )}

        {formData.features.length > 0 && (
          <div className="bg-gray-50/80 border border-gray-100 p-4 rounded-xl">
            <h4 className="font-bold text-xs text-gray-600 mb-2">Parsed Features:</h4>
            <ul className="list-disc ml-4 text-gray-700 text-xs font-medium space-y-1">
              {formData.features.map((feat, i) => (
                <li key={i}>{feat}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Image Upload Area */}
        <div className="border-b pb-3 pt-2">
            <h3 className="text-base font-black text-gray-800">Media Uploads</h3>
        </div>
        <div>
          <label className="text-xs font-bold text-gray-500 mb-2 block">Upload Product Images * (Min 3)</label>
          <div className="border-2 border-dashed border-gray-200 rounded-2xl p-6 flex flex-col items-center justify-center bg-gray-50/30 hover:bg-gray-50 transition-colors cursor-pointer relative">
            <ImagePlus className="w-8 h-8 text-gray-400 mb-2" />
            <span className="text-xs font-bold text-gray-500">Drag or click item files loading</span>
            <input type="file" multiple accept="image/*" className="absolute inset-0 opacity-0 cursor-pointer" onChange={handleImageChange} required />
          </div>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
          {previewImages.map((img, i) => (
             <div key={i} className="aspect-square bg-gray-50 rounded-xl overflow-hidden border border-gray-100 relative shadow-sm">
               <img src={img} alt={`Preview ${i}`} className="w-full h-full object-cover" />
             </div>
          ))}
        </div>

        <button type="submit" className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-white font-black py-3 rounded-xl flex items-center justify-center gap-2 hover:opacity-95 shadow-lg shadow-amber-300/30 font-bold mt-4">
          <UploadCloud className="w-4 h-4" /> Upload & Finalize Product
        </button>
        
        {message && (
          <p className={`text-center text-sm font-bold mt-2 ${message.startsWith('✅') ? 'text-green-600' : 'text-red-500'}`}>
            {message}
          </p>
        )}
      </form>
    </motion.div>
  );
};

export default AddProduct;
