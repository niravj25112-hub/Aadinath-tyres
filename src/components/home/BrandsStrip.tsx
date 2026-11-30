import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, MessageCircle, Sparkles } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { getWhatsAppUrl } from '../../utils/whatsapp';
import { BRANDS_DATA } from './BrandLogos';

const ORBIT_ANGLES = [-90, -30, 30, 90, 150, 210];
const WHEEL_SIZE = 420;
const WHEEL_CENTER = WHEEL_SIZE / 2;
const ORBIT_RADIUS = 162;

export default function BrandsStrip() {
  const { ref, isInView } = useScrollAnimation<HTMLElement>({ threshold: 0.15 });
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const activeBrand = BRANDS_DATA[activeIndex];

  useEffect(() => {
    if (isPaused || shouldReduceMotion) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % BRANDS_DATA.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [isPaused, shouldReduceMotion]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-surface py-16 sm:py-24"
    >
      {/* Subtle futuristic ambient background glow */}
      <div
        className="pointer-events-none absolute left-1/4 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(66,217,255,0.28) 0%, rgba(36,91,255,0.18) 45%, transparent 75%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#245BFF]/20 bg-[#245BFF]/8 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#101F3B]">
            <Sparkles className="h-3.5 w-3.5 text-[#245BFF]" />
            Authorized Multi-Brand Dealer
          </span>
          <h2 className="mt-3 text-3xl font-bold text-[#101F3B] sm:text-4xl">
            6 Iconic Tyre Brands, One Trusted Roof
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-cool-grey">
            Select any brand on the orbital console to explore its specialty and enquire directly.
          </p>
        </motion.div>

        {/* Interactive Futuristic Console + Right Information Card */}
        <div
          className="mt-12 grid items-center gap-10 lg:grid-cols-12 lg:gap-12"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Left: Futuristic Circular Holographic Interface (Desktop / Tablet) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="hidden justify-center sm:flex lg:col-span-6"
          >
            <div
              className="relative flex items-center justify-center"
              style={{ width: WHEEL_SIZE, height: WHEEL_SIZE }}
            >
              {/* Subtle Radial Glow Behind Circle */}
              <div
                className="pointer-events-none absolute inset-6 rounded-full blur-2xl"
                style={{
                  background:
                    'radial-gradient(circle, rgba(66,217,255,0.22) 0%, rgba(36,91,255,0.16) 50%, transparent 74%)',
                }}
              />

              {/* Concentric Telemetry & Orbital Rings SVG */}
              <svg
                viewBox={`0 0 ${String(WHEEL_SIZE)} ${String(WHEEL_SIZE)}`}
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="activeSpokeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#42D9FF" />
                    <stop offset="55%" stopColor="#245BFF" />
                    <stop offset="100%" stopColor="#E51D35" />
                  </linearGradient>
                  <filter id="cyanGlow" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="2.5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Outermost Precision Calibration Ring */}
                <circle
                  cx={WHEEL_CENTER}
                  cy={WHEEL_CENTER}
                  r="196"
                  fill="none"
                  stroke="rgba(16, 31, 59, 0.1)"
                  strokeWidth="1"
                />
                {Array.from({ length: 36 }).map((_, i) => {
                  const angle = (i * 10 * Math.PI) / 180;
                  const innerR = i % 3 === 0 ? 188 : 192;
                  const outerR = 196;
                  return (
                    <line
                      key={`tick-${String(i)}`}
                      x1={WHEEL_CENTER + innerR * Math.cos(angle)}
                      y1={WHEEL_CENTER + innerR * Math.sin(angle)}
                      x2={WHEEL_CENTER + outerR * Math.cos(angle)}
                      y2={WHEEL_CENTER + outerR * Math.sin(angle)}
                      stroke={i % 6 === 0 ? '#245BFF' : 'rgba(16, 31, 59, 0.2)'}
                      strokeWidth={i % 6 === 0 ? '1.5' : '1'}
                    />
                  );
                })}

                {/* Main Orbital Track Ring */}
                <circle
                  cx={WHEEL_CENTER}
                  cy={WHEEL_CENTER}
                  r={ORBIT_RADIUS}
                  fill="none"
                  stroke="rgba(36, 91, 255, 0.22)"
                  strokeWidth="1.5"
                />

                {/* Radial Connections from Centre Hub to Each Brand Node */}
                {BRANDS_DATA.map((brand, idx) => {
                  const angleRad = (ORBIT_ANGLES[idx] * Math.PI) / 180;
                  const x2 = WHEEL_CENTER + Math.cos(angleRad) * (ORBIT_RADIUS - 26);
                  const y2 = WHEEL_CENTER + Math.sin(angleRad) * (ORBIT_RADIUS - 26);
                  const isActive = idx === activeIndex;

                  return (
                    <g key={`spoke-${brand.id}`}>
                      {/* Base subtle line */}
                      <line
                        x1={WHEEL_CENTER}
                        y1={WHEEL_CENTER}
                        x2={x2}
                        y2={y2}
                        stroke="rgba(16, 31, 59, 0.1)"
                        strokeWidth="1"
                        strokeDasharray="3 4"
                      />

                      {/* Animated Illuminated Active Radial Connection */}
                      {isActive && (
                        <>
                          <motion.line
                            key={`active-line-${brand.id}`}
                            x1={WHEEL_CENTER}
                            y1={WHEEL_CENTER}
                            x2={x2}
                            y2={y2}
                            stroke="url(#activeSpokeGrad)"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            filter="url(#cyanGlow)"
                            initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0.2 }}
                            animate={{ pathLength: 1, opacity: 1 }}
                            transition={{ duration: 0.45, ease: 'easeOut' }}
                          />
                          {!shouldReduceMotion && (
                            <motion.circle
                              key={`pulse-dot-${brand.id}`}
                              r="3.5"
                              fill="#42D9FF"
                              filter="url(#cyanGlow)"
                              initial={{ cx: x2, cy: y2, opacity: 0.9 }}
                              animate={{ cx: WHEEL_CENTER, cy: WHEEL_CENTER, opacity: [0.95, 1, 0.2] }}
                              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                            />
                          )}
                        </>
                      )}
                    </g>
                  );
                })}
              </svg>

              {/* Thin Slow-Rotating Electric Blue Orbital Ring + Glowing Nodes */}
              <div className="animate-orbit-cw pointer-events-none absolute inset-[34px] rounded-full border border-dashed border-[#245BFF]/35">
                <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#42D9FF] shadow-[0_0_10px_#42D9FF]" />
                <span className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#245BFF] shadow-[0_0_8px_#245BFF]" />
              </div>

              {/* Inner Counter-Rotating Cyan Orbital Ring */}
              <div className="animate-orbit-ccw pointer-events-none absolute inset-[96px] rounded-full border border-dotted border-[#42D9FF]/55">
                <span className="absolute left-0 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#42D9FF] shadow-[0_0_8px_#42D9FF]" />
                <span className="absolute right-0 top-1/2 h-1.5 w-1.5 translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E51D35] shadow-[0_0_8px_#E51D35]" />
              </div>

              {/* Centre Holographic Hub */}
              <div className="relative z-10 flex h-36 w-36 flex-col items-center justify-center rounded-full border border-[#42D9FF]/50 bg-[#101F3B]/95 p-3 text-center text-white shadow-[0_0_35px_rgba(36,91,255,0.38),inset_0_0_24px_rgba(66,217,255,0.16)] backdrop-blur-md">
                {/* Inner Holographic Ring */}
                <div className="pointer-events-none absolute inset-2 rounded-full border border-[#42D9FF]/25" />
                <div className="pointer-events-none absolute inset-3.5 rounded-full border border-dashed border-[#245BFF]/30" />

                <span className="relative text-[10px] font-bold uppercase tracking-[0.22em] text-[#42D9FF]">
                  Selected
                </span>

                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeBrand.id}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: 'easeOut' }}
                    className="relative mt-1 text-lg font-extrabold tracking-tight text-white"
                  >
                    {activeBrand.name}
                  </motion.span>
                </AnimatePresence>

                {/* Animated Glowing Indicator Underneath */}
                <motion.span
                  key={`hub-bar-${activeBrand.id}`}
                  initial={shouldReduceMotion ? false : { scaleX: 0.4, opacity: 0.5 }}
                  animate={{ scaleX: 1, opacity: 1 }}
                  transition={{ duration: 0.35 }}
                  className="relative mt-2 h-1 w-12 rounded-full bg-gradient-to-r from-[#245BFF] via-[#42D9FF] to-[#E51D35] shadow-[0_0_12px_rgba(66,217,255,0.85)]"
                />
              </div>

              {/* 6 Glassmorphism Brand Logo Badges */}
              {BRANDS_DATA.map((brand, idx) => {
                const angleRad = (ORBIT_ANGLES[idx] * Math.PI) / 180;
                const x = Math.cos(angleRad) * ORBIT_RADIUS;
                const y = Math.sin(angleRad) * ORBIT_RADIUS;
                const isActive = idx === activeIndex;

                return (
                  <button
                    key={brand.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    style={{
                      transform: `translate(${String(x)}px, ${String(y)}px)`,
                    }}
                    className={`group absolute z-20 flex h-16 w-30 cursor-pointer items-center justify-center overflow-hidden rounded-2xl border px-2.5 py-2 backdrop-blur-md transition-all duration-300 ${
                      isActive
                        ? 'scale-110 border-[#42D9FF] bg-white/95 ring-2 ring-[#245BFF]/55 shadow-[0_0_26px_rgba(36,91,255,0.35),0_0_12px_rgba(66,217,255,0.4)]'
                        : 'border-white/75 bg-white/80 shadow-[0_8px_20px_rgba(16,31,59,0.08)] hover:scale-105 hover:border-[#245BFF]/50 hover:bg-white/95 hover:shadow-[0_0_20px_rgba(36,91,255,0.24),0_0_8px_rgba(66,217,255,0.22)]'
                    }`}
                    aria-label={`Select ${brand.name}`}
                    aria-pressed={isActive}
                  >
                    {/* Active Neon Indicator Dot */}
                    {isActive && (
                      <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-[#42D9FF] shadow-[0_0_6px_#42D9FF]" />
                    )}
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

          {/* Mobile / Small Screen Glassmorphism Selector */}
          <div className="grid grid-cols-2 gap-3 sm:hidden">
            {BRANDS_DATA.map((brand, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={brand.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Select ${brand.name}`}
                  aria-pressed={isActive}
                  className={`relative flex h-16 items-center justify-center rounded-2xl border px-3 py-2.5 backdrop-blur-md transition-all duration-300 ${
                    isActive
                      ? 'border-[#42D9FF] bg-white/95 ring-2 ring-[#245BFF]/50 shadow-[0_0_20px_rgba(36,91,255,0.28)]'
                      : 'border-white/80 bg-white/80 shadow-sm'
                  }`}
                >
                  {isActive && (
                    <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#42D9FF] shadow-[0_0_6px_#42D9FF]" />
                  )}
                  <img
                    src={brand.logoSrc}
                    alt={brand.name}
                    className={`max-h-9 w-auto object-contain ${brand.hasDarkBg ? 'rounded-md' : ''}`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Clean White Futuristic Information Card */}
          <div className="relative lg:col-span-6">
            {/* Subtle Futuristic Blue/Cyan Ambient Glow */}
            <div
              className="pointer-events-none absolute -inset-2 rounded-3xl opacity-45 blur-2xl"
              style={{
                background:
                  'radial-gradient(circle at 30% 20%, rgba(66,217,255,0.22), rgba(36,91,255,0.16), transparent 70%)',
              }}
            />

            <div className="relative overflow-hidden rounded-3xl border border-[#245BFF]/15 bg-white/95 p-7 shadow-[0_20px_50px_-15px_rgba(16,31,59,0.14)] backdrop-blur-md sm:p-9">
              {/* Subtle Animated Top Border */}
              <div
                className="animate-border-flow absolute inset-x-0 top-0 h-1.5"
                style={{
                  backgroundImage:
                    'linear-gradient(90deg, #101F3B, #245BFF, #42D9FF, #E51D35, #245BFF)',
                }}
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeBrand.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 14, scale: 0.99 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10, scale: 0.99 }}
                  transition={{ duration: 0.28, ease: 'easeOut' }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex h-16 items-center rounded-2xl border border-[#245BFF]/15 bg-surface/80 px-4 py-2.5 shadow-inner">
                      <img
                        src={activeBrand.logoSrc}
                        alt={activeBrand.name}
                        className={`max-h-11 w-auto object-contain ${activeBrand.hasDarkBg ? 'rounded-lg' : ''}`}
                      />
                    </div>

                    {/* Active Brand Index Pill */}
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#245BFF]/20 bg-[#101F3B]/[0.04] px-3.5 py-1 text-xs font-bold tracking-wider text-[#101F3B]">
                      <span className="h-2 w-2 rounded-full bg-[#42D9FF] shadow-[0_0_8px_#42D9FF]" />
                      0{String(activeIndex + 1)} / 0{String(BRANDS_DATA.length)}
                    </span>
                  </div>

                  <p className="mt-5 text-sm font-bold uppercase tracking-wider text-[#245BFF]">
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
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#245BFF]/10 bg-surface px-3 py-1.5 text-xs font-semibold text-[#101F3B]"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#245BFF]" />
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
                      className="inline-flex items-center gap-2 rounded-xl bg-[#E51D35] px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-[#E51D35]/25 transition hover:scale-[1.02] hover:bg-brand-red-dark"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Enquire {activeBrand.name} on WhatsApp
                    </a>

                    {/* Futuristic Progress Dots */}
                    <div className="flex items-center gap-1.5">
                      {BRANDS_DATA.map((b, idx) => {
                        const isSelected = idx === activeIndex;
                        return (
                          <button
                            key={b.id}
                            type="button"
                            onClick={() => setActiveIndex(idx)}
                            aria-label={`Show ${b.name}`}
                            className={`h-2.5 cursor-pointer rounded-full transition-all duration-300 ${
                              isSelected
                                ? 'w-8 bg-gradient-to-r from-[#245BFF] to-[#42D9FF] shadow-[0_0_10px_rgba(66,217,255,0.6)]'
                                : 'w-2.5 bg-slate-200 hover:bg-[#245BFF]/40'
                            }`}
                          />
                        );
                      })}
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
