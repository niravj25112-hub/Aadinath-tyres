import { motion } from 'framer-motion';
import { Phone, MessageCircle, ChevronDown } from 'lucide-react';
import { shopInfo } from '../../data/shopInfo';
import { getWhatsAppUrl } from '../../utils/whatsapp';

/* ---------- Spinning Tyre SVG ---------- */
function SpinningTyre({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer tyre ring */}
      <circle cx="100" cy="100" r="95" fill="#1A1A1A" />
      <circle cx="100" cy="100" r="85" fill="none" stroke="#333" strokeWidth="3" />

      {/* Tread pattern */}
      {Array.from({ length: 36 }).map((_, i) => {
        const angle = (i * 10 * Math.PI) / 180;
        const x1 = 100 + 88 * Math.cos(angle);
        const y1 = 100 + 88 * Math.sin(angle);
        const x2 = 100 + 95 * Math.cos(angle);
        const y2 = 100 + 95 * Math.sin(angle);
        const key = `tread-${String(i)}`;
        return (
          <line
            key={key}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#444"
            strokeWidth="2"
          />
        );
      })}

      {/* Inner rim */}
      <circle cx="100" cy="100" r="60" fill="#2a2a2a" />
      <circle cx="100" cy="100" r="58" fill="none" stroke="#555" strokeWidth="1.5" />

      {/* Alloy spokes */}
      {Array.from({ length: 5 }).map((_, i) => {
        const angle = (i * 72 - 90) * (Math.PI / 180);
        const tipX = 100 + 52 * Math.cos(angle);
        const tipY = 100 + 52 * Math.sin(angle);
        const leftAngle = angle - 0.35;
        const rightAngle = angle + 0.35;
        const leftX = 100 + 18 * Math.cos(leftAngle);
        const leftY = 100 + 18 * Math.sin(leftAngle);
        const rightX = 100 + 18 * Math.cos(rightAngle);
        const rightY = 100 + 18 * Math.sin(rightAngle);
        const key = `spoke-${String(i)}`;
        return (
          <polygon
            key={key}
            points={`${String(tipX)},${String(tipY)} ${String(leftX)},${String(leftY)} ${String(rightX)},${String(rightY)}`}
            fill="#E8162B"
            opacity="0.9"
          />
        );
      })}

      {/* Center hub */}
      <circle cx="100" cy="100" r="14" fill="#E8162B" />
      <circle cx="100" cy="100" r="8" fill="#0F1F3D" />
      <circle cx="100" cy="100" r="4" fill="#E8162B" />
    </svg>
  );
}

/* ---------- Container ---------- */
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
};

const scaleFade = {
  hidden: { opacity: 0, scale: 0.7 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: 'easeOut' as const } },
};

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-navy-dark">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-red blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-brand-red blur-3xl" />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 py-20 sm:px-6 md:flex-row md:gap-12 md:py-28 lg:gap-20 lg:px-8 lg:py-32"
      >
        {/* Left — Text Content */}
        <div className="flex-1 text-center md:text-left">
          <motion.span
            variants={fadeUp}
            className="inline-block rounded-full bg-brand-red/20 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-brand-red"
          >
            Multi-Brand Tyre Shop
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="mt-4 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Drive with
            <br />
            <span className="text-brand-red">Confidence.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-4 max-w-lg text-lg leading-relaxed text-white/70 md:text-xl"
          >
            {shopInfo.tagline}. Genuine tyres for cars, bikes, trucks &amp; tractors from India's top
            brands — expert fitting &amp; wheel care you can trust.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start"
          >
            <a
              href={shopInfo.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-red px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-red/30 transition hover:bg-brand-red-dark hover:shadow-xl hover:shadow-brand-red/40"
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
              className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-white/20 px-7 py-3.5 text-sm font-bold text-white transition hover:border-white/40 hover:bg-white/10"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Us
            </a>
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-wrap justify-center gap-6 text-xs font-medium uppercase tracking-wider text-white/50 md:justify-start"
          >
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              100% Genuine
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              All Vehicle Types
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              Expert Fitting
            </span>
          </motion.div>
        </div>

        {/* Right — Spinning Tyre */}
        <motion.div
          variants={scaleFade}
          className="relative flex flex-shrink-0 items-center justify-center"
        >
          {/* Glow behind tyre */}
          <div className="absolute h-64 w-64 rounded-full bg-brand-red/20 blur-3xl sm:h-80 sm:w-80" />

          <SpinningTyre className="relative h-56 w-56 animate-[spin_12s_linear_infinite] drop-shadow-2xl sm:h-72 sm:w-72 lg:h-80 lg:w-80" />

          {/* Floating badge */}
          <div className="absolute -bottom-2 -right-2 rounded-xl bg-white px-4 py-2 shadow-xl sm:-bottom-4 sm:-right-4">
            <p className="text-xs font-bold text-navy-dark">Trusted Since</p>
            <p className="text-lg font-bold text-brand-red">Years!</p>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
      >
        <ChevronDown className="h-6 w-6 animate-bounce text-white/40" />
      </motion.div>
    </section>
  );
}
