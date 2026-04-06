import React, { useState, useEffect } from "react";
import axios from "axios";
import { MessageSquare, Phone, Mail, CheckCircle, Clock } from "lucide-react";

export default function LeadsList() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);

  const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";

  useEffect(() => {
    const fetchLeads = async () => {
      try {
        const res = await axios.get(`${apiUrl}/api/leads`);
        if (res.data.success) {
          setLeads(res.data.leads || []);
        }
      } catch (err) {
        console.error("Error loading leads:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchLeads();
  }, [apiUrl]);

  const updateLeadStatus = async (id, newStatus) => {
    try {
      const res = await axios.put(`${apiUrl}/api/leads/${id}/status`, { status: newStatus });
      if (res.data.success) {
        setLeads(leads.map(lead => lead._id === id ? { ...lead, status: newStatus } : lead));
      }
    } catch (err) {
      console.error("Failed to update status:", err);
    }
  };

  if (loading) {
    return <div className="p-6 text-center text-gray-400">Loading Leads...</div>;
  }

  return (
    <div className="p-6 bg-white min-h-screen">
      <header className="mb-6 flex justify-between items-center border-b pb-4">
        <div>
          <h1 className="text-xl font-extrabold text-gray-900 flex items-center gap-2">
            <MessageSquare className="text-amber-500 w-5 h-5" /> Inquiries & Leads
          </h1>
          <p className="text-xs text-gray-400 font-bold mt-1">Lookups submitted directly from the contact page forms.</p>
        </div>
      </header>

      {leads.length === 0 ? (
        <div className="text-center py-12 text-gray-400">No leads recorded yet.</div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-gray-100 shadow-sm">
          <table className="w-full text-left bg-white text-sm">
            <thead className="bg-gray-50 text-gray-500 font-black text-xs uppercase border-b border-gray-100">
              <tr>
                <th className="p-4">Customer</th>
                <th className="p-4">Contact</th>
                <th className="p-4">Message</th>
                <th className="p-4">Received</th>
                <th className="p-4">Status</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <tr key={lead._id} className="border-b border-gray-50 hover:bg-gray-50/50 transition duration-150">
                  <td className="p-4 font-bold text-gray-900">{lead.name}</td>
                  <td className="p-4 space-y-1">
                    <div className="flex items-center gap-1.5 text-xs text-gray-600 font-medium">
                       <Phone className="w-3.5 h-3.5 text-amber-500" /> {lead.whatsapp}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-gray-600 font-medium">
                       <Mail className="w-3.5 h-3.5 text-amber-500" /> {lead.email}
                    </div>
                  </td>
                  <td className="p-4 text-gray-700 text-xs max-w-xs leading-relaxed">
                    {lead.message}
                  </td>
                  <td className="p-4 text-gray-400 text-xs font-bold">
                    {new Date(lead.createdAt).toLocaleDateString()}
                  </td>
                  <td className="p-4">
                    <span className={`text-[10px] font-black px-2.5 py-1 rounded-full border ${
                      lead.status === "FollowedUp" 
                        ? "bg-blue-50 border-blue-100 text-blue-600" 
                        : lead.status === "Closed" 
                          ? "bg-green-50 border-green-100 text-green-600" 
                          : "bg-amber-50 border-amber-100 text-amber-600"
                    }`}>
                      {lead.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <select 
                      value={lead.status}
                      onChange={(e) => updateLeadStatus(lead._id, e.target.value)}
                      className="bg-gray-50 border border-gray-200 rounded-lg p-1.5 text-xs font-bold text-gray-700 outline-none focus:border-amber-500"
                    >
                      <option value="New">New</option>
                      <option value="FollowedUp">FollowedUp</option>
                      <option value="Closed">Closed</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
