import { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Phone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { shopInfo } from '../../data/shopInfo';
import GooeyNav from './GooeyNav';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/products', label: 'Products' },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
];

const gooeyItems = navLinks.map((link) => ({ label: link.label }));

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const activeIndex = Math.max(
    0,
    navLinks.findIndex((link) =>
      link.to === '/' ? pathname === '/' : pathname === link.to || pathname.startsWith(`${link.to}/`)
    )
  );

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 text-navy-dark shadow-sm backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <img
            src="/logo.png"
            alt={shopInfo.name}
            className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105 sm:h-11"
          />
        </Link>

        {/* Desktop Links (React Bits GooeyNav) */}
        <div className="hidden lg:flex">
          <GooeyNav
            items={gooeyItems}
            activeIndex={activeIndex}
            onChange={(index) => navigate(navLinks[index].to)}
            theme="light"
            size="sm"
            frame={false}
            color="#E8162B"
            activeTextColor="#FFFFFF"
            colors={['#E8162B', '#FF4D5E', '#0F1F3D']}
            particleCount={15}
            spread={56}
            animationTime={600}
            timeVariance={300}
            gooeyness={0.5}
            wobble={0.5}
            hoverEffect={true}
          />
        </div>

        {/* Desktop Call CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={shopInfo.phoneHref}
            className="hidden items-center gap-2 rounded-lg bg-brand-red px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-red-dark sm:inline-flex"
          >
            <Phone className="h-4 w-4" />
            Call Now
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg p-2 text-navy-dark hover:bg-surface lg:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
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
            className="overflow-hidden border-t border-slate-200 bg-white lg:hidden"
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
                    `block rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                      isActive
                        ? 'bg-brand-red text-white'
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
    </header>
  );
}
