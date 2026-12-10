import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, MessageCircle, Sparkles } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { getWhatsAppUrl } from '../../utils/whatsapp';
import { BRANDS_DATA, type BrandMeta } from './BrandLogos';

const topRowBrands = BRANDS_DATA;
const bottomRowBrands = [...BRANDS_DATA.slice(3), ...BRANDS_DATA.slice(0, 3)];

interface MarqueeCardProps {
  brand: BrandMeta;
  isActive: boolean;
  onSelect: () => void;
}

function MarqueeBrandCard({ brand, isActive, onSelect }: MarqueeCardProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`Select ${brand.name}`}
      aria-pressed={isActive}
      className={`group mx-2.5 flex h-24 w-48 shrink-0 cursor-pointer items-center justify-center rounded-2xl border px-5 py-4 backdrop-blur-md transition-all duration-300 sm:w-56 ${
        isActive
          ? 'border-brand-red bg-white shadow-[0_10px_28px_-6px_rgba(232,22,43,0.28)] ring-2 ring-brand-red/20'
          : 'border-slate-200/80 bg-white/90 shadow-sm hover:-translate-y-0.5 hover:border-navy-dark/30 hover:bg-white hover:shadow-md'
      }`}
    >
      <img
        src={brand.logoSrc}
        alt={brand.name}
        className={`max-h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105 ${
          brand.hasDarkBg ? 'rounded-lg' : ''
        }`}
      />
    </button>
  );
}

export default function BrandsStrip() {
  const { ref, isInView } = useScrollAnimation<HTMLElement>({ threshold: 0.15 });
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const activeBrand = BRANDS_DATA[activeIndex];

  const selectById = (id: BrandMeta['id']) => {
    const idx = BRANDS_DATA.findIndex((b) => b.id === id);
    if (idx !== -1) setActiveIndex(idx);
  };

  return (
    <section ref={ref} className="relative overflow-hidden bg-surface py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-red/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-brand-red">
            <Sparkles className="h-3.5 w-3.5" />
            Authorized Multi-Brand Dealer
          </span>
          <h2 className="mt-3 font-sans text-3xl font-bold text-navy-dark sm:text-4xl lg:text-5xl">
            6 Iconic Tyre Brands.{' '}
            <span className="font-display italic text-brand-red">One Trusted Roof.</span>
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-cool-grey">
            Hover to pause or click any brand logo to explore its specialty and enquire on WhatsApp.
          </p>
        </motion.div>
      </div>

      {/* Dual-Direction Smooth Marquee Tracks */}
      <div className="marquee-track relative mt-12 space-y-4">
        {/* Left & Right Soft Edge Fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-surface to-transparent sm:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-surface to-transparent sm:w-28" />

        {/* Track 1: Glides Left */}
        <div className="overflow-hidden py-1">
          <div className="animate-marquee-left items-center">
            {[...topRowBrands, ...topRowBrands, ...topRowBrands].map((brand, i) => (
              <MarqueeBrandCard
                key={`row1-${brand.id}-${String(i)}`}
                brand={brand}
                isActive={brand.id === activeBrand.id}
                onSelect={() => selectById(brand.id)}
              />
            ))}
          </div>
        </div>

        {/* Track 2: Glides Right */}
        <div className="overflow-hidden py-1">
          <div className="animate-marquee-right items-center">
            {[...bottomRowBrands, ...bottomRowBrands, ...bottomRowBrands].map((brand, i) => (
              <MarqueeBrandCard
                key={`row2-${brand.id}-${String(i)}`}
                brand={brand}
                isActive={brand.id === activeBrand.id}
                onSelect={() => selectById(brand.id)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Brand Spotlight Card Below */}
      <div className="mx-auto mt-10 max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-7 shadow-xl sm:p-9">
          {/* Animated Top Accent Strip */}
          <div
            className="animate-border-flow absolute inset-x-0 top-0 h-1.5"
            style={{
              backgroundImage:
                'linear-gradient(90deg, #0F1F3D, #E8162B, #1A3560, #E8162B)',
            }}
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeBrand.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="grid items-center gap-6 md:grid-cols-12"
            >
              {/* Left: Logo + Tagline */}
              <div className="md:col-span-5">
                <div className="inline-flex h-18 items-center rounded-2xl border border-slate-100 bg-surface/80 px-5 py-3 shadow-inner">
                  <img
                    src={activeBrand.logoSrc}
                    alt={activeBrand.name}
                    className={`max-h-12 w-auto object-contain ${
                      activeBrand.hasDarkBg ? 'rounded-lg' : ''
                    }`}
                  />
                </div>

                <p className="mt-4 text-xs font-bold uppercase tracking-widest text-brand-red">
                  {activeBrand.tagline}
                </p>

                <div className="mt-3 flex flex-wrap gap-2">
                  {activeBrand.vehicles.map((vehicle) => (
                    <span
                      key={vehicle}
                      className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-xs font-semibold text-navy-dark"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-brand-red" />
                      {vehicle}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right: Specialty + WhatsApp CTA + Brand Dots */}
              <div className="flex flex-col justify-between gap-5 md:col-span-7 md:border-l md:border-slate-100 md:pl-8">
                <p className="text-base leading-relaxed text-cool-grey">
                  {activeBrand.specialty}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <a
                    href={getWhatsAppUrl(
                      `Hi Aadinath Tyres, I want to enquire about ${activeBrand.name} tyres for my vehicle.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-brand-red px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-brand-red/25 transition hover:bg-brand-red-dark"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Enquire {activeBrand.name}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>

                  <div className="flex items-center gap-1.5">
                    {BRANDS_DATA.map((b, idx) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`Show ${b.name}`}
                        className={`h-2.5 cursor-pointer rounded-full transition-all ${
                          idx === activeIndex
                            ? 'w-7 bg-brand-red'
                            : 'w-2.5 bg-slate-200 hover:bg-slate-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
