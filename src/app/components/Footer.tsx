import React from 'react';
import { NavLink } from 'react-router-dom';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, Sparkles, Clock, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#0F172A] text-white pt-20 pb-8 font-['Inter',sans-serif] relative overflow-hidden">
      {/* Background Gradient Orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#7C3AED]/20 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#06B6D4]/20 rounded-full blur-[100px]" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Logo & Description */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-[#7C3AED] to-[#06B6D4] p-2.5 rounded-xl shadow-lg">
                <Sparkles size={22} className="text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-['Plus_Jakarta_Sans',sans-serif] font-bold text-xl leading-none">Newton</span>
                <span className="font-semibold text-xs text-[#7C3AED] leading-none tracking-[0.2em] uppercase">School</span>
              </div>
            </div>
            <p className="text-[#94A3B8] text-sm leading-relaxed max-w-xs">
              {t('footer.description')}
            </p>
            <div className="flex gap-3">
              {[
                { icon: Facebook, href: '#', hover: 'hover:bg-[#1877F2]' },
                { icon: Instagram, href: '#', hover: 'hover:bg-gradient-to-br hover:from-[#833AB4] hover:via-[#E1306C] hover:to-[#F77737]' },
                { icon: Twitter, href: '#', hover: 'hover:bg-[#1DA1F2]' },
              ].map(({ icon: Icon, href, hover }, i) => (
                <a
                  key={i}
                  href={href}
                  className={`bg-white/5 p-3 rounded-xl transition-all duration-300 hover:scale-110 ${hover}`}
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-['Plus_Jakarta_Sans',sans-serif] font-bold text-base mb-6 text-white">
              {t('footer.quickLinks')}
            </h4>
            <ul className="space-y-3">
              {[
                { path: '/about', name: t('nav.about') },
                { path: '/curriculum', name: t('nav.curriculum') },
                { path: '/facilities', name: t('nav.facilities') },
                { path: '/success-stories', name: t('nav.success') },
                { path: '/contact', name: t('nav.contact') },
              ].map((link) => (
                <li key={link.path}>
                  <NavLink
                    to={link.path}
                    className="flex items-center gap-2 text-[#94A3B8] hover:text-white transition-colors duration-300 group"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-['Plus_Jakarta_Sans',sans-serif] font-bold text-base mb-6 text-white">
              {t('footer.contactUs')}
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="bg-white/5 p-2 rounded-lg mt-0.5">
                  <MapPin size={16} className="text-[#7C3AED]" />
                </div>
                <span className="text-[#94A3B8] text-sm">2175 Lemoine Ave #304,<br />Fort Lee, NJ 07024</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="bg-white/5 p-2 rounded-lg">
                  <Phone size={16} className="text-[#7C3AED]" />
                </div>
                <span className="text-[#94A3B8] text-sm">(201) 252-7252</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="bg-white/5 p-2 rounded-lg">
                  <Mail size={16} className="text-[#7C3AED]" />
                </div>
                <span className="text-[#94A3B8] text-sm">Kenny@newtonschool.net</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-white/5 p-2 rounded-lg mt-0.5">
                  <Clock size={16} className="text-[#7C3AED]" />
                </div>
                <div className="flex flex-col text-[#94A3B8] text-sm">
                  <span>{t('footer.hours.weekday')}</span>
                  <span>{t('footer.hours.weekend')}</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Location */}
          <div>
            <h4 className="font-['Plus_Jakarta_Sans',sans-serif] font-bold text-base mb-6 text-white">
              {t('footer.location')}
            </h4>
            <div className="rounded-2xl overflow-hidden h-40 bg-white/5 relative group cursor-pointer border border-white/10 hover:border-[#7C3AED]/50 transition-colors duration-300">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3019.558368943644!2d-73.96886492415135!3d40.86632497137107!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2f6d0b64c0001%3A0x6c00000000000000!2s2175%20Lemoine%20Ave%20%23304%2C%20Fort%20Lee%2C%20NJ%2007024!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{border:0}}
                allowFullScreen={true}
                loading="lazy"
                className="opacity-60 hover:opacity-100 transition-opacity duration-300"
              ></iframe>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#64748B] text-sm">
            © {new Date().getFullYear()} {t('footer.copyright')}
          </p>
          <div className="flex gap-6 text-sm text-[#64748B]">
            <NavLink to="/policy" className="hover:text-white transition-colors duration-300">
              {t('footer.privacy')}
            </NavLink>
            <NavLink to="/policy" className="hover:text-white transition-colors duration-300">
              {t('footer.terms')}
            </NavLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
