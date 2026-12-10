import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import type { TyreProduct } from '../../types';
import { getWhatsAppUrl } from '../../utils/whatsapp';

const categoryLabels: Record<TyreProduct['category'], string> = {
  car: 'Car & SUV',
  bike: 'Bike & Scooter',
  truck: 'Truck & Commercial',
  tractor: 'Tractor & Farm',
};

interface TyreCardProps {
  tyre: TyreProduct;
  index: number;
}

export default function TyreCard({ tyre, index }: TyreCardProps) {
  const numLabel = index + 1 < 10 ? `0${String(index + 1)}` : String(index + 1);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.3) }}
      className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-red/30 hover:shadow-xl"
    >
      <div>
        {/* Top Row: Index + Category */}
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs font-semibold tracking-wider text-cool-grey">
            {numLabel}
          </span>
          <span className="rounded-full bg-surface px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-navy-dark">
            {categoryLabels[tyre.category]}
          </span>
        </div>

        {/* Brand & Model */}
        <div className="mt-4">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-brand-red">
            {tyre.brand}
          </span>
          <h3 className="mt-1 text-xl font-bold text-navy-dark">{tyre.model}</h3>
        </div>

        {/* Description */}
        <p className="mt-2.5 text-sm leading-relaxed text-cool-grey">{tyre.description}</p>

        {/* Popular Sizes */}
        <div className="mt-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-navy-dark/60">
            Popular Sizes
          </p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {tyre.popularSizes.map((size) => (
              <span
                key={size}
                className="rounded-md border border-slate-200 bg-surface/70 px-2.5 py-1 font-mono text-xs font-medium text-navy-dark"
              >
                {size}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Action — No Prices, Direct WhatsApp Enquiry */}
      <div className="mt-6 border-t border-slate-100 pt-4">
        <a
          href={getWhatsAppUrl(
            `Hi Aadinath Tyres, I want to enquire about ${tyre.brand} ${tyre.model} (${categoryLabels[tyre.category]}).`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-between rounded-xl bg-navy-dark px-4 py-2.5 text-sm font-semibold text-white transition group-hover:bg-brand-red"
        >
          <span className="flex items-center gap-2">
            <MessageCircle className="h-4 w-4" />
            Enquire on WhatsApp
          </span>
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </motion.article>
  );
}
