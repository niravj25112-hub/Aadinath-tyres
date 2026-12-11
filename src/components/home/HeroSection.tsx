import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { shopInfo } from '../../data/shopInfo';
import { getWhatsAppUrl } from '../../utils/whatsapp';

export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="bg-bg">
      {/* Top Editorial Intro Header */}
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-12 sm:px-6 sm:pb-12 sm:pt-16 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-flex items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-widest text-fg-muted">
            <span className="h-1.5 w-1.5 rounded bg-orange" />
            YOUR LOCAL TYRE &amp; WHEEL SPECIALISTS  •  CHITRI, DUNGARPUR
          </span>

          <div className="mt-4 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <h1 className="text-5xl font-bold leading-[1.0] tracking-tighter uppercase text-fg sm:text-6xl lg:text-7xl">
              GOOD TYRES.
              <br />
              BETTER JOURNEYS.
            </h1>

            <div className="max-w-md space-y-5">
              <p className="text-base leading-relaxed text-fg-muted sm:text-lg">
                From a fresh set of tyres to a smoother ride. We keep your wheels — and your day —
                moving with 6 trusted brands.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 rounded bg-orange px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-orange-hover"
                >
                  Explore our tyres
                  <ArrowUpRight className="h-4 w-4" />
                </Link>

                <a
                  href={shopInfo.phoneHref}
                  className="inline-flex items-center gap-2 rounded border border-border bg-white px-5 py-3.5 text-sm font-semibold text-fg transition hover:border-fg"
                >
                  <Phone className="h-4 w-4 text-orange" />
                  Call Now
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Framed Workshop Showcase — unmasked photo, utilitarian frame */}
      <div className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="relative overflow-hidden rounded-xl border border-border bg-fg shadow-none"
        >
          <div className="relative z-10 grid items-center gap-10 px-6 py-10 sm:px-10 sm:py-14 lg:grid-cols-12 lg:gap-12 lg:px-14">
            {/* Left: Real Workshop Photo — full bleed within frame, subtle Ken Burns */}
            <div className="flex flex-col items-center lg:col-span-6">
              <div className="group relative w-full overflow-hidden rounded-lg border border-border">
                <motion.img
                  src="/hero-tyre.jpg"
                  alt="Performance tyre and metallic alloy wheel at Aadinath Tyres workshop"
                  className="aspect-[4/3] w-full object-cover"
                  animate={
                    shouldReduceMotion
                      ? undefined
                      : {
                          scale: [1, 1.05, 1],
                        }
                  }
                  transition={{
                    duration: 18,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              </div>

              <p className="mt-4 font-mono-tech text-[11px] uppercase tracking-wider text-fg-muted">
                The right fit makes all the difference.
              </p>
            </div>

            {/* Right: Editorial Message — clean, utilitarian */}
            <div className="text-center lg:col-span-6 lg:text-left">
              <span className="text-xs font-medium uppercase tracking-wider text-orange">
                Tyres That Fit Your Life
              </span>

              <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight uppercase text-white sm:text-3xl lg:text-4xl">
                YOUR CAR. YOUR ROADS. YOUR RIGHT TYRE.
              </h2>

              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base lg:mx-0">
                Daily commutes, family trips, or highway hauls — we help you find genuine tyres
                that suit the way you drive, without the guesswork.
              </p>

              {/* Clean Rectangular Tags — inspection tag style */}
              <div className="mt-6 flex flex-wrap justify-center gap-2 lg:justify-start">
                {['Everyday comfort', 'Wet-weather grip', 'Value & performance'].map((tag) => (
                  <span
                    key={tag}
                    className="tag-inspect"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action + Sidewall Tip */}
              <div className="mt-8 flex flex-col items-center gap-4 border-t border-white/10 pt-6 sm:flex-row sm:justify-between lg:justify-start lg:gap-8">
                <a
                  href={getWhatsAppUrl(
                    'Hi Aadinath Tyres, I want to find the right tyre for my vehicle.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border-b-2 border-orange pb-1 text-sm font-semibold text-white transition hover:text-orange"
                >
                  <MessageCircle className="h-4 w-4 text-orange" />
                  Let&apos;s find your fit on WhatsApp
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <p className="text-xs text-white/50">
                  Tip: Size is printed on your sidewall — e.g.{' '}
                  <span className="font-mono-tech font-medium text-white/80">205 / 55 R16</span>
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
