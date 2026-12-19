import React, { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Menu, X } from 'lucide-react';
import Logo from './Logo';
import WhatsAppIcon from './WhatsAppIcon';
import { SERVICES } from '../data/servicesData';
import { getWhatsAppUrl } from '../config/siteConfig';
import { navigate } from '../router';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '/' },
  { id: 'about', label: 'About Us', href: '/about' },
  { id: 'services', label: 'Services', href: '/services', hasDropdown: true },
  { id: 'projects', label: 'Projects', href: '/projects' },
  { id: 'contact', label: 'Contact Us', href: '/contact' },
];

export default function Navbar({ path = '/', onSelectService }) {
  const activeNav = path === '/' ? 'home' : path.replace('/', '').split('/')[0];
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);

    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setServicesOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleLinkClick = () => {
    setServicesOpen(false);
    setMobileOpen(false);
  };

  const handleServicePick = (service) => {
    setServicesOpen(false);
    setMobileOpen(false);
    if (onSelectService) onSelectService(service);
  };

  return (
    <header
      className={`sticky top-0 z-50 bg-white/95 backdrop-blur-md transition-shadow duration-300 ${
        scrolled ? 'shadow-md border-b border-slate-200/80' : 'shadow-sm border-b border-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-[74px]">
          {/* Left: Brand Logo */}
          <Logo />

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => {
              if (item.hasDropdown) {
                return (
                  <div
                    key={item.id}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => { setServicesOpen(false); navigate('/services'); }}
                      aria-expanded={servicesOpen}
                      aria-haspopup="true"
                      className={`inline-flex items-center gap-1 py-2 text-[14.5px] font-medium transition-colors cursor-pointer relative ${
                        activeNav === 'services'
                          ? 'text-[#0B2D4D] font-semibold'
                          : 'text-slate-700 hover:text-[#0B2D4D]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          servicesOpen ? 'rotate-180 text-[#F59E0B]' : ''
                        }`}
                      />
                      {activeNav === 'services' && (
                        <span className="absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full bg-[#F59E0B]" />
                      )}
                    </button>

                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.18 }}
                          className="absolute left-0 top-full pt-2 w-64 z-50"
                        >
                          <div className="bg-white rounded-xl shadow-xl border border-slate-100 py-2 overflow-hidden">
                            <div className="px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                              Our Core Services
                            </div>
                            {SERVICES.map((service) => (
                              <button
                                key={service.id}
                                type="button"
                                onClick={() => handleServicePick(service)}
                                className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-[#F5F7FA] hover:text-[#0B2D4D] flex items-center justify-between transition-colors cursor-pointer group"
                              >
                                <span className="font-medium">{service.title}</span>
                                <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] opacity-0 group-hover:opacity-100 transition-opacity" />
                              </button>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => handleLinkClick(item.id)}
                  className={`py-2 text-[14.5px] font-medium transition-colors relative ${
                    activeNav === item.id
                      ? 'text-[#0B2D4D] font-semibold'
                      : 'text-slate-700 hover:text-[#0B2D4D]'
                  }`}
                >
                  {item.label}
                  {activeNav === item.id && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full bg-[#F59E0B]" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right: Green WhatsApp CTA + Mobile Quick Action & Menu Toggle */}
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="sm:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#16C45B] hover:bg-[#13ae50] text-white shadow-sm active:scale-95 transition-transform"
            >
              <WhatsAppIcon className="w-5 h-5" />
            </a>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 bg-[#16C45B] hover:bg-[#13ae50] text-white font-semibold text-sm px-4 sm:px-5 py-2.5 rounded-full shadow-sm hover:shadow transition-all duration-200 active:scale-[0.98]"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#0B2D4D] hover:bg-slate-100 transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden overflow-hidden bg-white border-t border-slate-100 shadow-lg"
          >
            <nav className="px-4 py-4 space-y-1" aria-label="Mobile Navigation">
              {NAV_ITEMS.map((item) => {
                if (item.hasDropdown) {
                  return (
                    <div key={item.id} className="rounded-lg overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setMobileServicesOpen((prev) => !prev)}
                        className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-semibold text-[#0B2D4D] hover:bg-[#F5F7FA] rounded-lg cursor-pointer"
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${
                            mobileServicesOpen ? 'rotate-180 text-[#F59E0B]' : ''
                          }`}
                        />
                      </button>
                      <AnimatePresence>
                        {mobileServicesOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="pl-4 pr-2 pb-2 space-y-1 overflow-hidden"
                          >
                            {SERVICES.map((service) => (
                              <button
                                key={service.id}
                                type="button"
                                onClick={() => handleServicePick(service)}
                                className="w-full text-left px-3 py-2 text-sm text-slate-600 hover:text-[#0B2D4D] hover:bg-[#F5F7FA] rounded-md flex items-center gap-2 cursor-pointer"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]" />
                                <span>{service.title}</span>
                              </button>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => handleLinkClick(item.id)}
                    className={`block px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                      activeNav === item.id
                        ? 'bg-[#F5F7FA] text-[#0B2D4D] border-l-4 border-[#F59E0B]'
                        : 'text-slate-700 hover:bg-[#F5F7FA] hover:text-[#0B2D4D]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}

              <div className="pt-3 border-t border-slate-100">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#16C45B] hover:bg-[#13ae50] text-white font-semibold text-sm px-4 py-3 rounded-full shadow-sm"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
