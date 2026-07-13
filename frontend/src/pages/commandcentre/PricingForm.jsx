import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createPricingPlan, updatePricingPlan, getPricingPlans } from '../../api/pricingApi';

export default function PricingForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);

  const [form, setForm] = useState({
    title: '',
    price: 0,
    currency: 'INR',
    billingCycle: 'monthly',
    features: '', // comma separated initially
    isRecommended: false,
    isActive: true,
    displayOrder: 0
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEditMode) {
      const fetchPlan = async () => {
        try {
          const plans = await getPricingPlans();
          const plan = plans.find(p => p._id === id);
          if (plan) {
            setForm({
              title: plan.title || '',
              price: plan.price || 0,
              currency: plan.currency || 'INR',
              billingCycle: plan.billingCycle || 'monthly',
              features: Array.isArray(plan.features) ? plan.features.join('\n') : '',
              isRecommended: plan.isRecommended || false,
              isActive: plan.isActive ?? true,
              displayOrder: plan.displayOrder || 0
            });
          }
        } catch (err) {
          console.error("Failed to load plan", err);
        }
      };
      fetchPlan();
    }
  }, [id, isEditMode]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        ...form,
        features: form.features.split('\n').map(f => f.trim()).filter(f => f)
      };

      if (isEditMode) {
        await updatePricingPlan(id, payload);
      } else {
        await createPricingPlan(payload);
      }
      navigate('/admin/commandcentre/pricing');
    } catch (err) {
      console.error(err);
      alert("Failed to save pricing plan.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 min-h-full max-w-4xl mx-auto">
      <form onSubmit={handleSave} className="bg-white rounded-[20px] shadow-sm border border-primary/5 overflow-hidden">
        <div className="px-8 py-6 border-b border-primary/5 bg-slate-50/50 flex justify-between items-center">
          <div>
            <h2 className="font-['Bricolage_Grotesque'] text-xl font-bold text-primary">
              {isEditMode ? 'Edit Pricing Plan' : 'Create Pricing Plan'}
            </h2>
            <p className="text-sm text-primary/50 mt-1">Configure subscription tiers for your platform.</p>
          </div>
          <div className="flex gap-3">
             <button
               type="button"
               onClick={() => navigate('/admin/commandcentre/pricing')}
               className="px-4 py-2 border border-primary/10 rounded-lg text-sm font-bold text-primary/60 hover:bg-surface-container transition-all"
             >
               Cancel
             </button>
             <button
               type="submit"
               disabled={loading}
               className="bg-[#1DB887] text-white px-6 py-2 rounded-lg text-sm font-bold shadow hover:scale-105 active:scale-95 transition-all disabled:opacity-50 flex items-center gap-2"
             >
               <span className="material-symbols-outlined text-[18px]">save</span>
               {loading ? 'Saving...' : 'Save Plan'}
             </button>
          </div>
        </div>

        <div className="p-8 space-y-8">
          {/* Row 1 */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-[11px] font-black text-primary/40 uppercase tracking-widest mb-2">Plan Title</label>
              <input 
                name="title"
                value={form.title}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl border border-primary/10 focus:border-[#1DB887] focus:ring-1 focus:ring-[#1DB887] outline-none transition-all text-sm font-medium"
                placeholder="e.g. Growth Pro"
              />
            </div>
            <div>
              <label className="block text-[11px] font-black text-primary/40 uppercase tracking-widest mb-2">Display Order</label>
              <input 
                type="number"
                name="displayOrder"
                value={form.displayOrder}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl border border-primary/10 focus:border-[#1DB887] focus:ring-1 focus:ring-[#1DB887] outline-none transition-all text-sm font-medium"
              />
            </div>
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-3 gap-6">
            <div>
              <label className="block text-[11px] font-black text-primary/40 uppercase tracking-widest mb-2">Price</label>
              <input 
                type="number"
                name="price"
                value={form.price}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl border border-primary/10 focus:border-[#1DB887] focus:ring-1 focus:ring-[#1DB887] outline-none transition-all text-sm font-medium font-mono"
              />
            </div>
            <div>
              <label className="block text-[11px] font-black text-primary/40 uppercase tracking-widest mb-2">Currency</label>
              <select 
                name="currency"
                value={form.currency}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-primary/10 focus:border-[#1DB887] focus:ring-1 focus:ring-[#1DB887] outline-none transition-all text-sm font-medium bg-white"
              >
                <option value="INR">INR (₹)</option>
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-black text-primary/40 uppercase tracking-widest mb-2">Billing Cycle</label>
              <select 
                name="billingCycle"
                value={form.billingCycle}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-primary/10 focus:border-[#1DB887] focus:ring-1 focus:ring-[#1DB887] outline-none transition-all text-sm font-medium bg-white"
              >
                <option value="monthly">Monthly</option>
                <option value="yearly">Yearly</option>
                <option value="one-time">One-Time</option>
              </select>
            </div>
          </div>

          {/* Row 3 */}
          <div>
            <label className="block text-[11px] font-black text-primary/40 uppercase tracking-widest mb-2">Included Features (One per line)</label>
            <textarea 
              name="features"
              value={form.features}
              onChange={handleChange}
              rows={5}
              className="w-full px-4 py-3 rounded-xl border border-primary/10 focus:border-[#1DB887] focus:ring-1 focus:ring-[#1DB887] outline-none transition-all text-sm font-medium resize-y"
              placeholder="e.g.&#10;Up to 10 products&#10;24/7 Support&#10;Custom Domain"
            ></textarea>
          </div>

          {/* Row 4 */}
          <div className="flex gap-8 p-6 bg-slate-50/50 rounded-xl border border-primary/5">
            <label className="flex items-center gap-3 cursor-pointer">
              <div className="relative">
                <input type="checkbox" name="isActive" checked={form.isActive} onChange={handleChange} className="sr-only" />
                <div className={`block w-10 h-6 rounded-full transition-colors ${form.isActive ? 'bg-[#1DB887]' : 'bg-slate-300'}`}></div>
                <div className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${form.isActive ? 'translate-x-4' : ''}`}></div>
              </div>
              <span className="text-sm font-bold text-primary">Active (Visible)</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <div className="relative">
                <input type="checkbox" name="isRecommended" checked={form.isRecommended} onChange={handleChange} className="sr-only" />
                <div className={`block w-10 h-6 rounded-full transition-colors ${form.isRecommended ? 'bg-amber-500' : 'bg-slate-300'}`}></div>
                <div className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${form.isRecommended ? 'translate-x-4' : ''}`}></div>
              </div>
              <span className="text-sm font-bold text-primary">Highlight as Recommended</span>
            </label>
          </div>

        </div>
      </form>
    </div>
  );
}
