import { motion } from 'framer-motion';
import { ShieldCheck, Truck, Wrench, Clock, Award, Users } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const highlights = [
  {
    icon: ShieldCheck,
    title: '100% Genuine Tyres',
    description:
      'Every tyre we sell is sourced directly from authorized distributors — no second-hand, no duplicates.',
    glow: 'from-brand-red/40 via-rose-500/20 to-navy-mid/40',
  },
  {
    icon: Truck,
    title: 'All Vehicle Types',
    description:
      'Car, bike, truck, tractor, and commercial vehicles — we have tyres for every wheel on the road.',
    glow: 'from-blue-500/40 via-brand-red/20 to-navy-mid/40',
  },
  {
    icon: Wrench,
    title: 'Expert Wheel Care',
    description:
      'Professional fitting, balancing, alignment, and puncture repair by experienced technicians.',
    glow: 'from-brand-red/40 via-amber-500/20 to-navy-mid/40',
  },
  {
    icon: Clock,
    title: 'Quick Service',
    description:
      'Walk in and drive out — most tyre fittings are completed within 30 minutes.',
    glow: 'from-emerald-500/35 via-brand-red/20 to-navy-mid/40',
  },
  {
    icon: Award,
    title: 'Multi-Brand Selection',
    description:
      'MRF, CEAT, Yokohama, Goodyear, JK Tyre & Bridgestone — all top brands under one roof.',
    glow: 'from-brand-red/40 via-purple-500/20 to-navy-mid/40',
  },
  {
    icon: Users,
    title: 'Customer First',
    description:
      "Honest advice on tyre choices, no upselling. We help you pick what's best for your vehicle and budget.",
    glow: 'from-sky-500/40 via-brand-red/20 to-navy-mid/40',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 32, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: 'easeOut' as const },
  },
};

export default function WhyChooseUs() {
  const { ref, isInView } = useScrollAnimation<HTMLElement>({ threshold: 0.1 });

  return (
    <section ref={ref} className="relative overflow-hidden bg-white py-16 sm:py-24">
      {/* Subtle background glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[680px] -translate-x-1/2 rounded-full bg-brand-red/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <span className="inline-block rounded-full bg-navy-dark/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-navy-dark">
            Why Aadinath
          </span>
          <h2 className="mt-3 text-3xl font-bold text-navy-dark sm:text-4xl">
            Why Thousands Trust Us
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-cool-grey">
            More than a tyre shop — we&apos;re your partner for safe, smooth, and worry-free driving.
          </p>
        </motion.div>

        {/* Glowing Info Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                variants={cardVariants}
                whileHover={{ y: -6, transition: { duration: 0.25, ease: 'easeOut' } }}
                className="group relative rounded-2xl p-[1.5px] transition-all duration-300"
              >
                {/* Animated Glowing Gradient Border */}
                <div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${item.glow} opacity-60 blur-[1px] transition-all duration-500 group-hover:opacity-100 group-hover:blur-[4px]`}
                />

                {/* Outer Ambient Glow on Hover */}
                <div className="pointer-events-none absolute -inset-1 rounded-3xl bg-brand-red/0 opacity-0 blur-xl transition-all duration-500 group-hover:bg-brand-red/15 group-hover:opacity-100" />

                {/* Card Body */}
                <div className="relative h-full overflow-hidden rounded-2xl bg-navy-dark p-7 text-white shadow-lg transition-colors duration-300">
                  {/* Inner Corner Glow */}
                  <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-red/15 blur-2xl transition-all duration-500 group-hover:scale-150 group-hover:bg-brand-red/30" />

                  {/* Light Sweep Shimmer on Hover */}
                  <div className="pointer-events-none absolute -inset-full top-0 block h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition-all duration-700 group-hover:left-[125%] group-hover:opacity-100" />

                  {/* Icon Badge */}
                  <div className="relative flex h-13 w-13 items-center justify-center rounded-xl border border-white/10 bg-brand-red/15 text-brand-red shadow-[0_0_20px_rgba(232,22,43,0.25)] transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:bg-brand-red group-hover:text-white group-hover:shadow-[0_0_25px_rgba(232,22,43,0.65)]">
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="relative mt-5 text-lg font-bold text-white transition-colors duration-300 group-hover:text-white">
                    {item.title}
                  </h3>
                  <p className="relative mt-2 text-sm leading-relaxed text-white/70 transition-colors duration-300 group-hover:text-white/85">
                    {item.description}
                  </p>

                  {/* Bottom Glowing Accent Line */}
                  <div className="relative mt-5 h-0.5 w-10 rounded-full bg-brand-red/60 transition-all duration-500 group-hover:w-full group-hover:bg-brand-red group-hover:shadow-[0_0_12px_rgba(232,22,43,0.8)]" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
