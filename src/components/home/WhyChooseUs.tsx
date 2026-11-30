import { motion } from 'framer-motion';
import { ShieldCheck, Truck, Wrench, Clock, Award, Users } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const highlights = [
  {
    icon: ShieldCheck,
    title: '100% Genuine Tyres',
    description: 'Every tyre we sell is sourced directly from authorized distributors — no second-hand, no duplicates.',
  },
  {
    icon: Truck,
    title: 'All Vehicle Types',
    description: 'Car, bike, truck, tractor, and commercial vehicles — we have tyres for every wheel on the road.',
  },
  {
    icon: Wrench,
    title: 'Expert Wheel Care',
    description: 'Professional fitting, balancing, alignment, and puncture repair by experienced technicians.',
  },
  {
    icon: Clock,
    title: 'Quick Service',
    description: 'Walk in and drive out — most tyre fittings are completed within 30 minutes.',
  },
  {
    icon: Award,
    title: 'Multi-Brand Selection',
    description: 'MRF, CEAT, Yokohama, Goodyear, JK Tyre & Bridgestone — all top brands under one roof.',
  },
  {
    icon: Users,
    title: 'Customer First',
    description: 'Honest advice on tyre choices, no upselling. We help you pick what\'s best for your vehicle and budget.',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

export default function WhyChooseUs() {
  const { ref, isInView } = useScrollAnimation<HTMLElement>({ threshold: 0.1 });

  return (
    <section ref={ref} className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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

        {/* Cards Grid */}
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
                className="group rounded-2xl border border-slate-100 bg-surface p-7 transition hover:border-brand-red/20 hover:shadow-lg hover:shadow-brand-red/5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-red/10 text-brand-red transition group-hover:bg-brand-red group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-navy-dark">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-cool-grey">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
