import { Link } from 'react-router-dom';
import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { shopInfo } from '../../data/shopInfo';
import { getWhatsAppUrl } from '../../utils/whatsapp';

const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/products', label: 'Products & Tyres' },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact Us' },
];

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-navy-mid text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        {/* Shop Brand & About */}
        <div>
          <img
            src="/logo-light.png"
            alt={shopInfo.name}
            className="h-12 w-auto object-contain"
          />
          <p className="mt-3 text-sm leading-relaxed text-white/75">
            {shopInfo.tagline}. Your trusted local destination for car, bike, truck, and tractor
            tyres across top brands, backed by expert wheel care.
          </p>
          <a
            href={getWhatsAppUrl('Hi Aadinath Tyres, I would like to enquire about tyres.')}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-brand-red px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-red-dark"
          >
            <MessageCircle className="h-4 w-4" />
            Chat on WhatsApp
          </a>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-display text-lg font-semibold text-white">Quick Links</h4>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
            {quickLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-white/75 transition hover:text-white hover:underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact & Timings */}
        <div>
          <h4 className="font-display text-lg font-semibold text-white">Visit or Call</h4>
          <ul className="mt-3 space-y-3 text-sm text-white/80">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
              <span>{shopInfo.address}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-brand-red" />
              <a href={shopInfo.phoneHref} className="hover:text-white">
                {shopInfo.phoneDisplay}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
              <span>{shopInfo.timings}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 bg-navy-dark">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-white/60 sm:flex-row sm:px-6 lg:px-8">
          <p>
            &copy; {currentYear} {shopInfo.name}. All rights reserved.
          </p>
          <p>Multi-Brand Tyre Shop &amp; Wheel Services</p>
        </div>
      </div>
    </footer>
  );
}
