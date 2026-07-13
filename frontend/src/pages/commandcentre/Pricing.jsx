import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getPricingPlans, updatePricingPlan, deletePricingPlan } from '../../api/pricingApi';
import formatCurrency from '../../utils/formatCurrency';
import ConfirmModal from '../../components/common/ConfirmModal';

export default function Pricing() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const [modalState, setModalState] = useState({ isOpen: false, id: null });

  const fetchPlans = async () => {
    try {
      setLoading(true);
      const data = await getPricingPlans();
      setPlans(data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlans();
  }, []);

  const handleDeleteClick = (id) => {
    setModalState({ isOpen: true, id });
  };

  const handleConfirmDelete = async () => {
    const { id } = modalState;
    if (!id) return;
    setModalState({ isOpen: false, id: null });
    try {
      await deletePricingPlan(id);
      fetchPlans();
    } catch (err) {
      console.error(err);
      alert("Failed to delete plan");
    }
  };

  const handleToggle = async (plan, field) => {
    try {
      await updatePricingPlan(plan._id, { [field]: !plan[field] });
      setPlans(prev => prev.map(p => p._id === plan._id ? { ...p, [field]: !p[field] } : p));
    } catch (err) {
      console.error(err);
      alert("Failed to update plan");
    }
  };

  return (
    <div className="p-8 min-h-full">
      <ConfirmModal
        isOpen={modalState.isOpen}
        title="Delete Pricing Plan"
        message="Are you sure you want to delete this pricing plan? It will no longer be available for subscription."
        confirmText="Delete Plan"
        isDanger={true}
        onConfirm={handleConfirmDelete}
        onCancel={() => setModalState({ isOpen: false, id: null })}
      />
      <div className="bg-surface-container-lowest rounded-[20px] shadow-[0_12px_40px_rgba(27,42,94,0.10)] overflow-hidden border border-primary/5">
        <div className="p-8 border-b border-surface-container flex justify-between items-center bg-white">
          <h2 className="font-['Bricolage_Grotesque'] text-xl font-bold text-primary">Pricing Plans</h2>
          <div className="flex gap-3">
             <button
               onClick={fetchPlans}
               className="px-4 py-2 border border-primary/10 rounded-lg text-sm font-bold text-primary/60 hover:bg-surface-container transition-all"
             >
               Refresh
             </button>
             <button
               onClick={() => navigate('/admin/commandcentre/pricing/create')}
               className="bg-[#1DB887] text-white px-6 py-2 rounded-lg text-sm font-bold shadow hover:scale-105 active:scale-95 transition-all"
             >
               + Add Plan
             </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low">
                <th className="px-8 py-5 text-[11px] font-black text-primary/50 uppercase tracking-widest">Title</th>
                <th className="px-8 py-5 text-[11px] font-black text-primary/50 uppercase tracking-widest">Price</th>
                <th className="px-8 py-5 text-[11px] font-black text-primary/50 uppercase tracking-widest">Billing Cycle</th>
                <th className="px-8 py-5 text-[11px] font-black text-primary/50 uppercase tracking-widest">Recommended</th>
                <th className="px-8 py-5 text-[11px] font-black text-primary/50 uppercase tracking-widest">Status</th>
                <th className="px-8 py-5 text-[11px] font-black text-primary/50 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container-low">
              {loading ? (
                <tr><td colSpan="6" className="text-center py-8 text-primary/40 font-bold">Loading Plans...</td></tr>
              ) : plans.length === 0 ? (
                <tr><td colSpan="6" className="text-center py-8 text-primary/40 font-bold">No plans found. Create one above!</td></tr>
              ) : plans.map((p) => (
                <tr key={p._id} className="hover:bg-surface transition-colors">
                  <td className="px-8 py-6 font-bold text-primary cursor-pointer hover:text-[#1DB887] transition-colors" onClick={() => navigate(`/admin/commandcentre/pricing/edit/${p._id}`)}>
                    {p.title}
                  </td>
                  <td className="px-8 py-6 text-primary font-bold">{formatCurrency(p.price, p.currency)}</td>
                  <td className="px-8 py-6 text-primary/60 font-medium capitalize">{p.billingCycle.replace('-', ' ')}</td>
                  <td className="px-8 py-6">
                    <button 
                        onClick={() => handleToggle(p, 'isRecommended')}
                        className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase transition-colors ${p.isRecommended ? 'bg-amber-100 text-amber-700 hover:bg-amber-200' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
                    >
                      {p.isRecommended ? '★ Yes' : 'No'}
                    </button>
                  </td>
                  <td className="px-8 py-6">
                    <button 
                        onClick={() => handleToggle(p, 'isActive')}
                        className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase transition-colors ${p.isActive ? 'bg-[#1DB887]/10 text-[#1DB887] hover:bg-[#1DB887]/20' : 'bg-slate-200 text-slate-500 hover:bg-slate-300'}`}
                    >
                      {p.isActive ? 'Active' : 'Draft'}
                    </button>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => navigate(`/admin/commandcentre/pricing/edit/${p._id}`)} className="p-2 hover:bg-surface-container rounded-lg text-primary/40 hover:text-primary transition-colors">
                        <span className="material-symbols-outlined text-[18px]">edit</span>
                      </button>
                      <button onClick={() => handleDeleteClick(p._id)} className="p-2 hover:bg-red-50 rounded-lg text-primary/40 hover:text-red-500 transition-colors">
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
