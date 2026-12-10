import { ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import ServiceRow from '../components/services/ServiceRow';
import { servicesData } from '../data/services';
import { shopInfo } from '../data/shopInfo';
import { getWhatsAppUrl } from '../utils/whatsapp';

export default function Services() {
  return (
    <div className="bg-white">
      {/* Editorial Header inspired by "Every wheel. Taken care of." */}
      <section className="mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 sm:pt-20 lg:px-8">
        <span className="text-xs font-bold uppercase tracking-[0.22em] text-brand-red">
          What We Do
        </span>

        <div className="mt-3 flex flex-col justify-between gap-6 border-b border-slate-200 pb-10 md:flex-row md:items-end">
          <h1 className="text-4xl font-bold leading-tight text-navy-dark sm:text-5xl">
            Every wheel.
            <br />
            <span className="italic">Taken care of.</span>
          </h1>

          <p className="max-w-sm text-sm leading-relaxed text-cool-grey sm:text-base">
            Small adjustments. Big difference. Expert care for the parts that connect you safely
            to the road.
          </p>
        </div>

        {/* Numbered Expandable Service Rows */}
        <div className="mt-2">
          {servicesData.map((service, index) => (
            <ServiceRow key={service.id} service={service} index={index} />
          ))}
        </div>
      </section>

      {/* Bottom Booking CTA Band */}
      <section className="bg-surface py-14 sm:py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-red">
              Quick Workshop Service
            </span>
            <h2 className="mt-2 text-2xl font-bold text-navy-dark sm:text-3xl">
              Need fitting, alignment, or a puncture check today?
            </h2>
            <p className="mt-1 text-sm text-cool-grey">
              Open {shopInfo.timings} • {shopInfo.address}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={getWhatsAppUrl('Hi Aadinath Tyres, I would like to book a wheel service.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-red px-6 py-3 text-sm font-bold text-white shadow-md shadow-brand-red/25 transition hover:bg-brand-red-dark"
            >
              <MessageCircle className="h-4 w-4" />
              Book on WhatsApp
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={shopInfo.phoneHref}
              className="inline-flex items-center gap-2 rounded-xl border border-navy-dark/20 bg-white px-6 py-3 text-sm font-bold text-navy-dark transition hover:border-navy-dark"
            >
              <Phone className="h-4 w-4" />
              Call {shopInfo.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
