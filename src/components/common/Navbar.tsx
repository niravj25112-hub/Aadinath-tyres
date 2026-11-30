import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { shopInfo } from '../../data/shopInfo';
import { getWhatsAppUrl } from '../../utils/whatsapp';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/products', label: 'Products' },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  const isLinkActive = (to: string) =>
    to === '/' ? pathname === '/' : pathname === to || pathname.startsWith(`${to}/`);

  return (
    <header className="sticky top-3 z-40 px-3 sm:px-6">
      <div className="mx-auto max-w-7xl">
        {/* Floating Frosted Glass Pill */}
        <div className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white/90 px-4 py-2.5 text-navy-dark shadow-[0_12px_35px_-10px_rgba(15,31,61,0.18)] backdrop-blur-xl sm:px-6">
          {/* Brand Logo */}
          <Link to="/" className="group flex shrink-0 items-center">
            <img
              src="/logo.png"
              alt={shopInfo.name}
              className="h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-105 sm:h-10"
            />
          </Link>

          {/* Desktop Navigation with Sliding Red Pill */}
          <nav
            className="hidden items-center gap-1 rounded-xl bg-surface/80 p-1 lg:flex"
            aria-label="Main Navigation"
          >
            {navLinks.map((link) => {
              const active = isLinkActive(link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`relative rounded-lg px-3.5 py-1.5 text-sm font-semibold transition-colors duration-200 ${
                    active
                      ? 'text-white'
                      : 'text-navy-dark/75 hover:text-navy-dark'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="floating-nav-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-brand-red shadow-[0_4px_14px_rgba(232,22,43,0.38)]"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Actions: WhatsApp + Call Now + Mobile Toggle */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <a
              href={getWhatsAppUrl('Hi Aadinath Tyres, I would like to enquire about tyres.')}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="hidden items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700 transition hover:bg-emerald-600 hover:text-white sm:inline-flex"
            >
              <MessageCircle className="h-4 w-4" />
              <span className="hidden xl:inline">WhatsApp</span>
            </a>

            <a
              href={shopInfo.phoneHref}
              className="hidden items-center gap-2 rounded-xl bg-brand-red px-4 py-2 text-sm font-semibold text-white shadow-md shadow-brand-red/25 transition hover:scale-[1.02] hover:bg-brand-red-dark sm:inline-flex"
            >
              <Phone className="h-4 w-4" />
              Call Now
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex items-center justify-center rounded-xl p-2 text-navy-dark transition hover:bg-surface lg:hidden"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Floating Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              initial={{ height: 0, opacity: 0, y: -6 }}
              animate={{ height: 'auto', opacity: 1, y: 0 }}
              exit={{ height: 0, opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="mt-2 overflow-hidden rounded-2xl border border-slate-200/80 bg-white/95 shadow-2xl backdrop-blur-xl lg:hidden"
              aria-label="Mobile Navigation"
            >
              <div className="space-y-1 px-4 py-4">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `block rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                        isActive
                          ? 'bg-brand-red text-white shadow-sm'
                          : 'text-navy-dark/80 hover:bg-surface hover:text-navy-dark'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
                <div className="mt-3 grid grid-cols-2 gap-2 pt-2">
                  <a
                    href={getWhatsAppUrl('Hi Aadinath Tyres, I would like to enquire about tyres.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-3 py-2.5 text-sm font-semibold text-white"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                  </a>
                  <a
                    href={shopInfo.phoneHref}
                    className="flex items-center justify-center gap-2 rounded-xl bg-brand-red px-3 py-2.5 text-sm font-semibold text-white"
                  >
                    <Phone className="h-4 w-4" />
                    Call Now
                  </a>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
