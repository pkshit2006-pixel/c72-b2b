import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from '../i18n';
import LanguageToggle from '../components/LanguageToggle';
import PublicNavbar from '../components/layout/PublicNavbar';

export default function About() {
  const { t } = useTranslation();
  const location = useLocation();
  const { cmsData, loading: cmsLoading } = usePageCMS('about');
  useSEO(cmsData?.seo);

  const getSection = (id) => cmsData?.sections?.find(s => s.sectionId === id);
  const getVal = (sectionId, field, fallback) => {
    if (!cmsData) return fallback;
    const s = getSection(sectionId);
    if (!s || !s[field]) return fallback;
    const val = getLocalizedValue(s[field], language);
    return val || fallback;
  };

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  return (
    <div className="bg-surface font-ui text-on-surface min-h-screen flex flex-col">
      <title>About LocalBoost</title>

      {/* Top Navigation Shell */}
      <PublicNavbar />

      {/* SECTION 1: Hero */}
      <section className="relative pt-40 pb-24 bg-surface overflow-hidden">
        <div className="max-w-4xl mx-auto px-8 text-center relative z-10">
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold tracking-widest uppercase mb-6">
            Who We Are
          </span>
          <h1 className="font-['Bricolage_Grotesque'] text-[48px] lg:text-[64px] leading-[1.1] font-extrabold text-primary mb-6">
            Empowering Local Business
          </h1>
        </div>
      </section>

      {/* SECTION 2 & 3: Mission and Vision */}
      <section className="py-16 bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-primary/5 p-12 rounded-[32px] border border-primary/10">
            <h2 className="font-['Bricolage_Grotesque'] text-3xl font-bold text-primary mb-4">Our Mission</h2>
            <p className="text-xl text-primary/70 font-medium leading-relaxed">
              Helping Local Businesses Thrive Digitally by removing technical barriers and providing accessible, expert-led digital solutions.
            </p>
          </div>
          <div className="bg-[#1DB887]/5 p-12 rounded-[32px] border border-[#1DB887]/10">
            <h2 className="font-['Bricolage_Grotesque'] text-3xl font-bold text-primary mb-4">Our Vision</h2>
            <p className="text-xl text-primary/70 font-medium leading-relaxed">
              Digital Transformation For Every Local Business, creating a landscape where small shops can compete on a global scale.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 4: What We Offer */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="font-['Bricolage_Grotesque'] text-4xl lg:text-5xl font-bold text-primary mb-16 text-center">What We Offer</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'Website Creation', icon: 'web', desc: 'Custom, responsive websites designed to convert visitors into loyal customers.' },
              { title: 'Branding', icon: 'palette', desc: 'Professional logo design and brand identity kits to make your business memorable.' },
              { title: 'Marketing', icon: 'campaign', desc: 'Targeted Google and Meta ad campaigns engineered for maximum local ROI.' },
              { title: 'Compliance', icon: 'gavel', desc: 'Hassle-free GST registration and business compliance guidance.' },
              { title: 'Automation', icon: 'smart_toy', desc: 'Inventory management and WhatsApp Business setups to save you hours every week.' }
            ].map((service) => (
              <div key={service.title} className="bg-white p-8 rounded-3xl border border-primary/5 shadow-sm hover:shadow-xl transition-all duration-300 group">
                <span className="material-symbols-outlined text-4xl text-[#1DB887] mb-6 group-hover:scale-110 transition-transform">{service.icon}</span>
                <h3 className="font-['Bricolage_Grotesque'] text-2xl font-bold text-primary mb-3">{service.title}</h3>
                <p className="text-on-surface-variant leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: Why LocalBoost */}
      <section className="py-24 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-8 text-center">
          <h2 className="font-['Bricolage_Grotesque'] text-4xl lg:text-5xl font-bold mb-16">Why LocalBoost?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-left">
            <div>
              <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-3xl">speed</span>
              </div>
              <h4 className="text-2xl font-bold mb-4">Lightning Fast</h4>
              <p className="text-white/70 leading-relaxed">We bypass traditional agency bottlenecks. Your digital assets go live in days, not months.</p>
            </div>
            <div>
              <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-3xl">support_agent</span>
              </div>
              <h4 className="text-2xl font-bold mb-4">Dedicated Support</h4>
              <p className="text-white/70 leading-relaxed">Our experts manage the backend. Whenever you need an update, we are just a message away.</p>
            </div>
            <div>
              <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-3xl">insights</span>
              </div>
              <h4 className="text-2xl font-bold mb-4">Data-Driven</h4>
              <p className="text-white/70 leading-relaxed">Every decision is backed by analytics. Track your growth natively within the LocalBoost Command Centre.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: CTA */}
      <section className="py-24 bg-surface">
        <div className="max-w-4xl mx-auto px-8 text-center">
          <h2 className="font-['Bricolage_Grotesque'] text-4xl lg:text-5xl font-bold text-primary mb-8">Ready to Elevate Your Business?</h2>
          <Link to="/business-setup" className="inline-block bg-[#1DB887] text-white px-10 py-5 rounded-[12px] font-bold text-lg hover:scale-105 transition-transform shadow-[0_8px_24px_rgba(29,184,135,0.30)]">
            Get Started Today
          </Link>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
