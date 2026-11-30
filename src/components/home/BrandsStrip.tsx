import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, MessageCircle, Sparkles } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { getWhatsAppUrl } from '../../utils/whatsapp';
import { BRANDS_DATA } from './BrandLogos';

const ORBIT_ANGLES = [-90, -30, 30, 90, 150, 210];

export default function BrandsStrip() {
  const { ref, isInView } = useScrollAnimation<HTMLElement>({ threshold: 0.15 });
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const activeBrand = BRANDS_DATA[activeIndex];

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % BRANDS_DATA.length);
    }, 3400);
    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-surface py-16 sm:py-24"
    >
      {/* Subtle background tyre-track radial accent */}
      <div
        className="pointer-events-none absolute -right-40 top-1/2 h-[480px] w-[480px] -translate-y-1/2 rounded-full opacity-50 blur-3xl transition-colors duration-700"
        style={{ backgroundColor: activeBrand.bgTint }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-red/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-brand-red">
            <Sparkles className="h-3.5 w-3.5" />
            Authorized Multi-Brand Dealer
          </span>
          <h2 className="mt-3 text-3xl font-bold text-navy-dark sm:text-4xl">
            6 Iconic Tyre Brands, One Trusted Roof
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-cool-grey">
            Spin through our brands or tap any badge on the wheel to explore what fits your drive best.
          </p>
        </motion.div>

        {/* Interactive Wheel + Spotlight Layout */}
        <div
          className="mt-12 grid items-center gap-10 lg:grid-cols-12 lg:gap-12"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Left: Interactive Orbital Tyre Wheel (Desktop / Tablet) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="hidden sm:flex lg:col-span-6 justify-center"
          >
            <div className="relative flex h-[410px] w-[410px] items-center justify-center">
              {/* Outer Dark Tyre Ring */}
              <div className="absolute inset-4 rounded-full border-[14px] border-navy-dark/90 shadow-inner" />
              {/* Rotating Dashed Tread Track */}
              <div className="absolute inset-8 animate-[spin_28s_linear_infinite] rounded-full border-2 border-dashed border-navy-dark/25" />
              {/* Inner Soft Glow Ring */}
              <div
                className="absolute inset-20 rounded-full transition-colors duration-500"
                style={{ backgroundColor: activeBrand.bgTint }}
              />

              {/* Central Hub */}
              <div className="relative z-10 flex h-32 w-32 flex-col items-center justify-center rounded-full border-4 border-white bg-navy-dark text-center text-white shadow-2xl">
                <span className="text-[10px] font-semibold uppercase tracking-widest text-white/60">
                  Selected
                </span>
                <span className="mt-0.5 text-lg font-extrabold tracking-tight text-white">
                  {activeBrand.name}
                </span>
                <span
                  className="mt-1.5 h-1 w-8 rounded-full transition-colors duration-500"
                  style={{ backgroundColor: activeBrand.accent }}
                />
              </div>

              {/* 6 Orbital Brand Nodes */}
              {BRANDS_DATA.map((brand, idx) => {
                const angleRad = (ORBIT_ANGLES[idx] * Math.PI) / 180;
                const radius = 160;
                const x = Math.cos(angleRad) * radius;
                const y = Math.sin(angleRad) * radius;
                const isActive = idx === activeIndex;

                return (
                  <button
                    key={brand.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    style={{
                      transform: `translate(${String(x)}px, ${String(y)}px)`,
                      boxShadow: isActive ? `0 12px 30px -6px ${brand.glowColor}` : undefined,
                    }}
                    className={`absolute z-20 flex h-16 w-30 items-center justify-center overflow-hidden rounded-2xl border-2 bg-white px-2.5 py-2 shadow-md transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'scale-115 border-brand-red ring-4 ring-brand-red/15'
                        : 'border-slate-200/80 opacity-90 hover:scale-105 hover:opacity-100 hover:border-navy-dark/30'
                    }`}
                    aria-label={`Select ${brand.name}`}
                  >
                    <img
                      src={brand.logoSrc}
                      alt={brand.name}
                      className={`max-h-10 w-auto object-contain ${brand.hasDarkBg ? 'rounded-md' : ''}`}
                    />
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Mobile Staggered Honeycomb-style Pills */}
          <div className="grid grid-cols-2 gap-3 sm:hidden">
            {BRANDS_DATA.map((brand, idx) => {
              const isActive = idx === activeIndex;
              const isOffset = idx % 2 === 1;
              return (
                <button
                  key={brand.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  style={{
                    boxShadow: isActive ? `0 10px 24px -6px ${brand.glowColor}` : undefined,
                  }}
                  className={`flex h-16 items-center justify-center rounded-2xl border-2 bg-white px-3 py-2.5 shadow-sm transition-all ${
                    isOffset ? 'translate-y-2' : ''
                  } ${
                    isActive
                      ? 'border-brand-red ring-2 ring-brand-red/15'
                      : 'border-slate-200/80 opacity-90'
                  }`}
                >
                  <img
                    src={brand.logoSrc}
                    alt={brand.name}
                    className={`max-h-9 w-auto object-contain ${brand.hasDarkBg ? 'rounded-md' : ''}`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Dynamic Glowing Brand Spotlight Card */}
          <div className="relative lg:col-span-6">
            {/* Ambient Glow Aura behind Spotlight Card */}
            <div
              className="pointer-events-none absolute -inset-2 rounded-3xl opacity-55 blur-2xl transition-colors duration-700"
              style={{ backgroundColor: activeBrand.glowColor }}
            />

            <div className="relative overflow-hidden rounded-3xl border border-white/80 bg-white/95 p-7 shadow-2xl backdrop-blur-sm sm:p-9">
              {/* Top Accent Strip */}
              <div
                className="absolute inset-x-0 top-0 h-1.5 transition-colors duration-500"
                style={{ backgroundColor: activeBrand.accent }}
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeBrand.id}
                  initial={{ opacity: 0, y: 16, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.98 }}
                  transition={{ duration: 0.32, ease: 'easeOut' }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex h-16 items-center rounded-2xl border border-slate-100 bg-surface/80 px-4 py-2.5 shadow-inner">
                      <img
                        src={activeBrand.logoSrc}
                        alt={activeBrand.name}
                        className={`max-h-11 w-auto object-contain ${activeBrand.hasDarkBg ? 'rounded-lg' : ''}`}
                      />
                    </div>
                    <span className="rounded-full bg-navy-dark/5 px-3 py-1 text-xs font-semibold text-navy-dark">
                      {String(activeIndex + 1)} / {String(BRANDS_DATA.length)}
                    </span>
                  </div>

                  <p
                    className="mt-5 text-sm font-bold uppercase tracking-wider"
                    style={{ color: activeBrand.accent === '#EAB308' ? '#B45309' : activeBrand.accent }}
                  >
                    {activeBrand.tagline}
                  </p>

                  <p className="mt-2 text-base leading-relaxed text-cool-grey">
                    {activeBrand.specialty}
                  </p>

                  {/* Supported Vehicle Tags */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {activeBrand.vehicles.map((vehicle) => (
                      <span
                        key={vehicle}
                        className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1.5 text-xs font-semibold text-navy-dark"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-brand-red" />
                        {vehicle}
                      </span>
                    ))}
                  </div>

                  {/* Action Row */}
                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
                    <a
                      href={getWhatsAppUrl(
                        `Hi Aadinath Tyres, I want to enquire about ${activeBrand.name} tyres for my vehicle.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-brand-red px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-brand-red/25 transition hover:scale-[1.02] hover:bg-brand-red-dark"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Enquire {activeBrand.name} on WhatsApp
                    </a>

                    {/* Quick Dot Selector */}
                    <div className="flex items-center gap-1.5">
                      {BRANDS_DATA.map((b, idx) => (
                        <button
                          key={b.id}
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          aria-label={`Show ${b.name}`}
                          className={`h-2.5 rounded-full transition-all cursor-pointer ${
                            idx === activeIndex
                              ? 'w-7 bg-brand-red'
                              : 'w-2.5 bg-slate-200 hover:bg-slate-300'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
