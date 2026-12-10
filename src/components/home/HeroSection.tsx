import { motion } from 'framer-motion';
import { ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { shopInfo } from '../../data/shopInfo';
import { getWhatsAppUrl } from '../../utils/whatsapp';
import HeroBackground from './HeroBackground';

/* ---------- High-Detail Performance Alloy Wheel & Brake Showcase ---------- */
function PerformanceWheelShowcase() {
  return (
    <div className="relative flex items-center justify-center">
      {/* Pulsing Crimson Aura */}
      <div className="absolute h-64 w-64 animate-pulse rounded-full bg-brand-red/20 blur-3xl sm:h-76 sm:w-76" />

      {/* Outer Telemetry Ring */}
      <svg
        viewBox="0 0 320 320"
        className="absolute h-64 w-64 animate-[spin_28s_linear_infinite_reverse] opacity-65 sm:h-76 sm:w-76"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle
          cx="160"
          cy="160"
          r="152"
          fill="none"
          stroke="url(#heroHudRing)"
          strokeWidth="1.5"
          strokeDasharray="18 10 4 10"
        />
        <defs>
          <linearGradient id="heroHudRing" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E8162B" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#E8162B" stopOpacity="0.85" />
          </linearGradient>
        </defs>
      </svg>

      {/* Main Wheel Assembly */}
      <div className="relative h-52 w-52 sm:h-64 sm:w-64">
        {/* Stationary Red Brake Caliper */}
        <svg
          viewBox="0 0 240 240"
          className="absolute inset-0 h-full w-full drop-shadow-[0_0_16px_rgba(232,22,43,0.45)]"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <circle cx="120" cy="120" r="64" fill="#1F2937" stroke="#4B5563" strokeWidth="2" />
          <circle cx="120" cy="120" r="56" fill="none" stroke="#374151" strokeWidth="6" />
          <path
            d="M156 66 C174 78, 184 98, 182 120 L164 118 C165 102, 158 88, 145 79 Z"
            fill="#E8162B"
            stroke="#991B1B"
            strokeWidth="1.5"
          />
          <circle cx="168" cy="92" r="2.5" fill="#FCA5A5" />
          <circle cx="172" cy="105" r="2.5" fill="#FCA5A5" />
        </svg>

        {/* Spinning Tyre + Split-Spoke Metallic Alloy Rim */}
        <svg
          viewBox="0 0 240 240"
          className="relative h-full w-full animate-[spin_8s_linear_infinite] drop-shadow-[0_20px_35px_rgba(0,0,0,0.65)]"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Spinning performance tyre and alloy wheel"
        >
          <defs>
            <radialGradient id="tyreRubber" cx="50%" cy="50%" r="50%">
              <stop offset="62%" stopColor="#111318" />
              <stop offset="82%" stopColor="#1E222B" />
              <stop offset="94%" stopColor="#121419" />
              <stop offset="100%" stopColor="#090A0D" />
            </radialGradient>
            <linearGradient id="alloyMetal" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F3F4F6" />
              <stop offset="45%" stopColor="#9CA3AF" />
              <stop offset="100%" stopColor="#374151" />
            </linearGradient>
          </defs>

          <circle cx="120" cy="120" r="114" fill="url(#tyreRubber)" />
          <circle cx="120" cy="120" r="106" fill="none" stroke="#262A34" strokeWidth="1.5" />
          <circle cx="120" cy="120" r="95" fill="none" stroke="#262A34" strokeWidth="1" strokeDasharray="16 8" />
          <circle cx="120" cy="120" r="82" fill="none" stroke="#E8162B" strokeWidth="2.5" opacity="0.85" />
          <circle cx="120" cy="120" r="79" fill="none" stroke="url(#alloyMetal)" strokeWidth="4" />

          {Array.from({ length: 5 }).map((_, i) => {
            const deg = i * 72;
            return (
              <g key={`y-spoke-${String(i)}`} transform={`rotate(${String(deg)} 120 120)`}>
                <path
                  d="M114 104 L106 43 L113 43 L120 82 L127 43 L134 43 L126 104 Z"
                  fill="url(#alloyMetal)"
                />
                <path
                  d="M118 98 L111 45 L114 45 L120 80 L126 45 L129 45 L122 98 Z"
                  fill="#E5E7EB"
                  opacity="0.7"
                />
              </g>
            );
          })}

          {Array.from({ length: 5 }).map((_, i) => {
            const angle = ((i * 72 - 54) * Math.PI) / 180;
            const cx = 120 + 21 * Math.cos(angle);
            const cy = 120 + 21 * Math.sin(angle);
            return (
              <circle
                key={`lug-${String(i)}`}
                cx={cx}
                cy={cy}
                r="3.2"
                fill="#D1D5DB"
                stroke="#1F2937"
                strokeWidth="1"
              />
            );
          })}

          <circle cx="120" cy="120" r="14" fill="#0F1F3D" stroke="#E8162B" strokeWidth="2.5" />
          <circle cx="120" cy="120" r="6" fill="#E8162B" />
        </svg>
      </div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section className="bg-white">
      {/* Top Editorial Intro Header (inspired by Screenshot 4) */}
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-12 sm:px-6 sm:pb-12 sm:pt-16 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-navy-dark/70">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-red" />
            Your Local Tyre &amp; Wheel Specialists • Chitri, Dungarpur
          </span>

          <div className="mt-4 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <h1 className="font-sans text-5xl font-bold leading-[1.04] tracking-tight text-navy-dark sm:text-6xl lg:text-7xl">
              Good tyres.
              <br />
              Better <span className="font-display italic font-bold text-brand-red">journeys.</span>
            </h1>

            <div className="max-w-md space-y-5">
              <p className="text-base leading-relaxed text-cool-grey sm:text-lg">
                From a fresh set of tyres to a smoother ride. We keep your wheels — and your day —
                moving with 6 trusted brands.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-red px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-red/25 transition hover:bg-brand-red-dark"
                >
                  Explore our tyres
                  <ArrowUpRight className="h-4 w-4" />
                </Link>

                <a
                  href={shopInfo.phoneHref}
                  className="inline-flex items-center gap-2 rounded-xl border border-navy-dark/20 bg-white px-5 py-3.5 text-sm font-bold text-navy-dark transition hover:border-navy-dark"
                >
                  <Phone className="h-4 w-4 text-brand-red" />
                  Call Now
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Framed Dark Automotive Showcase Block (inspired by Screenshot 1 + 4) */}
      <div className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="relative overflow-hidden rounded-3xl bg-navy-dark shadow-2xl"
        >
          {/* 60fps Highway Speed-Streak Canvas Backdrop */}
          <HeroBackground />

          <div className="relative z-10 grid items-center gap-10 px-6 py-12 sm:px-10 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-14">
            {/* Left: Spinning Alloy Wheel Showcase */}
            <div className="flex flex-col items-center justify-center lg:col-span-5">
              <PerformanceWheelShowcase />
              <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.24em] text-white/50">
                The right fit makes all the difference.
              </p>
            </div>

            {/* Right: Editorial Tyre Fit Message (Screenshot 1 inspiration) */}
            <div className="text-center lg:col-span-7 lg:text-left">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-brand-red">
                Tyres That Fit Your Life
              </span>

              <h2 className="mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                Your car. Your roads.{' '}
                <span className="italic text-white">Your right tyre.</span>
              </h2>

              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base lg:mx-0">
                Daily commutes, family trips, or highway hauls — we help you find genuine tyres
                that suit the way you drive, without the guesswork.
              </p>

              {/* Clean Rectangular Tags */}
              <div className="mt-6 flex flex-wrap justify-center gap-2.5 lg:justify-start">
                {['Everyday comfort', 'Wet-weather grip', 'Value & performance'].map((tag) => (
                  <span
                    key={tag}
                    className="border border-white/20 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/85 backdrop-blur-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action + Sidewall Tip */}
              <div className="mt-8 flex flex-col items-center gap-4 border-t border-white/15 pt-6 sm:flex-row sm:justify-between lg:justify-start lg:gap-8">
                <a
                  href={getWhatsAppUrl(
                    'Hi Aadinath Tyres, I want to find the right tyre for my vehicle.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border-b-2 border-brand-red pb-1 text-sm font-bold text-white transition hover:text-brand-red"
                >
                  <MessageCircle className="h-4 w-4 text-brand-red" />
                  Let&apos;s find your fit on WhatsApp
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <p className="text-xs text-white/55">
                  Tip: Size is printed on your sidewall — e.g.{' '}
                  <span className="font-mono font-semibold text-white/85">205 / 55 R16</span>
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
