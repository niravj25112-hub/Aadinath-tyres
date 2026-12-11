import { ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import ServiceRow from '../components/services/ServiceRow';
import { servicesData } from '../data/services';
import { shopInfo } from '../data/shopInfo';
import { getWhatsAppUrl } from '../utils/whatsapp';

export default function Services() {
  return (
    <div className="bg-bg">
      {/* Editorial Header — utilitarian style */}
      <section className="mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 sm:pt-20 lg:px-8">
        <span className="text-xs font-medium uppercase tracking-wider text-orange">
          What We Do
        </span>

        <div className="mt-3 flex flex-col justify-between gap-6 border-b border-border pb-10 md:flex-row md:items-end">
          <h1 className="text-4xl font-bold leading-tight text-fg sm:text-5xl">
            Every wheel.
            <br />
            <span className="italic text-fg-muted">Taken care of.</span>
          </h1>

          <p className="max-w-sm text-sm leading-relaxed text-fg-muted sm:text-base">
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

      {/* Bottom Booking CTA Band — utilitarian card */}
      <section className="bg-fg py-14 sm:py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div className="card-util p-6 md:flex-1">
            <span className="text-xs font-medium uppercase tracking-wider text-orange">
              Quick Workshop Service
            </span>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              Need fitting, alignment, or a puncture check today?
            </h2>
            <p className="mt-1 text-sm text-white/70">
              Open {shopInfo.timings} • {shopInfo.address}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 md:w-auto">
            <a
              href={getWhatsAppUrl('Hi Aadinath Tyres, I would like to book a wheel service.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-orange px-6 py-3 text-sm font-bold text-white transition hover:bg-orange/90"
            >
              <MessageCircle className="h-4 w-4" />
              Book on WhatsApp
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={shopInfo.phoneHref}
              className="inline-flex items-center gap-2 rounded-lg border-2 border-border px-6 py-3 text-sm font-bold text-white transition hover:border-orange hover:bg-white/5"
            >
              <Phone className="h-4 w-4 text-orange" />
              Call {shopInfo.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
