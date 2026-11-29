import { motion } from 'framer-motion';
import { Phone, MessageCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { shopInfo } from '../../data/shopInfo';
import { getWhatsAppUrl } from '../../utils/whatsapp';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

export default function CTASection() {
  const { ref, isInView } = useScrollAnimation<HTMLElement>({ threshold: 0.2 });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-navy-dark py-16 sm:py-20"
    >
      {/* Decorative glows */}
      <div className="absolute -left-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-brand-red/15 blur-3xl" />
      <div className="absolute -right-24 top-1/4 h-64 w-64 rounded-full bg-brand-red/10 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8"
      >
        <span className="inline-block rounded-full bg-brand-red/20 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-brand-red">
          Ready to Roll?
        </span>

        <h2 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
          Need New Tyres? <br className="hidden sm:block" />
          <span className="text-brand-red">Let&apos;s Talk.</span>
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-lg text-white/70">
          Tell us your vehicle and we&apos;ll recommend the best tyres from our
          multi-brand collection. No obligation, just honest advice.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={shopInfo.phoneHref}
            className="inline-flex items-center gap-2 rounded-xl bg-brand-red px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-red/30 transition hover:bg-brand-red-dark hover:shadow-xl"
          >
            <Phone className="h-4 w-4" />
            Call Now
          </a>

          <a
            href={getWhatsAppUrl(
              'Hi Aadinath Tyres! I am looking for new tyres. Can you help me find the right ones?'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border-2 border-white/20 px-7 py-3.5 text-sm font-bold text-white transition hover:border-white/40 hover:bg-white/10"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Us
          </a>

          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 transition hover:text-white"
          >
            Browse Products
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
