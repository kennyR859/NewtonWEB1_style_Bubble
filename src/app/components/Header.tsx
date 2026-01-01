import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Sparkles, Globe } from 'lucide-react';
import { Button } from './ui/button';
import { cn } from './ui/utils';
import { useLanguage } from '../context/LanguageContext';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ko' : 'en');
  };

  const navLinks = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.about'), path: '/about' },
    { name: t('nav.curriculum'), path: '/curriculum' },
    { name: t('nav.facilities'), path: '/facilities' },
    { name: t('nav.success'), path: '/success-stories' },
    { name: t('nav.faq'), path: '/faq' },
    { name: t('nav.contact'), path: '/contact' },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 font-['Plus_Jakarta_Sans',sans-serif]",
        isScrolled
          ? 'bg-white/80 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.05)] py-3'
          : 'bg-transparent py-5'
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-3 group">
          <div className="relative">
            <div className="bg-gradient-to-br from-[#7C3AED] to-[#06B6D4] p-2.5 rounded-xl text-white shadow-lg group-hover:shadow-[0_8px_30px_rgba(124,58,237,0.4)] transition-all duration-300 group-hover:scale-105">
              <Sparkles size={22} />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-xl text-[#1E293B] leading-none tracking-tight">Newton</span>
            <span className="font-semibold text-xs text-[#7C3AED] leading-none tracking-[0.2em] uppercase">School</span>
          </div>
        </NavLink>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                cn(
                  "text-sm font-medium transition-all duration-300 py-2 px-4 rounded-full relative",
                  isActive
                    ? 'text-[#7C3AED]'
                    : 'text-[#64748B] hover:text-[#1E293B]'
                )
              }
            >
              {({ isActive }) => (
                <>
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#7C3AED] rounded-full" />
                  )}
                </>
              )}
            </NavLink>
          ))}
          {/* Language Toggle */}
          <button
            onClick={toggleLanguage}
            className="ml-2 flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#7C3AED]/10 hover:bg-[#7C3AED]/20 text-[#7C3AED] text-sm font-medium transition-all duration-300"
          >
            <Globe size={16} />
            <span>{language === 'en' ? 'KO' : 'EN'}</span>
          </button>
          <div className="ml-3">
            <Button asChild size="default">
              <NavLink to="/contact">{t('nav.getStarted')}</NavLink>
            </Button>
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className={cn(
            "lg:hidden p-2.5 rounded-xl transition-all duration-300",
            isMobileMenuOpen
              ? "bg-[#7C3AED] text-white"
              : "bg-[#7C3AED]/10 text-[#7C3AED] hover:bg-[#7C3AED]/20"
          )}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white/95 backdrop-blur-xl shadow-xl border-t border-black/5 lg:hidden flex flex-col p-4 animate-in slide-in-from-top-2 duration-300">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                cn(
                  'py-3 px-4 rounded-xl text-base font-medium transition-all duration-300',
                  isActive
                    ? 'bg-gradient-to-r from-[#7C3AED]/10 to-[#06B6D4]/10 text-[#7C3AED]'
                    : 'text-[#64748B] hover:bg-[#F3F4F6] hover:text-[#1E293B]'
                )
              }
            >
              {link.name}
            </NavLink>
          ))}
          {/* Mobile Language Toggle */}
          <button
            onClick={toggleLanguage}
            className="mt-4 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#7C3AED]/10 hover:bg-[#7C3AED]/20 text-[#7C3AED] font-medium transition-all duration-300"
          >
            <Globe size={18} />
            <span>{language === 'en' ? '한국어로 보기' : 'View in English'}</span>
          </button>
          <div className="mt-3 pt-3 border-t border-black/5">
            <Button className="w-full" size="lg" asChild>
              <NavLink to="/contact">{t('nav.getStarted')}</NavLink>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
