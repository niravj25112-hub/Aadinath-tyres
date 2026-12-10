import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { shopInfo } from '../../data/shopInfo';
import { getWhatsAppUrl } from '../../utils/whatsapp';

export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="bg-white">
      {/* Top Editorial Intro Header */}
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-12 sm:px-6 sm:pb-12 sm:pt-16 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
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

      {/* Framed Dark Automotive Showcase Block (Option B: Real Studio Photo + Smooth Motion) */}
      <div className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="relative overflow-hidden rounded-3xl bg-[#0B1426] shadow-2xl"
        >
          {/* Ambient Crimson & Navy Studio Glow */}
          <div
            className="pointer-events-none absolute -left-24 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full opacity-35 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(232,22,43,0.45) 0%, rgba(15,31,61,0.2) 60%, transparent 80%)',
            }}
          />

          <div className="relative z-10 grid items-center gap-10 px-6 py-10 sm:px-10 sm:py-14 lg:grid-cols-12 lg:gap-12 lg:px-14">
            {/* Left: Real Studio Tyre & Alloy Photo with Smooth Ken Burns Motion */}
            <div className="flex flex-col items-center lg:col-span-5">
              <div className="group relative w-full overflow-hidden rounded-2xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
                {/* Subtle Glowing Rim Accent */}
                <div className="pointer-events-none absolute inset-0 z-10 rounded-2xl ring-1 ring-inset ring-white/10" />

                <motion.img
                  src="/hero-tyre.jpg"
                  alt="Performance tyre and metallic alloy wheel"
                  className="aspect-[4/3] w-full object-cover"
                  animate={
                    shouldReduceMotion
                      ? undefined
                      : {
                          scale: [1, 1.08, 1],
                          x: [0, -8, 0],
                        }
                  }
                  transition={{
                    duration: 14,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />

                {/* Bottom Subtle Vignette */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0B1426]/80 to-transparent" />
              </div>

              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.24em] text-white/50">
                The right fit makes all the difference.
              </p>
            </div>

            {/* Right: Editorial Tyre Fit Message */}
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
