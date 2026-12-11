import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { servicesData } from '../../data/services';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { getWhatsAppUrl } from '../../utils/whatsapp';

const serviceImages: Record<string, string> = {
  'tyre-fitting': '/services/tyre-fitting.jpg',
  'wheel-balancing': '/services/wheel-balancing.jpg',
  'wheel-alignment': '/services/wheel-alignment.jpg',
  'puncture-repair': '/services/puncture-repair.jpg',
};

export default function HomeServicesBand() {
  const { ref, isInView } = useScrollAnimation<HTMLElement>({ threshold: 0.12 });
  const shouldReduceMotion = useReducedMotion();
  const previewServices = servicesData.slice(0, 4);

  return (
    <section ref={ref} className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <span className="inline-flex items-center gap-1.5 rounded border-2 border-orange bg-orange-light px-3 py-1 font-mono-tech text-xs font-semibold uppercase tracking-wider text-orange">
          Workshop Services
        </span>

        <div className="mt-3 flex flex-col justify-between gap-6 border-b border-border pb-10 md:flex-row md:items-end">
          <h2 className="text-4xl font-bold leading-tight text-fg sm:text-5xl">
            Every wheel.
            <br />
            <span className="italic text-fg-muted">Taken care of.</span>
          </h2>

          <div className="max-w-sm space-y-3">
            <p className="text-sm leading-relaxed text-fg-muted sm:text-base">
              Small adjustments. Big difference. Expert care for the parts that connect you to the
              road.
            </p>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 border-b border-fg pb-0.5 text-sm font-semibold text-fg transition hover:border-orange hover:text-orange"
            >
              See all 6 services
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* 2x2 Photo Cards — utilitarian, bordered, minimal overlay */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {previewServices.map((service, index) => {
            const numLabel = `0${String(index + 1)}`;
            const imageSrc = serviceImages[service.id] ?? '/workshop-care.jpg';

            return (
              <motion.article
                key={service.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="group relative h-76 overflow-hidden rounded-lg border-2 border-border bg-fg sm:h-84"
              >
                {/* Background Workshop Photo — unmasked */}
                <img
                  src={imageSrc}
                  alt={service.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Subtle dark gradient only at bottom for text legibility */}
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                {/* Card Content */}
                <div className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-7">
                  {/* Top Row: Numbered Badge — stamped style */}
                  <div className="flex items-center justify-between">
                    <span className="badge-stamp-fg">
                      {numLabel}
                    </span>
                  </div>

                  {/* Bottom Content */}
                  <div>
                    <h3 className="text-2xl font-bold text-white sm:text-3xl">
                      {service.title}
                    </h3>

                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-white/80">
                      {service.description}
                    </p>

                    <div className="mt-5">
                      <a
                        href={getWhatsAppUrl(
                          `Hi Aadinath Tyres, I would like to book ${service.title} for my vehicle.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded bg-white/10 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition group-hover:bg-orange"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Book {service.title}
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
