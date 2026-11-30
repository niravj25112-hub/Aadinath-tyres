import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Clock, MapPin, Menu, MessageCircle, Phone, ShieldCheck, X } from 'lucide-react';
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

function TickerItems() {
  return (
    <div className="flex shrink-0 items-center gap-8 px-4">
      <span className="flex items-center gap-1.5 whitespace-nowrap">
        <MapPin className="h-3.5 w-3.5 text-brand-red" />
        {shopInfo.address}
      </span>
      <span className="text-brand-red">•</span>
      <span className="flex items-center gap-1.5 whitespace-nowrap">
        <Clock className="h-3.5 w-3.5 text-brand-red" />
        {shopInfo.timings}
      </span>
      <span className="text-brand-red">•</span>
      <a
        href={shopInfo.phoneHref}
        className="flex items-center gap-1.5 whitespace-nowrap font-semibold text-white transition hover:text-brand-red"
      >
        <Phone className="h-3.5 w-3.5 text-brand-red" />
        Call: {shopInfo.phoneDisplay}
      </a>
      <span className="text-brand-red">•</span>
      <a
        href={getWhatsAppUrl('Hi Aadinath Tyres, I would like to enquire about tyres.')}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-1.5 whitespace-nowrap font-semibold text-emerald-400 transition hover:text-emerald-300"
      >
        <MessageCircle className="h-3.5 w-3.5" />
        WhatsApp: +91 94130 16262
      </a>
      <span className="text-brand-red">•</span>
      <span className="flex items-center gap-1.5 whitespace-nowrap">
        <ShieldCheck className="h-3.5 w-3.5 text-brand-red" />
        Authorized: MRF • CEAT • Yokohama • Goodyear • JK Tyre • Bridgestone
      </span>
      <span className="text-brand-red">•</span>
    </div>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isAtTop, setIsAtTop] = useState(true);
  const [cursorNearTop, setCursorNearTop] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const { pathname } = useLocation();

  const isVisible = isAtTop || cursorNearTop || isHovered || mobileOpen;

  useEffect(() => {
    const handleScroll = () => {
      setIsAtTop(window.scrollY < 50);
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (e.clientY <= 85) {
        setCursorNearTop(true);
      } else if (e.clientY > 130) {
        setCursorNearTop(false);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const isLinkActive = (to: string) =>
    to === '/' ? pathname === '/' : pathname === to || pathname.startsWith(`${to}/`);

  return (
    <>
      {/* Invisible top-edge hover sensor to reveal navbar when scrolled */}
      <div
        onMouseEnter={() => setCursorNearTop(true)}
        className="fixed inset-x-0 top-0 z-30 h-5"
        aria-hidden="true"
      />

      <motion.header
        initial={false}
        animate={{ y: isVisible ? 0 : '-105%' }}
        transition={{ duration: 0.28, ease: 'easeInOut' }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="sticky top-0 z-40 shadow-sm"
      >
        {/* Top Tier: Moving TV-News Style Ticker Strip */}
        <div className="relative overflow-hidden bg-navy-dark py-1.5 text-xs text-white/90">
          {/* Left & Right Subtle Edge Fades */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-navy-dark to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-navy-dark to-transparent" />

          <div className="animate-ticker-ltr items-center">
            <TickerItems />
            <TickerItems />
          </div>
        </div>

        {/* Main Tier: Clean White Dealership Bar */}
        <div className="border-b border-slate-200 bg-white/95 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
            {/* Brand Logo */}
            <Link to="/" className="group flex shrink-0 items-center">
              <img
                src="/logo.png"
                alt={shopInfo.name}
                className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105 sm:h-11"
              />
            </Link>

            {/* Desktop Navigation with Animated Red Underline */}
            <nav
              className="hidden items-center gap-7 lg:flex"
              aria-label="Main Navigation"
            >
              {navLinks.map((link) => {
                const active = isLinkActive(link.to);
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`relative py-2 text-sm font-semibold tracking-wide transition-colors duration-200 ${
                      active
                        ? 'text-brand-red'
                        : 'text-navy-dark/80 hover:text-navy-dark'
                    }`}
                  >
                    {link.label}
                    {active && (
                      <motion.span
                        layoutId="dealership-nav-line"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-x-0 -bottom-0.5 h-[3px] rounded-full bg-brand-red"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right CTA + Mobile Toggle */}
            <div className="flex items-center gap-3">
              <a
                href={shopInfo.phoneHref}
                className="hidden items-center gap-2 rounded-lg bg-brand-red px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-brand-red-dark sm:inline-flex"
              >
                <Phone className="h-4 w-4" />
                Call Now
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                className="inline-flex items-center justify-center rounded-lg p-2 text-navy-dark transition hover:bg-surface lg:hidden"
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden border-b border-slate-200 bg-white lg:hidden"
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
                      `block rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
                        isActive
                          ? 'border-l-4 border-brand-red bg-brand-red/5 text-brand-red'
                          : 'text-navy-dark/80 hover:bg-surface hover:text-navy-dark'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
                <a
                  href={shopInfo.phoneHref}
                  className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-brand-red px-4 py-2.5 text-sm font-semibold text-white"
                >
                  <Phone className="h-4 w-4" />
                  Call {shopInfo.phoneDisplay}
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
