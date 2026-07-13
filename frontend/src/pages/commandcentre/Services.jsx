import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import { useTranslation, getLocalizedValue } from '../../i18n';
import formatCurrency from '../../utils/formatCurrency';
import ConfirmModal from '../../components/common/ConfirmModal';

export default function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const { language } = useTranslation();
  const navigate = useNavigate();

  // Modal State
  const [modalState, setModalState] = useState({ isOpen: false, id: null });

  const fetchServices = async () => {
    try {
      setLoading(true);
      const res = await api.get('/services/admin/list?limit=100');
      setServices(res.data.data.services || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleDeleteClick = (id) => {
    setModalState({ isOpen: true, id });
  };

  const handleConfirmDelete = async () => {
    const { id } = modalState;
    if (!id) return;
    setModalState({ isOpen: false, id: null });
    try {
      await api.delete(`/services/${id}`);
      fetchServices();
    } catch (err) {
      console.error(err);
      alert("Failed to delete service");
    }
  };

  const handleToggleVisibility = async (service) => {
    try {
      await api.patch(`/services/${service._id}/visibility`);
      setServices(prev => prev.map(s => s._id === service._id ? { ...s, isActive: !s.isActive } : s));
    } catch (err) {
      console.error(err);
      alert("Failed to toggle visibility");
    }
  };

  return (
    <div className="p-8 min-h-full">
      <ConfirmModal
        isOpen={modalState.isOpen}
        title="Delete Service"
        message="Are you sure you want to delete this service? This action cannot be undone and will remove it from the platform entirely."
        confirmText="Delete Service"
        isDanger={true}
        onConfirm={handleConfirmDelete}
        onCancel={() => setModalState({ isOpen: false, id: null })}
      />
      <div className="bg-surface-container-lowest rounded-[20px] shadow-[0_12px_40px_rgba(27,42,94,0.10)] overflow-hidden border border-primary/5">
        <div className="p-8 border-b border-surface-container flex justify-between items-center bg-white">
          <h2 className="font-['Bricolage_Grotesque'] text-xl font-bold text-primary">Service Catalogue</h2>
          <div className="flex gap-3">
             <button
               onClick={fetchServices}
               className="px-4 py-2 border border-primary/10 rounded-lg text-sm font-bold text-primary/60 hover:bg-surface-container transition-all"
             >
               Refresh
             </button>
             <button
               onClick={() => navigate('/admin/service/new')}
               className="bg-[#1DB887] text-white px-6 py-2 rounded-lg text-sm font-bold shadow hover:scale-105 active:scale-95 transition-all"
             >
               + Add Service
             </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low">
                <th className="px-8 py-5 text-[11px] font-black text-primary/50 uppercase tracking-widest">Title</th>
                <th className="px-8 py-5 text-[11px] font-black text-primary/50 uppercase tracking-widest">Category</th>
                <th className="px-8 py-5 text-[11px] font-black text-primary/50 uppercase tracking-widest">Price</th>
                <th className="px-8 py-5 text-[11px] font-black text-primary/50 uppercase tracking-widest">Status</th>
                <th className="px-8 py-5 text-[11px] font-black text-primary/50 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container-low">
              {loading ? (
                <tr><td colSpan="5" className="text-center py-8 text-primary/40 font-bold">Loading Services...</td></tr>
              ) : services.length === 0 ? (
                <tr><td colSpan="5" className="text-center py-8 text-primary/40 font-bold">No services found.</td></tr>
              ) : services.map((s) => (
                <tr key={s._id} className="hover:bg-surface transition-colors">
                  <td className="px-8 py-6 font-bold text-primary cursor-pointer hover:text-[#1DB887] transition-colors" onClick={() => navigate(`/admin/service/edit/${s._id}`)}>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary/40">
                         <span className="material-symbols-outlined">{s.icon || 'storefront'}</span>
                      </div>
                      {getLocalizedValue(s.title, language)}
                    </div>
                  </td>
                  <td className="px-8 py-6 text-on-surface-variant font-medium capitalize">{s.category}</td>
                  <td className="px-8 py-6 text-primary font-bold">{formatCurrency(s.price, s.currency)}</td>
                  <td className="px-8 py-6">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${s.isActive ? 'bg-[#1DB887]/10 text-[#1DB887]' : 'bg-slate-200 text-slate-500'}`}>
                      {s.isActive ? 'Active' : 'Draft'}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => handleToggleVisibility(s)} className={`p-2 hover:bg-surface-container rounded-lg transition-colors ${s.isActive ? 'text-[#1DB887]' : 'text-primary/40'}`}>
                        <span className="material-symbols-outlined text-[18px]">{s.isActive ? 'visibility' : 'visibility_off'}</span>
                      </button>
                      <button onClick={() => navigate(`/admin/service/edit/${s._id}`)} className="p-2 hover:bg-surface-container rounded-lg text-primary/40 hover:text-primary transition-colors">
                        <span className="material-symbols-outlined text-[18px]">edit</span>
                      </button>
                      <button onClick={() => handleDeleteClick(s._id)} className="p-2 hover:bg-red-50 rounded-lg text-primary/40 hover:text-red-500 transition-colors">
                        <span className="material-symbols-outlined text-[18px]">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
