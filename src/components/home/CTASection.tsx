import { motion } from 'framer-motion';
import { ArrowUpRight, Check, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { shopInfo } from '../../data/shopInfo';
import { getWhatsAppUrl } from '../../utils/whatsapp';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const prepTips = [
  'Have your vehicle make and model ready.',
  'Note your tyre size on the sidewall, if you know it.',
  'Tell us about any steering vibration or uneven wear.',
];

/**
 * Bold 2-column visit preparation & enquiry band inspired by Screenshot 2 ("Pop in. Roll out happier.").
 */
export default function CTASection() {
  const { ref, isInView } = useScrollAnimation<HTMLElement>({ threshold: 0.2 });

  return (
    <section ref={ref} className="bg-navy-dark py-16 text-white sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.55 }}
        className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8"
      >
        {/* Left: Pop in. Roll out happier. */}
        <div className="lg:col-span-6 lg:border-r lg:border-white/15 lg:pr-10">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-brand-red">
            Let&apos;s Get You Road-Ready
          </span>

          <h2 className="mt-3 font-sans text-4xl font-bold leading-tight text-white sm:text-5xl">
            Pop in.
            <br />
            <span className="font-display italic">Roll out happier.</span>
          </h2>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/75 sm:text-base">
            Not sure what your tyres need? Start with a quick conversation — we&apos;ll help you
            work out the right step.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={getWhatsAppUrl(
                'Hi Aadinath Tyres! I am looking for tyres and would like your advice.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-red px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-red/30 transition hover:bg-brand-red-dark"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Us
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href={shopInfo.phoneHref}
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
            >
              <Phone className="h-4 w-4 text-brand-red" />
              Call {shopInfo.phoneDisplay}
            </a>
          </div>

          <p className="mt-4 text-xs text-white/55">
            {shopInfo.address} • {shopInfo.timings}
          </p>
        </div>

        {/* Right: Preparation Checklist + Quick FAQ links */}
        <div className="lg:col-span-6">
          <h3 className="font-sans text-2xl font-bold text-white sm:text-3xl">
            A little preparation.
            <br />A better visit.
          </h3>

          <ul className="mt-6 space-y-3.5">
            {prepTips.map((tip) => (
              <li key={tip} className="flex items-center gap-3 text-sm text-white/85 sm:text-base">
                <Check className="h-4 w-4 shrink-0 text-brand-red" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 divide-y divide-white/15 border-t border-white/15">
            <Link
              to="/faq"
              className="flex items-center justify-between py-3.5 text-sm font-semibold text-white/85 transition hover:text-brand-red"
            >
              <span>Where do I find my tyre size?</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              to="/faq"
              className="flex items-center justify-between py-3.5 text-sm font-semibold text-white/85 transition hover:text-brand-red"
            >
              <span>Can I buy tyres directly on this website?</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
