import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import { Save, ImagePlus } from "lucide-react";

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";

  const [formData, setFormData] = useState({
    name: "", price: "", buyPrice: "", description: "",
    brand: "", forWhom: "", quality: "", model: "",
    weight: "", caseSize: "", features: [], images: [],
  });

  const [previewImages, setPreviewImages] = useState([]);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`${apiUrl}/api/products/${id}`);
        const product = res.data;
        setFormData({
          name: product.name || "",
          price: product.price || "",
          buyPrice: product.buyPrice || "",
          description: product.description || "",
          brand: product.brand || "",
          forWhom: product.forWhom || "",
          quality: product.quality || "",
          model: product.model || "",
          weight: product.weight || "",
          caseSize: product.caseSize || "",
          features: product.features || [],
          images: [],
        });
        setPreviewImages(product.imageUrls || []);
      } catch (err) {
        console.error("Failed to fetch product", err);
      }
    };
    fetchProduct();
  }, [id, apiUrl]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setFormData({ ...formData, images: files });
    const previews = files.map((file) => URL.createObjectURL(file));
    setPreviewImages(previews);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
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
      await axios.put(`${apiUrl}/api/products/${id}`, data, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: token,
        },
      });
      navigate("/admin/products");
    } catch (err) {
      console.error("Error updating product", err);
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
          ✏️ Edit Product Profile
        </h2>
        <p className="text-xs font-bold text-gray-400 mt-1">Adjust item mechanics, rates, layout structures securely.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-md shadow-gray-100/40 space-y-6">
        
        <div className="border-b pb-3 mb-2">
            <h3 className="text-base font-black text-gray-800">Basic Information</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-gray-500 mb-1 block">Product Name</label>
            <input type="text" name="name" className="w-full border border-gray-100 bg-gray-50/50 p-2.5 rounded-xl text-gray-900 font-bold text-sm outline-none focus:border-amber-500" value={formData.name} onChange={handleChange} required />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-500 mb-1 block">Brand</label>
            <input type="text" name="brand" className="w-full border border-gray-100 bg-gray-50/50 p-2.5 rounded-xl text-gray-900 font-bold text-sm outline-none focus:border-amber-500" value={formData.brand} onChange={handleChange} />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div>
            <label className="text-xs font-bold text-gray-500 mb-1 block">Sell Price (₹)</label>
            <input type="number" name="price" className="w-full border border-gray-100 bg-gray-50/50 p-2.5 rounded-xl text-amber-600 font-black text-sm outline-none focus:border-amber-500" value={formData.price} onChange={handleChange} required />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-500 mb-1 block">Buy Price (₹)</label>
            <input type="number" name="buyPrice" className="w-full border border-gray-100 bg-gray-50/50 p-2.5 rounded-xl text-gray-900 font-bold text-sm outline-none focus:border-amber-500" value={formData.buyPrice} onChange={handleChange} />
          </div>
          <div className="col-span-2 md:col-span-1">
            <label className="text-xs font-bold text-gray-500 mb-1 block">For (Target)</label>
            <input type="text" name="forWhom" placeholder="Men/Women/Unisex" className="w-full border border-gray-100 bg-gray-50/50 p-2.5 rounded-xl text-gray-900 font-bold text-sm outline-none focus:border-amber-500" value={formData.forWhom} onChange={handleChange} />
          </div>
        </div>

        <div>
          <label className="text-xs font-bold text-gray-500 mb-1 block">Description</label>
          <textarea name="description" rows={3} className="w-full border border-gray-100 bg-gray-50/50 p-2.5 rounded-xl text-gray-900 font-medium text-sm outline-none focus:border-amber-500 resize-none" value={formData.description} onChange={handleChange} />
        </div>

        <div className="border-b pb-3 pt-2">
            <h3 className="text-base font-black text-gray-800">Advanced Details</h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <label className="text-xs font-bold text-gray-500 mb-1 block">Model</label>
            <input type="text" name="model" className="w-full border border-gray-100 bg-gray-50/50 p-2.5 rounded-xl text-gray-900 font-bold text-sm outline-none focus:border-amber-500" value={formData.model} onChange={handleChange} />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-500 mb-1 block">Quality</label>
            <input type="text" name="quality" className="w-full border border-gray-100 bg-gray-50/50 p-2.5 rounded-xl text-gray-900 font-bold text-sm outline-none focus:border-amber-500" value={formData.quality} onChange={handleChange} />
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

        <div className="border-b pb-3 pt-2">
            <h3 className="text-base font-black text-gray-800">Media Uploads</h3>
        </div>
        <div>
          <label className="text-xs font-bold text-gray-500 mb-2 block">Upload Images</label>
          <div className="border-2 border-dashed border-gray-200 rounded-2xl p-6 flex flex-col items-center justify-center bg-gray-50/30 hover:bg-gray-50 transition-colors cursor-pointer relative">
            <ImagePlus className="w-8 h-8 text-gray-400 mb-2" />
            <span className="text-xs font-bold text-gray-500">Drag or click item files loading</span>
            <input type="file" multiple accept="image/*" className="absolute inset-0 opacity-0 cursor-pointer" onChange={handleImageChange} />
          </div>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
          {previewImages.map((img, i) => {
             const imageUrl = img.url || img || "";
             const fullImageUrl = (imageUrl.startsWith("blob:") || imageUrl.startsWith("http")) ? imageUrl : `${apiUrl}${imageUrl}`;
             return (
               <div key={i} className="aspect-square bg-gray-50 rounded-xl overflow-hidden border border-gray-100 relative shadow-sm">
                 <img src={fullImageUrl} alt={`Preview ${i}`} className="w-full h-full object-cover" />
               </div>
             );
          })}
        </div>

        <button type="submit" className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-white font-black py-3 rounded-xl flex items-center justify-center gap-2 hover:opacity-95 shadow-lg shadow-amber-300/30 font-bold mt-4">
          <Save className="w-4 h-4" /> Maintain / Update Core Product
        </button>
      </form>
    </motion.div>
  );
};

export default EditProduct;
