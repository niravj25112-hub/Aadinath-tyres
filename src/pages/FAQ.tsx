import { ArrowUpRight, MessageCircle } from 'lucide-react';
import FAQAccordion from '../components/faq/FAQAccordion';
import { faqData } from '../data/faq';
import { getWhatsAppUrl } from '../utils/whatsapp';

export default function FAQ() {
  return (
    <div className="bg-bg">
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <span className="text-xs font-medium uppercase tracking-wider text-orange">
          Helpful Answers
        </span>
        <h1 className="mt-3 text-4xl font-bold leading-tight text-fg sm:text-5xl">
          Questions, <span className="italic text-fg-muted">answered clearly.</span>
        </h1>
        <p className="mt-3 max-w-2xl text-base text-fg-muted">
          Everything you need to know about choosing the right tyre size, visiting our Chitri shop,
          and keeping your wheels in top shape.
        </p>

        <div className="mt-10">
          <FAQAccordion items={faqData} />
        </div>

        {/* Still Have Questions CTA — utilitarian card */}
        <div className="mt-12 flex flex-col items-start justify-between gap-5 card-util p-7 sm:flex-row sm:items-center sm:p-9">
          <div>
            <h2 className="text-xl font-bold text-fg sm:text-2xl">
              Not sure which tyre fits your vehicle?
            </h2>
            <p className="mt-1 text-sm text-fg-muted">
              Message us your car, bike, or tractor model and we&apos;ll reply with the best options.
            </p>
          </div>
          <a
            href={getWhatsAppUrl('Hi Aadinath Tyres, I have a question about tyres for my vehicle.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-orange px-5 py-3 text-sm font-bold text-white transition hover:bg-orange/90"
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
