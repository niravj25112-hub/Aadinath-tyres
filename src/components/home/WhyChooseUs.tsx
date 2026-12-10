import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Gauge } from 'lucide-react';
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
 * Option B: Clean workshop photo (no floating clutter) + 10-Min Fitting badge + card-style 01/02/03 principles.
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
          {/* Left: Clean Uncluttered Workshop Photo */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xl">
              <img
                src="/workshop-care.jpg"
                alt="Technician inspecting and fitting an alloy wheel at Aadinath Tyres workshop"
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>

            <p className="mt-4 font-mono text-xs uppercase tracking-widest text-cool-grey">
              02 / The details make the difference
            </p>
          </div>

          {/* Right: 10-Min Fitting Highlight + Editorial Story + Card-Style 01-03 Principles */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-brand-red">
                More Than Just Tyres
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-dark px-3 py-1 text-xs font-bold text-white shadow-sm">
                <Gauge className="h-3.5 w-3.5 text-brand-red" />
                10-Min Fitting
              </span>
            </div>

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

            {/* Card-Style 01 / 02 / 03 Principles */}
            <div className="mt-7 space-y-3">
              {principles.map((item) => (
                <div
                  key={item.num}
                  className="group flex items-start gap-4 rounded-xl border border-slate-200/80 border-l-4 border-l-brand-red bg-white p-4 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                >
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
