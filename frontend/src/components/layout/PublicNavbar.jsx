import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import LanguageToggle from "../LanguageToggle";
import { useTranslation } from "../../i18n";
import { useAuth } from "../../context/AuthContext";
import useGlobalCMS from "../../hooks/useGlobalCMS";
import { getLocalizedValue } from "../../i18n";
import NotificationDrawer from '../common/NotificationDrawer';

export default function PublicNavbar() {
  const { t, language } = useTranslation();
  const location = useLocation();
  const { isAuthenticated, isAdmin, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { globalData } = useGlobalCMS();
  
  const navbarSection = globalData?.sections?.find(s => s.sectionId === 'navbar');
  const logoText = navbarSection ? getLocalizedValue(navbarSection.title, language) : "LocalBoost";
  const navLinks = navbarSection?.items?.filter(item => item.isActive) || [
    { link: '/services', title: { en: 'Services', mr: 'सेवा' } },
    { link: '/how-it-works', title: { en: 'How it Works', mr: 'कसे काम करते' } },
    { link: '/about', title: { en: 'About Us', mr: 'आमच्याबद्दल' } }
  ];

  const isActive = (path) => location.pathname === path;

  // Render logic for auth buttons
  const renderAuthButtons = (isMobile = false) => {
    if (!isAuthenticated) {
      return (
        <>
          <Link
            to="/sign-in"
            onClick={() => isMobile && setIsMobileMenuOpen(false)}
            className={isMobile 
              ? "text-[#1B2A5E] dark:text-white font-medium" 
              : "text-[#1B2A5E] dark:text-white font-medium hover:opacity-80 transition-all duration-200 active:scale-95"}
          >
            {t("common.signIn")}
          </Link>
          <Link
            to="/business-setup"
            onClick={() => isMobile && setIsMobileMenuOpen(false)}
            className={isMobile
              ? "bg-[#1B2A5E] text-white px-6 py-3 rounded-[10px] font-bold text-center"
              : "bg-[#1B2A5E] text-white px-6 py-2.5 rounded-[10px] font-bold hover:opacity-90 transition-all duration-200 active:scale-95 shadow-lg"}
          >
            {t("common.getStarted")}
          </Link>
        </>
      );
    }

    if (isAdmin) {
      return (
        <>
          <div className="hidden md:block">
            <NotificationDrawer />
          </div>
          <Link
            to="/admin/commandcentre"
            onClick={() => isMobile && setIsMobileMenuOpen(false)}
            className={isMobile 
              ? "text-[#1DB887] font-medium" 
              : "text-[#1DB887] font-medium hover:opacity-80 transition-all duration-200 active:scale-95"}
          >
            Command Centre
          </Link>
          <button
            onClick={() => {
              logout();
              if (isMobile) setIsMobileMenuOpen(false);
            }}
            className={isMobile
              ? "bg-error/10 text-error px-6 py-3 rounded-[10px] font-bold text-center"
              : "bg-error/10 text-error px-6 py-2.5 rounded-[10px] font-bold hover:bg-error/20 transition-all duration-200 active:scale-95 shadow-sm"}
          >
            Logout
          </button>
        </>
      );
    }

    // Standard Authenticated User
    return (
      <>
        <div className="hidden md:block">
          <NotificationDrawer />
        </div>
        <Link
          to="/user-dashboard"
          onClick={() => isMobile && setIsMobileMenuOpen(false)}
          className={isMobile 
            ? "text-[#1DB887] font-medium" 
            : "text-[#1DB887] font-medium hover:opacity-80 transition-all duration-200 active:scale-95"}
        >
          Dashboard
        </Link>
        <button
          onClick={() => {
            logout();
            if (isMobile) setIsMobileMenuOpen(false);
          }}
          className={isMobile
            ? "bg-error/10 text-error px-6 py-3 rounded-[10px] font-bold text-center"
            : "bg-error/10 text-error px-6 py-2.5 rounded-[10px] font-bold hover:bg-error/20 transition-all duration-200 active:scale-95 shadow-sm"}
        >
          Logout
        </button>
      </>
    );
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-[#1B2A5E]/80 backdrop-blur-md shadow-sm dark:shadow-none">
      <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
        <Link to="/" className="font-['Bricolage_Grotesque'] text-2xl font-extrabold text-[#1B2A5E] dark:text-white">
          {logoText}
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8 font-ui text-sm font-medium tracking-tight">
          {navLinks.map((item, idx) => (
            <Link
              key={idx}
              to={item.link}
              className={`${
                isActive(item.link) ? "text-[#1DB887]" : "text-[#1B2A5E] dark:text-slate-300"
              } hover:text-[#1DB887] transition-colors`}
            >
              {getLocalizedValue(item.title, language)}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center space-x-4 font-ui text-sm">
          <LanguageToggle className="border-[#1B2A5E]/15 text-[#1B2A5E]" />
          {renderAuthButtons(false)}
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="md:hidden flex items-center space-x-4">
          <LanguageToggle className="border-[#1B2A5E]/15 text-[#1B2A5E]" />
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-[#1B2A5E] dark:text-white focus:outline-none"
          >
            <span className="material-symbols-outlined text-2xl">
              {isMobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-[#1B2A5E] shadow-xl absolute top-full left-0 w-full border-t border-primary/5 py-4 px-8 flex flex-col space-y-4">
          {navLinks.map((item, idx) => (
            <Link
              key={idx}
              to={item.link}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`${
                isActive(item.link) ? "text-[#1DB887]" : "text-[#1B2A5E] dark:text-slate-300"
              } font-medium`}
            >
              {getLocalizedValue(item.title, language)}
            </Link>
          ))}
          <hr className="border-primary/5" />
          {renderAuthButtons(true)}
        </div>
      )}
    </nav>
  );
}
