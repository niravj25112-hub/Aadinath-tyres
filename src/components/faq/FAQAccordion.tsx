import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import type { FAQItem } from '../../types';

interface FAQAccordionProps {
  items: FAQItem[];
}

export default function FAQAccordion({ items }: FAQAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-slate-200 border-y border-slate-200">
      {items.map((item, idx) => {
        const isOpen = openId === item.id;
        const num = idx + 1 < 10 ? `0${String(idx + 1)}` : String(idx + 1);

        return (
          <div key={item.id} className="transition-colors hover:bg-surface/40">
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="flex w-full cursor-pointer items-center justify-between gap-4 px-2 py-5 text-left sm:px-4"
            >
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-xs font-semibold text-brand-red">{num}</span>
                <span className="font-sans text-base font-bold text-navy-dark sm:text-lg">
                  {item.question}
                </span>
              </div>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-navy-dark transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-brand-red' : ''
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                  className="overflow-hidden"
                >
                  <p className="px-2 pb-6 pl-10 text-sm leading-relaxed text-cool-grey sm:px-4 sm:pl-12 sm:text-base">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
