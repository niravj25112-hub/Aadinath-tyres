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
      className="group flex flex-col justify-between card-util-hover-lift border-2 border-border bg-white p-6"
    >
      <div>
        {/* Top Row: Index + Category — utilitarian badges */}
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono-tech text-xs font-semibold tracking-wider text-fg-muted">
            {numLabel}
          </span>
          <span className="tag-inspect">
            {categoryLabels[tyre.category]}
          </span>
        </div>

        {/* Brand & Model */}
        <div className="mt-4">
          <span className="inline-block text-xs font-medium uppercase tracking-wider text-orange">
            {tyre.brand}
          </span>
          <h3 className="mt-1 text-xl font-bold text-fg">{tyre.model}</h3>
        </div>

        {/* Description */}
        <p className="mt-2.5 text-sm leading-relaxed text-fg-muted">{tyre.description}</p>

        {/* Popular Sizes — technical spec style */}
        <div className="mt-4">
          <p className="text-[11px] font-medium uppercase tracking-wider text-fg-muted">
            Popular Sizes
          </p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {tyre.popularSizes.map((size) => (
              <span
                key={size}
                className="rounded-lg border-2 border-border bg-white px-2.5 py-1 font-mono-tech text-xs font-medium text-fg"
              >
                {size}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Action — No Prices, Direct WhatsApp Enquiry */}
      <div className="mt-6 border-t border-border pt-4">
        <a
          href={getWhatsAppUrl(
            `Hi Aadinath Tyres, I want to enquire about ${tyre.brand} ${tyre.model} (${categoryLabels[tyre.category]}).`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-between rounded-lg bg-orange px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange/90"
        >
          <span className="flex items-center gap-2">
            <MessageCircle className="h-4 w-4" />
            Enquire on WhatsApp
          </span>
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </motion.article>
  );
}
