import { motion } from 'framer-motion';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

/* Brand data — replace placeholder text with real brand logos later */
const brands = [
  { name: 'MRF', color: '#E8162B' },
  { name: 'CEAT', color: '#005BAC' },
  { name: 'Apollo', color: '#0066CC' },
  { name: 'JK Tyre', color: '#D6001C' },
  { name: 'Bridgestone', color: '#E4002B' },
  { name: 'Michelin', color: '#004C99' },
  { name: 'TVS Tyres', color: '#0A4FA3' },
  { name: 'Goodyear', color: '#004990' },
  { name: 'Continental', color: '#FF9900' },
  { name: 'Yokohama', color: '#ED1C24' },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } },
};

export default function BrandsStrip() {
  const { ref, isInView } = useScrollAnimation<HTMLElement>({ threshold: 0.2 });

  return (
    <section ref={ref} className="bg-surface py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <span className="inline-block rounded-full bg-brand-red/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-brand-red">
            Our Brands
          </span>
          <h2 className="mt-3 text-3xl font-bold text-navy-dark sm:text-4xl">
            Trusted Names, One Destination
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-cool-grey">
            We stock genuine tyres from India&apos;s and the world&apos;s leading manufacturers — so you always
            get the right fit for your vehicle.
          </p>
        </motion.div>

        {/* Brand Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5"
        >
          {brands.map((brand) => (
            <motion.div
              key={brand.name}
              variants={itemVariants}
              className="group flex items-center justify-center rounded-2xl bg-white px-5 py-6 shadow-sm transition hover:shadow-md hover:-translate-y-1"
            >
              <div className="text-center">
                <div
                  className="mx-auto flex h-12 w-12 items-center justify-center rounded-full text-lg font-bold text-white transition group-hover:scale-110"
                  style={{ backgroundColor: brand.color }}
                >
                  {brand.name.charAt(0)}
                </div>
                <p className="mt-2 text-sm font-semibold text-navy-dark">
                  {brand.name}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
