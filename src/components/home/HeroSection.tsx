import { motion } from 'framer-motion';
import { Phone, MessageCircle, ChevronDown, ShieldCheck, Gauge } from 'lucide-react';
import { shopInfo } from '../../data/shopInfo';
import { getWhatsAppUrl } from '../../utils/whatsapp';
import HeroBackground from './HeroBackground';

/* ---------- High-Detail Performance Alloy Wheel & Brake Showcase ---------- */
function PerformanceWheelShowcase() {
  return (
    <div className="relative flex items-center justify-center">
      {/* Pulsing Crimson Aura */}
      <div className="absolute h-72 w-72 animate-pulse rounded-full bg-brand-red/25 blur-3xl sm:h-88 sm:w-88" />

      {/* Outer Speedometer / Telemetry Ring (counter-rotates slowly) */}
      <svg
        viewBox="0 0 320 320"
        className="absolute h-72 w-72 animate-[spin_24s_linear_infinite_reverse] opacity-70 sm:h-88 sm:w-88"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle
          cx="160"
          cy="160"
          r="152"
          fill="none"
          stroke="url(#hudRing)"
          strokeWidth="1.5"
          strokeDasharray="18 10 4 10"
        />
        <circle
          cx="160"
          cy="160"
          r="142"
          fill="none"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1"
          strokeDasharray="2 8"
        />
        <defs>
          <linearGradient id="hudRing" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E8162B" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#E8162B" stopOpacity="0.85" />
          </linearGradient>
        </defs>
      </svg>

      {/* Main Wheel Assembly */}
      <div className="relative h-60 w-60 sm:h-76 sm:w-76">
        {/* Stationary Red Brake Caliper (visible behind the spinning spokes) */}
        <svg
          viewBox="0 0 240 240"
          className="absolute inset-0 h-full w-full drop-shadow-[0_0_16px_rgba(232,22,43,0.45)]"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Drilled brake rotor disc */}
          <circle cx="120" cy="120" r="64" fill="#1F2937" stroke="#4B5563" strokeWidth="2" />
          <circle cx="120" cy="120" r="56" fill="none" stroke="#374151" strokeWidth="6" />
          {/* Performance Red Caliper at 2 o'clock */}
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
          className="relative h-full w-full animate-[spin_7s_linear_infinite] drop-shadow-[0_20px_35px_rgba(0,0,0,0.65)]"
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

          {/* Outer Rubber Tyre */}
          <circle cx="120" cy="120" r="114" fill="url(#tyreRubber)" />
          {/* Sidewall Subtle Grooves */}
          <circle cx="120" cy="120" r="106" fill="none" stroke="#262A34" strokeWidth="1.5" />
          <circle cx="120" cy="120" r="95" fill="none" stroke="#262A34" strokeWidth="1" strokeDasharray="16 8" />
          {/* Red Performance Rim Lip */}
          <circle cx="120" cy="120" r="82" fill="none" stroke="#E8162B" strokeWidth="2.5" opacity="0.85" />
          {/* Inner Alloy Barrel */}
          <circle cx="120" cy="120" r="79" fill="none" stroke="url(#alloyMetal)" strokeWidth="4" />

          {/* 5 Split Y-Spokes */}
          {Array.from({ length: 5 }).map((_, i) => {
            const deg = i * 72;
            const key = `y-spoke-${String(i)}`;
            return (
              <g key={key} transform={`rotate(${String(deg)} 120 120)`}>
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

          {/* Lug Nuts */}
          {Array.from({ length: 5 }).map((_, i) => {
            const angle = ((i * 72 - 54) * Math.PI) / 180;
            const cx = 120 + 21 * Math.cos(angle);
            const cy = 120 + 21 * Math.sin(angle);
            const key = `lug-${String(i)}`;
            return (
              <circle
                key={key}
                cx={cx}
                cy={cy}
                r="3.2"
                fill="#D1D5DB"
                stroke="#1F2937"
                strokeWidth="1"
              />
            );
          })}

          {/* Center Cap */}
          <circle cx="120" cy="120" r="14" fill="#0F1F3D" stroke="#E8162B" strokeWidth="2.5" />
          <circle cx="120" cy="120" r="6" fill="#E8162B" />
        </svg>
      </div>

      {/* Floating Glassmorphism Badge 1 */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-3 -left-2 rounded-2xl border border-white/15 bg-navy-dark/85 px-4 py-2.5 text-white shadow-2xl backdrop-blur-md sm:-left-6"
      >
        <div className="flex items-center gap-2">
          <Gauge className="h-4 w-4 text-brand-red" />
          <div>
            <p className="text-[11px] font-medium text-white/60">Quick Turnaround</p>
            <p className="text-sm font-bold text-white">30-Min Fitting</p>
          </div>
        </div>
      </motion.div>

      {/* Floating Glassmorphism Badge 2 */}
      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-2 top-2 rounded-2xl border border-white/15 bg-white/95 px-4 py-2.5 shadow-2xl backdrop-blur-md sm:-right-6"
      >
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-brand-red" />
          <div>
            <p className="text-[11px] font-semibold text-cool-grey">Authorized</p>
            <p className="text-sm font-bold text-navy-dark">6 Top Brands</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/* ---------- Container ---------- */
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.14, delayChildren: 0.15 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
};

const scaleFade = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: 'easeOut' as const } },
};

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-navy-dark">
      {/* Live 60fps Video-Like Highway Speed-Streak Canvas Backdrop */}
      <HeroBackground />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto flex max-w-7xl flex-col items-center gap-12 px-4 py-20 sm:px-6 md:flex-row md:gap-12 md:py-28 lg:gap-16 lg:px-8 lg:py-32"
      >
        {/* Left — Text Content */}
        <div className="flex-1 text-center md:text-left">
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-brand-red/30 bg-brand-red/15 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-brand-red backdrop-blur-sm"
          >
            <span className="h-2 w-2 animate-ping rounded-full bg-brand-red" />
            Multi-Brand Tyre Shop • Chitri
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="mt-5 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Drive with
            <br />
            <span className="bg-gradient-to-r from-brand-red via-rose-400 to-brand-red bg-clip-text text-transparent">
              Confidence.
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-4 max-w-lg text-lg leading-relaxed text-white/75 md:text-xl"
          >
            {shopInfo.tagline}. Genuine tyres for cars, bikes, trucks &amp; tractors from top
            brands — expert fitting &amp; wheel care you can trust.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start"
          >
            <a
              href={shopInfo.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-red px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-red/35 transition hover:scale-[1.02] hover:bg-brand-red-dark hover:shadow-xl hover:shadow-brand-red/50"
            >
              <Phone className="h-4 w-4" />
              Call Now
            </a>

            <a
              href={getWhatsAppUrl(
                'Hi Aadinath Tyres, I need tyres for my vehicle. Can you help?'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-white/25 bg-white/5 px-7 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition hover:border-white/50 hover:bg-white/15"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Us
            </a>
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-wrap justify-center gap-6 text-xs font-medium uppercase tracking-wider text-white/60 md:justify-start"
          >
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-green-400 shadow-[0_0_8px_#4ade80]" />
              100% Genuine
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-green-400 shadow-[0_0_8px_#4ade80]" />
              All Vehicle Types
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-green-400 shadow-[0_0_8px_#4ade80]" />
              Open Mon–Sun
            </span>
          </motion.div>
        </div>

        {/* Right — Performance Alloy Wheel Showcase */}
        <motion.div
          variants={scaleFade}
          className="relative flex flex-shrink-0 items-center justify-center py-4"
        >
          <PerformanceWheelShowcase />
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="relative z-10 pb-6 flex justify-center"
      >
        <ChevronDown className="h-6 w-6 animate-bounce text-white/40" />
      </motion.div>
    </section>
  );
}
