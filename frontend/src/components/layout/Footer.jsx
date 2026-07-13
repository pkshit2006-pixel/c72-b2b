import React from 'react';
import { useTranslation, getLocalizedValue } from '../../i18n';
import useGlobalCMS from '../../hooks/useGlobalCMS';

export default function Footer() {
  const { t, language } = useTranslation();
  const { globalData } = useGlobalCMS();
  
  const footerSection = globalData?.sections?.find(s => s.sectionId === 'footer');
  const footerTitle = footerSection ? getLocalizedValue(footerSection.title, language) : 'LocalBoost';
  
  const footerLinks = footerSection?.items?.filter(item => item.isActive) || [
    { link: '#', title: { en: 'Privacy Policy', mr: 'गोपनीयता धोरण' } },
    { link: '#', title: { en: 'Terms of Service', mr: 'सेवा अटी' } },
    { link: '#', title: { en: 'Cookie Policy', mr: 'कुकी धोरण' } },
    { link: '#', title: { en: 'Support', mr: 'सपोर्ट' } }
  ];

  return (
    <footer className="bg-slate-50 dark:bg-[#0F1A3D] w-full py-12 px-8 border-t border-[#1B2A5E]/10 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0">
        <div className="flex flex-col items-center md:items-start space-y-4">
          <span className="font-['Bricolage_Grotesque'] text-lg font-bold text-[#1B2A5E] dark:text-slate-400">
            {footerTitle}
          </span>
          <p className="font-ui text-xs text-[#1B2A5E] dark:text-slate-400">
            {t("common.copyright")}
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-8 font-ui text-xs text-[#1B2A5E] dark:text-slate-400">
          {footerLinks.map((item, idx) => (
            <a key={idx} className="hover:text-[#1DB887] transition-colors cursor-pointer" href={item.link}>
              {getLocalizedValue(item.title, language)}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
