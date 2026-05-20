import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '@/lib/i18n';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { path: '/materials', key: 'nav.materials' },
  { path: '/applications', key: 'nav.applications' },
  { path: '/projects', key: 'nav.projects' },
  { path: '/sustainability', key: 'nav.sustainability' },
  { path: '/technical-library', key: 'nav.technical' },
  { path: '/journal', key: 'nav.journal' },
  { path: '/about', key: 'nav.about' },
  { path: '/contact', key: 'nav.contact' },
];

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [location]);

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-paper/95 backdrop-blur-md shadow-sm' : 'bg-transparent'}`}>
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 relative">
                <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
                  <rect x="2" y="2" width="12" height="28" rx="1" className="fill-bark" opacity="0.9" />
                  <rect x="10" y="6" width="12" height="24" rx="1" className="fill-clay" opacity="0.7" />
                  <rect x="18" y="2" width="12" height="28" rx="1" className="fill-moss" opacity="0.5" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-heading text-lg lg:text-xl font-semibold tracking-wide text-bark leading-tight">ARBORUM</span>
                <span className="text-[9px] font-mono tracking-[0.25em] text-bark/60 uppercase leading-none">Materials</span>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden xl:flex items-center gap-1">
              {navLinks.map(link => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3 py-2 text-sm font-body transition-colors duration-200 ${location.pathname === link.path ? 'text-clay font-medium' : 'text-bark/70 hover:text-bark'}`}
                >
                  {t(link.key)}
                </Link>
              ))}
            </nav>

            {/* Right side */}
            <div className="flex items-center gap-3">
              {/* Language switcher */}
              <div className="flex items-center border border-bark/15 rounded-sm overflow-hidden text-xs font-mono">
                <button
                  onClick={() => setLang('en')}
                  className={`px-2.5 py-1.5 transition-colors ${lang === 'en' ? 'bg-bark text-paper' : 'text-bark/60 hover:text-bark'}`}
                >
                  EN
                </button>
                <button
                  onClick={() => setLang('fr')}
                  className={`px-2.5 py-1.5 transition-colors ${lang === 'fr' ? 'bg-bark text-paper' : 'text-bark/60 hover:text-bark'}`}
                >
                  FR
                </button>
              </div>

              {/* Sample CTA desktop */}
              <Link
                to="/sample-request"
                className="hidden lg:inline-flex items-center px-5 py-2.5 bg-bark text-paper text-sm font-body font-medium tracking-wide hover:bg-umber transition-colors duration-300"
              >
                {t('nav.samples')}
              </Link>

              {/* Mobile menu toggle */}
              <button
                onClick={() => setOpen(!open)}
                className="xl:hidden p-2 text-bark"
                aria-label="Toggle menu"
              >
                {open ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-paper flex flex-col pt-20"
          >
            <nav className="flex-1 flex flex-col items-center justify-center gap-1 px-6">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.3 }}
                >
                  <Link
                    to={link.path}
                    className={`block text-2xl font-heading py-2 ${location.pathname === link.path ? 'text-clay' : 'text-bark/80 hover:text-bark'}`}
                  >
                    {t(link.key)}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="p-6">
              <Link
                to="/sample-request"
                className="block w-full text-center py-4 bg-bark text-paper text-lg font-body font-medium"
              >
                {t('nav.samples')}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}