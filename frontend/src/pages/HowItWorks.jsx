import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from '../i18n';
import LanguageToggle from '../components/LanguageToggle';
import PublicNavbar from '../components/layout/PublicNavbar';

export default function HowItWorks() {
  const { t } = useTranslation();
  const location = useLocation();
  const { cmsData, loading: cmsLoading } = usePageCMS('how-it-works');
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
      <title>How LocalBoost Works</title>

      {/* Top Navigation Shell */}
      <PublicNavbar />

      {/* SECTION 1: Hero */}
      <section className="relative pt-40 pb-24 bg-surface overflow-hidden">
        <div className="max-w-4xl mx-auto px-8 text-center relative z-10">
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold tracking-widest uppercase mb-6">
            The Journey
          </span>
          <h1 className="font-['Bricolage_Grotesque'] text-[48px] lg:text-[64px] leading-[1.1] font-extrabold text-primary mb-6">
            How LocalBoost Works
          </h1>
          <p className="text-xl text-on-surface-variant font-medium">
            A simple process to bring your business online and help it grow. We handle the complexity so you can focus on running your business.
          </p>
        </div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-full bg-[#1DB887]/5 blur-3xl -z-10 rounded-full"></div>
      </section>

      {/* SECTION 2: Timeline */}
      <section className="py-24 bg-surface-container-lowest">
        <div className="max-w-5xl mx-auto px-8">
          <div className="space-y-16">
            {[
              { step: '01', title: 'Business Registration', desc: 'Sign up securely on our platform and provide basic details about your local business.' },
              { step: '02', title: 'Verification Process', desc: 'We securely verify your business identity to establish trust and unlock core features.' },
              { step: '03', title: 'Choose Services', desc: 'Browse our specialized marketplace to select the digital services your business needs right now.' },
              { step: '04', title: 'Digital Setup', desc: 'Our experts handle all technical implementation, from website building to social media structuring.' },
              { step: '05', title: 'Launch & Growth', desc: 'Go live with your new digital presence and use our dashboard to track growth and metrics.' }
            ].map((item, index) => (
              <div key={item.step} className="flex flex-col md:flex-row gap-8 items-start relative">
                {/* Timeline connector line */}
                {index !== 4 && <div className="hidden md:block absolute left-10 top-20 bottom-[-64px] w-0.5 bg-primary/10"></div>}
                
                <div className="w-20 h-20 rounded-2xl bg-primary flex items-center justify-center text-white font-['Bricolage_Grotesque'] text-2xl font-black shadow-lg flex-shrink-0 z-10">
                  {item.step}
                </div>
                <div className="pt-2">
                  <h3 className="font-['Bricolage_Grotesque'] text-3xl font-bold text-primary mb-3">{item.title}</h3>
                  <p className="text-lg text-on-surface-variant leading-relaxed max-w-2xl">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: Benefits */}
      <section className="py-24 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="font-['Bricolage_Grotesque'] text-4xl lg:text-5xl font-bold mb-6">Why Follow The Process?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/10 p-8 rounded-3xl backdrop-blur-sm border border-white/10 text-center">
              <span className="material-symbols-outlined text-5xl text-[#1DB887] mb-6">rocket_launch</span>
              <h4 className="font-['Bricolage_Grotesque'] text-2xl font-bold mb-4">Faster Online Presence</h4>
              <p className="text-white/70 leading-relaxed">Skip the technical hurdles. Our structured flow ensures your business is visible to customers in record time.</p>
            </div>
            <div className="bg-white/10 p-8 rounded-3xl backdrop-blur-sm border border-white/10 text-center">
              <span className="material-symbols-outlined text-5xl text-[#1DB887] mb-6">campaign</span>
              <h4 className="font-['Bricolage_Grotesque'] text-2xl font-bold mb-4">Digital Marketing Support</h4>
              <p className="text-white/70 leading-relaxed">Integrated tools and expert services to continuously engage your audience and drive foot traffic.</p>
            </div>
            <div className="bg-white/10 p-8 rounded-3xl backdrop-blur-sm border border-white/10 text-center">
              <span className="material-symbols-outlined text-5xl text-[#1DB887] mb-6">monitoring</span>
              <h4 className="font-['Bricolage_Grotesque'] text-2xl font-bold mb-4">Business Growth Tracking</h4>
              <p className="text-white/70 leading-relaxed">Real-time metrics and a unified dashboard to measure the ROI of your newly acquired digital assets.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: CTA */}
      <section className="py-24 bg-surface">
        <div className="max-w-4xl mx-auto px-8 text-center">
          <h2 className="font-['Bricolage_Grotesque'] text-4xl lg:text-5xl font-bold text-primary mb-8">Ready to Start Your Journey?</h2>
          <Link to="/business-setup" className="inline-block bg-[#1DB887] text-white px-10 py-5 rounded-[12px] font-bold text-lg hover:scale-105 transition-transform shadow-[0_8px_24px_rgba(29,184,135,0.30)]">
            Get Started Now
          </Link>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
