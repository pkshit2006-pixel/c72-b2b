import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from '../i18n';
import api from '../api/axios';
import LanguageToggle from '../components/LanguageToggle';
import PublicNavbar from '../components/layout/PublicNavbar';

export default function BusinessSetupForm() {
  const { t } = useTranslation();

  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [form, setForm] = useState({
    businessName: '',
    category: '',
    description: '',
    address: '',
    city: '',
    whatsappNumber: ''
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await api.post('/business', form);
      navigate('/business-status');
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to submit business');
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="bg-surface font-ui text-on-surface selection:bg-secondary-container">
      {/* Screen Content */}
      
{/* TopNavBar (Fixed Header) */}
<PublicNavbar />
<main className="min-h-screen pt-32 pb-24 px-6 md:px-0">
<div className="max-w-3xl mx-auto">
{/* Progress Header Section */}
<div className="mb-16 text-center">
<span className="text-secondary font-ui text-xs font-bold uppercase tracking-widest block mb-4">{t("businessSetup.setupInProgress")}</span>
<h1 className="font-display text-4xl md:text-5xl font-bold text-primary mb-12">{t("businessSetup.settingUpFor")}</h1>
{/* Stepper */}
<div className="flex items-center justify-between relative max-w-lg mx-auto">
{/* Progress Line Background */}
<div className="absolute top-1/2 left-0 w-full h-0.5 bg-surface-container-high -translate-y-1/2 -z-10"></div>
{/* Active Progress Line */}
<div className="absolute top-1/2 left-0 w-1/2 h-0.5 bg-secondary -translate-y-1/2 -z-10"></div>
{/* Step 1: Account */}
<div className="flex flex-col items-center">
<div className="w-10 h-10 rounded-full bg-secondary text-white flex items-center justify-center font-bold text-sm ring-4 ring-white">
<span className="material-symbols-outlined text-sm" style={{fontVariationSettings: "'FILL' 1"}}>check</span>
</div>
<span className="mt-3 font-ui text-xs font-bold text-secondary uppercase">{t("businessSetup.stepAccount")}</span>
</div>
{/* Step 2: Business Info (Active) */}
<div className="flex flex-col items-center">
<div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm ring-4 ring-white shadow-lg">
                            2
                        </div>
<span className="mt-3 font-ui text-xs font-bold text-primary uppercase">{t("businessSetup.stepBusinessInfo")}</span>
</div>
{/* Step 3: Submit */}
<div className="flex flex-col items-center">
<div className="w-10 h-10 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center font-bold text-sm ring-4 ring-white">
                            3
                        </div>
<span className="mt-3 font-ui text-xs font-bold text-on-surface-variant uppercase">{t("businessSetup.stepSubmit")}</span>
</div>
</div>
</div>
{/* Centered Form Card */}
<div className="bg-surface-container-lowest rounded-[20px] p-8 md:p-12 shadow-sm ghost-border relative overflow-hidden">
<div className="absolute top-0 right-0 p-8 opacity-5">
<span className="material-symbols-outlined text-9xl text-primary" style={{fontVariationSettings: "'wght' 200"}}>storefront</span>
</div>
<div className="relative z-10">
<h2 className="font-display text-2xl font-bold text-primary mb-8">{t("businessSetup.tellUsAbout")}</h2>
{error && <div className="mb-6 p-4 bg-error/10 text-error rounded-[10px] text-sm font-bold">{error}</div>}
<form className="space-y-8" onSubmit={handleSubmit}>
<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
{/* Business Name */}
<div className="flex flex-col gap-2">
<label className="font-ui text-xs font-bold text-primary uppercase tracking-wider" htmlFor="business-name">{t("businessSetup.businessName")}</label>
<input className="w-full bg-surface-container-low border-0 rounded-[10px] py-4 px-5 text-on-surface focus:ring-2 focus:ring-primary/20 placeholder:text-outline-variant transition-all" id="businessName" value={form.businessName} onChange={handleChange} required  placeholder={t("businessSetup.businessNamePlaceholder")} type="text"/>
</div>
{/* Category */}
<div className="flex flex-col gap-2">
<label className="font-ui text-xs font-bold text-primary uppercase tracking-wider" htmlFor="category">{t("businessSetup.category")}</label>
<div className="relative">
<select className="w-full appearance-none bg-surface-container-low border-0 rounded-[10px] py-4 px-5 text-on-surface focus:ring-2 focus:ring-primary/20 transition-all" id="category" value={form.category} onChange={handleChange} required>
<option disabled="" selected="" value="">{t("businessSetup.selectCategory")}</option>
<option value="retail">{t("businessSetup.categoryRetail")}</option>
<option value="food">{t("businessSetup.categoryFood")}</option>
<option value="services">{t("businessSetup.categoryServices")}</option>
<option value="health">{t("businessSetup.categoryHealth")}</option>
</select>
<span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-primary/40">expand_more</span>
</div>
</div>
</div>
{/* Business Description */}
<div className="flex flex-col gap-2">
<label className="font-ui text-xs font-bold text-primary uppercase tracking-wider" htmlFor="description">{t("businessSetup.businessDescription")}</label>
<textarea className="w-full bg-surface-container-low border-0 rounded-[10px] py-4 px-5 text-on-surface focus:ring-2 focus:ring-primary/20 placeholder:text-outline-variant transition-all resize-none" id="description" value={form.description} onChange={handleChange} required  placeholder={t("businessSetup.businessDescPlaceholder")} rows="4"></textarea>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
{/* Address */}
<div className="flex flex-col gap-2 md:col-span-2">
<label className="font-ui text-xs font-bold text-primary uppercase tracking-wider" htmlFor="address">{t("businessSetup.address")}</label>
<input className="w-full bg-surface-container-low border-0 rounded-[10px] py-4 px-5 text-on-surface focus:ring-2 focus:ring-primary/20 placeholder:text-outline-variant transition-all" id="address" value={form.address} onChange={handleChange} required  placeholder={t("businessSetup.addressPlaceholder")} type="text"/>
</div>
{/* City */}
<div className="flex flex-col gap-2">
<label className="font-ui text-xs font-bold text-primary uppercase tracking-wider" htmlFor="city">{t("businessSetup.city")}</label>
<input className="w-full bg-surface-container-low border-0 rounded-[10px] py-4 px-5 text-on-surface focus:ring-2 focus:ring-primary/20 placeholder:text-outline-variant transition-all" id="city" value={form.city} onChange={handleChange} required  placeholder={t("businessSetup.cityPlaceholder")} type="text"/>
</div>
</div>
{/* WhatsApp Number */}
<div className="flex flex-col gap-2">
<label className="font-ui text-xs font-bold text-primary uppercase tracking-wider" htmlFor="whatsapp">{t("businessSetup.whatsappNumber")}</label>
<div className="relative flex items-center">
<span className="material-symbols-outlined absolute left-4 text-secondary" style={{fontVariationSettings: "'FILL' 1"}}>chat</span>
<input className="w-full bg-surface-container-low border-0 rounded-[10px] py-4 pl-12 pr-5 text-on-surface focus:ring-2 focus:ring-primary/20 placeholder:text-outline-variant transition-all" id="whatsappNumber" value={form.whatsappNumber} onChange={handleChange} required  placeholder={t("businessSetup.whatsappPlaceholder")} type="tel"/>
</div>
</div>
{/* Info Box */}
<div className="bg-surface-container p-6 rounded-[12px] flex items-start gap-4">
<span className="material-symbols-outlined text-secondary">info</span>
<p className="text-sm text-on-surface-variant leading-relaxed">
                                {t("businessSetup.reviewInfo")}
                            </p>
</div>
{/* Action Buttons */}
<div className="flex flex-col-reverse md:flex-row items-center justify-between gap-6 pt-6">
<button type="button" onClick={() => navigate('/user-dashboard')} className="w-full md:w-auto px-10 py-4 ghost-border rounded-[10px] text-primary font-bold transition-all active:scale-95 hover:bg-surface-container-low">{t("common.back")}</button>
<button type="submit" disabled={loading} className={`w-full md:w-auto px-10 py-4 bg-primary text-white rounded-[10px] font-bold shadow-lg transition-all active:scale-95 ${loading ? 'opacity-70 cursor-not-allowed' : 'hover:opacity-90 hover:translate-y-[-2px]'} `}>{loading ? t("common.loading", "Loading...") : t("businessSetup.submitForVerification")}</button>
</div>
</form>
</div>
</div>
{/* Help/Support Text */}
<div className="mt-12 text-center">
<p className="text-sm text-on-surface-variant">{t("common.needHelp")} <a className="text-secondary font-bold hover:underline" href="#">{t("common.contactSupport")}</a></p>
</div>
</div>
</main>
{/* Footer */}
<footer className="bg-surface-container-low">
<div className="bg-primary/5 h-[1px] w-full"></div>
<div className="max-w-7xl mx-auto py-12 px-8 flex flex-col md:flex-row justify-between items-center gap-8">
<div>
<span className="font-['Bricolage_Grotesque'] text-lg font-bold text-primary">LocalBoost</span>
<p className="mt-2 text-xs text-on-surface-variant">{t("common.copyright")}</p>
</div>
<div className="flex flex-wrap justify-center gap-6">
<a className="font-ui text-xs text-primary font-medium hover:text-secondary transition-colors" href="#">{t("common.privacyPolicy")}</a>
<a className="font-ui text-xs text-primary font-medium hover:text-secondary transition-colors" href="#">{t("common.termsOfService")}</a>
<a className="font-ui text-xs text-primary font-medium hover:text-secondary transition-colors" href="#">{t("common.cookiePolicy")}</a>
<a className="font-ui text-xs text-primary font-medium hover:text-secondary transition-colors" href="#">{t("common.support")}</a>
</div>
</div>
</footer>

    </div>
  );
}
