import { motion } from 'framer-motion';
import { ArrowUpRight, Clock, MapPin, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { shopInfo } from '../../data/shopInfo';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const principles = [
  {
    num: '01',
    title: 'Advice you can understand',
    description: 'Clear explanations about tread, comfort, and safety — without the jargon.',
  },
  {
    num: '02',
    title: 'Attention to the details',
    description: 'From safe machine fitting to that final air-pressure and torque check.',
  },
  {
    num: '03',
    title: 'Your drive comes first',
    description: 'Honest multi-brand options suited to your vehicle and daily roads.',
  },
];

export default function WhyChooseUs() {
  const { ref, isInView } = useScrollAnimation<HTMLElement>({ threshold: 0.15 });

  return (
    <section ref={ref} className="bg-surface py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16"
        >
          {/* Left: Framed Editorial Shop Card with Offset Red Accent (Screenshot 5 inspiration) */}
          <div className="lg:col-span-6">
            <div className="relative">
              <div className="absolute -bottom-3 -left-3 h-full w-full rounded-2xl border-b-4 border-l-4 border-brand-red" />

              <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-navy-dark p-8 text-white shadow-xl sm:p-10">
                <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-brand-red/20 blur-3xl" />

                <img
                  src="/logo-light.png"
                  alt={shopInfo.name}
                  className="relative h-12 w-auto object-contain"
                />

                <h3 className="relative mt-6 text-2xl font-bold leading-snug text-white sm:text-3xl">
                  100% Genuine Tyres.
                  <br />
                  All Vehicle Types.
                </h3>

                <p className="relative mt-3 text-sm leading-relaxed text-white/75">
                  Cars, bikes, trucks &amp; tractors — sourced directly from authorized distributors
                  and fitted by experienced technicians in under 30 minutes.
                </p>

                <div className="relative mt-6 space-y-2.5 border-t border-white/15 pt-5 text-xs text-white/80">
                  <p className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 shrink-0 text-brand-red" />
                    {shopInfo.address}
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="h-4 w-4 shrink-0 text-brand-red" />
                    {shopInfo.timings}
                  </p>
                  <p className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-brand-red" />
                    MRF • CEAT • Yokohama • Goodyear • JK Tyre • Bridgestone
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-6 font-mono text-xs uppercase tracking-widest text-cool-grey">
              02 / The details make the difference
            </p>
          </div>

          {/* Right: Editorial Story + 01-03 Numbered List */}
          <div className="lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-brand-red">
              More Than Just Tyres
            </span>

            <h2 className="mt-3 font-sans text-4xl font-bold leading-tight text-navy-dark sm:text-5xl">
              Proper care.
              <br />
              No <span className="font-display italic">runaround.</span>
            </h2>

            <p className="mt-4 text-base leading-relaxed text-cool-grey">
              You don&apos;t need to know everything about tyres. That&apos;s what we&apos;re here
              for. We explain what your wheels need, help you understand your options, and focus on
              getting the job done right.
            </p>

            <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
              {principles.map((item) => (
                <div key={item.num} className="flex items-start gap-4 py-4">
                  <span className="mt-0.5 font-mono text-xs font-bold text-brand-red">
                    {item.num}
                  </span>
                  <div>
                    <h3 className="font-sans text-base font-bold text-navy-dark">{item.title}</h3>
                    <p className="mt-0.5 text-sm text-cool-grey">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              to="/about"
              className="mt-6 inline-flex items-center gap-2 border-b-2 border-navy-dark pb-1 text-sm font-bold text-navy-dark transition hover:border-brand-red hover:text-brand-red"
            >
              Get to know Aadinath Tyres
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
