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

export default function CTASection() {
  const { ref, isInView } = useScrollAnimation<HTMLElement>({ threshold: 0.2 });

  return (
    <section ref={ref} className="bg-fg py-16 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.55 }}
        className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8"
      >
        {/* Left: Pop in. Roll out happier. — utilitarian card */}
        <div className="lg:col-span-6 lg:border-r lg:border-border lg:pr-10">
          <span className="text-[11px] font-mono font-semibold uppercase tracking-widest text-orange">
            LET&apos;S GET YOU ROAD-READY
          </span>

          <h2 className="mt-3 text-3xl font-bold leading-[1.0] tracking-tight uppercase text-white sm:text-4xl lg:text-5xl">
            POP IN.
            <br />
            ROLL OUT HAPPIER.
          </h2>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70 sm:text-base">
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
              className="inline-flex items-center gap-2 rounded-lg bg-orange px-6 py-3.5 text-sm font-bold text-white transition hover:bg-orange/90"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Us
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href={shopInfo.phoneHref}
              className="inline-flex items-center gap-2 rounded-lg border-2 border-border px-6 py-3.5 text-sm font-bold text-white transition hover:border-orange hover:bg-white/5"
            >
              <Phone className="h-4 w-4 text-orange" />
              Call {shopInfo.phoneDisplay}
            </a>
          </div>

          <p className="mt-4 text-xs font-mono-tech text-white/50">
            {shopInfo.address} • {shopInfo.timings}
          </p>
        </div>

        {/* Right: Preparation Checklist + Quick FAQ links — utilitarian card */}
        <div className="lg:col-span-6 border-2 border-white/10 bg-white/5 p-6 lg:pl-10">
          <h3 className="text-2xl font-bold text-white sm:text-3xl">
            A little preparation.
            <br />A better visit.
          </h3>

          <ul className="mt-6 space-y-3.5">
            {prepTips.map((tip) => (
              <li key={tip} className="flex items-center gap-3 text-sm text-white/85 sm:text-base">
                <Check className="h-4 w-4 shrink-0 text-orange" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 divide-y divide-white/10 border-t border-white/10">
            <Link
              to="/faq"
              className="flex items-center justify-between py-3.5 text-sm font-semibold text-white/85 transition hover:text-orange"
            >
              <span>Where do I find my tyre size?</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              to="/faq"
              className="flex items-center justify-between py-3.5 text-sm font-semibold text-white/85 transition hover:text-orange"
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
