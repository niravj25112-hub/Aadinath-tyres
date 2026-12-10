import { ArrowUpRight, MessageCircle } from 'lucide-react';
import FAQAccordion from '../components/faq/FAQAccordion';
import { faqData } from '../data/faq';
import { getWhatsAppUrl } from '../utils/whatsapp';

export default function FAQ() {
  return (
    <div className="bg-white">
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <span className="text-xs font-bold uppercase tracking-[0.22em] text-brand-red">
          Helpful Answers
        </span>
        <h1 className="mt-3 text-4xl font-bold leading-tight text-navy-dark sm:text-5xl">
          Questions, <span className="italic">answered clearly.</span>
        </h1>
        <p className="mt-3 max-w-2xl text-base text-cool-grey">
          Everything you need to know about choosing the right tyre size, visiting our Chitri shop,
          and keeping your wheels in top shape.
        </p>

        <div className="mt-10">
          <FAQAccordion items={faqData} />
        </div>

        {/* Still Have Questions CTA */}
        <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-2xl bg-navy-dark p-7 text-white sm:flex-row sm:items-center sm:p-9">
          <div>
            <h2 className="text-xl font-bold text-white sm:text-2xl">
              Not sure which tyre fits your vehicle?
            </h2>
            <p className="mt-1 text-sm text-white/75">
              Message us your car, bike, or tractor model and we&apos;ll reply with the best options.
            </p>
          </div>
          <a
            href={getWhatsAppUrl('Hi Aadinath Tyres, I have a question about tyres for my vehicle.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-brand-red px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-red-dark"
          >
            <MessageCircle className="h-4 w-4" />
            Ask on WhatsApp
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
