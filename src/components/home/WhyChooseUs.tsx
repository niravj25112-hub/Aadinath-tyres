import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Gauge, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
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

/**
 * Option B: Real workshop technician photograph + mini floating stat badges.
 */
export default function WhyChooseUs() {
  const { ref, isInView } = useScrollAnimation<HTMLElement>({ threshold: 0.15 });
  const shouldReduceMotion = useReducedMotion();

  return (
    <section ref={ref} className="bg-surface py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16"
        >
          {/* Left: Real Workshop Photo + Mini Stat Badges */}
          <div className="lg:col-span-6">
            <div className="relative">
              <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-2xl">
                <img
                  src="/workshop-care.jpg"
                  alt="Technician inspecting and fitting an alloy wheel at Aadinath Tyres workshop"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>

              {/* Floating Mini Stat Badge 1 */}
              <div className="absolute -bottom-4 left-4 rounded-xl border border-slate-200 bg-white/95 px-4 py-2.5 shadow-xl backdrop-blur-md sm:left-6">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-red/10 text-brand-red">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-cool-grey">
                      Authorized
                    </p>
                    <p className="text-sm font-bold text-navy-dark">6 Top Brands</p>
                  </div>
                </div>
              </div>

              {/* Floating Mini Stat Badge 2 */}
              <div className="absolute -top-4 right-4 rounded-xl border border-white/15 bg-navy-dark/95 px-4 py-2.5 text-white shadow-xl backdrop-blur-md sm:right-6">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-red text-white">
                    <Gauge className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-medium text-white/65">Quick Service</p>
                    <p className="text-sm font-bold text-white">30-Min Fitting</p>
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-7 font-mono text-xs uppercase tracking-widest text-cool-grey">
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
