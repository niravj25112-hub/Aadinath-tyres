import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Disc,
  Gauge,
  MessageCircle,
  MoveHorizontal,
  Wrench,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { servicesData } from '../../data/services';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { getWhatsAppUrl } from '../../utils/whatsapp';

function ServiceCardIcon({ iconName }: { iconName: string }) {
  const cls = 'h-6 w-6';
  switch (iconName) {
    case 'disc':
      return <Disc className={cls} />;
    case 'gauge':
      return <Gauge className={cls} />;
    case 'move-horizontal':
      return <MoveHorizontal className={cls} />;
    default:
      return <Wrench className={cls} />;
  }
}

/**
 * Option B: 4 Bold Visual Service Cards (2x2 Grid) with direct WhatsApp booking.
 */
export default function HomeServicesBand() {
  const { ref, isInView } = useScrollAnimation<HTMLElement>({ threshold: 0.12 });
  const shouldReduceMotion = useReducedMotion();
  const previewServices = servicesData.slice(0, 4);

  return (
    <section ref={ref} className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <span className="text-xs font-bold uppercase tracking-[0.22em] text-brand-red">
          What We Do
        </span>

        <div className="mt-3 flex flex-col justify-between gap-6 border-b border-slate-200 pb-10 md:flex-row md:items-end">
          <h2 className="font-sans text-4xl font-bold leading-tight text-navy-dark sm:text-5xl">
            Every wheel.
            <br />
            <span className="font-display italic">Taken care of.</span>
          </h2>

          <div className="max-w-sm space-y-3">
            <p className="text-sm leading-relaxed text-cool-grey sm:text-base">
              Small adjustments. Big difference. Expert care for the parts that connect you to the
              road.
            </p>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 border-b border-navy-dark pb-0.5 text-sm font-bold text-navy-dark transition hover:border-brand-red hover:text-brand-red"
            >
              See all 6 services
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* 2x2 Visual Service Cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {previewServices.map((service, index) => {
            const numLabel = `0${String(index + 1)}`;
            return (
              <motion.article
                key={service.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand-red/30 hover:bg-white hover:shadow-xl"
              >
                {/* Top Right Subtle Red Corner Glow on Hover */}
                <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-brand-red/0 blur-2xl transition-all duration-500 group-hover:bg-brand-red/12" />

                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-dark text-white shadow-md transition-colors duration-300 group-hover:bg-brand-red">
                      <ServiceCardIcon iconName={service.iconName} />
                    </div>
                    <span className="font-mono text-xs font-bold tracking-widest text-cool-grey">
                      {numLabel}
                    </span>
                  </div>

                  <h3 className="mt-5 font-sans text-2xl font-bold text-navy-dark">
                    {service.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-cool-grey">
                    {service.description}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-slate-200/70 pt-4">
                    {service.details.slice(0, 2).map((detail) => (
                      <li key={detail} className="flex items-start gap-2 text-xs text-navy-dark/80">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-red" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  <a
                    href={getWhatsAppUrl(
                      `Hi Aadinath Tyres, I would like to book ${service.title} for my vehicle.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-between rounded-xl bg-navy-dark px-4 py-2.5 text-sm font-semibold text-white transition group-hover:bg-brand-red"
                  >
                    <span className="flex items-center gap-2">
                      <MessageCircle className="h-4 w-4" />
                      Book {service.title}
                    </span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
