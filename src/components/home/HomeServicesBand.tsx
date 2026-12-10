import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { servicesData } from '../../data/services';
import ServiceRow from '../services/ServiceRow';

/**
 * Home page editorial services preview inspired by Screenshot 3 ("Every wheel. Taken care of.").
 */
export default function HomeServicesBand() {
  const previewServices = servicesData.slice(0, 4);

  return (
    <section className="bg-white py-16 sm:py-24">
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

        <div className="mt-2">
          {previewServices.map((service, index) => (
            <ServiceRow key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
