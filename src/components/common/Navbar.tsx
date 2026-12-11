import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Phone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { shopInfo } from '../../data/shopInfo';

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
        className="sticky top-0 z-40 border-b-2 border-border bg-white"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <Link to="/" className="group flex shrink-0 items-center" aria-label={`${shopInfo.name} - Home`}>
            <img
              src="/logo.png"
              alt=""
              className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105 sm:h-11"
            />
          </Link>

          {/* Desktop Navigation — industrial bold uppercase */}
          <nav
            className="hidden items-center gap-6 lg:flex"
            aria-label="Main Navigation"
          >
            {navLinks.map((link) => {
              const active = isLinkActive(link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`py-6 text-[11px] font-bold tracking-widest uppercase transition-colors ${
                    active ? 'text-orange' : 'text-fg hover:text-orange'
                  }`}
                >
                  {link.label.toUpperCase()}
                </Link>
              );
            })}
          </nav>

          {/* Right CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href={shopInfo.phoneHref}
              className="hidden items-center gap-2 border-2 border-fg bg-fg px-5 py-2.5 text-sm font-bold text-white transition hover:bg-white hover:text-fg sm:inline-flex"
            >
              <Phone className="h-4 w-4" />
              Call Now
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex items-center justify-center border-2 border-fg px-3 py-2 text-fg transition hover:bg-fg hover:text-white lg:hidden"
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
              className="overflow-hidden border-t border-border bg-white lg:hidden"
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
                      `block px-3 py-3 text-sm font-medium transition ${
                        isActive
                          ? 'border-l-4 border-orange bg-orange-light text-orange'
                          : 'text-fg-muted hover:bg-bg-alt hover:text-fg'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
                <a
                  href={shopInfo.phoneHref}
                  className="mt-3 flex items-center justify-center gap-2 rounded bg-orange px-4 py-3 text-sm font-semibold text-white"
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
