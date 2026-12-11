import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Disc,
  Gauge,
  MessageCircle,
  Minus,
  MoveHorizontal,
  Plus,
  ScanSearch,
  Wind,
  Wrench,
} from 'lucide-react';
import type { DetailedServiceItem } from '../../data/services';
import { getWhatsAppUrl } from '../../utils/whatsapp';

function ServiceIcon({ iconName }: { iconName: string }) {
  const cls = 'h-5 w-5 text-fg-muted transition-colors group-hover:text-orange';
  switch (iconName) {
    case 'disc':
      return <Disc className={cls} />;
    case 'gauge':
      return <Gauge className={cls} />;
    case 'move-horizontal':
      return <MoveHorizontal className={cls} />;
    case 'wrench':
      return <Wrench className={cls} />;
    case 'scan-search':
      return <ScanSearch className={cls} />;
    default:
      return <Wind className={cls} />;
  }
}

interface ServiceRowProps {
  service: DetailedServiceItem;
  index: number;
}

export default function ServiceRow({ service, index }: ServiceRowProps) {
  const [isOpen, setIsOpen] = useState(index === 0);
  const numLabel = index + 1 < 10 ? `0${String(index + 1)}` : String(index + 1);

  return (
    <div className="group border-b border-border transition-colors hover:bg-fg/5">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="flex w-full cursor-pointer items-center justify-between gap-4 px-2 py-6 text-left sm:px-4 sm:py-7"
      >
        <div className="grid flex-1 items-center gap-4 md:grid-cols-12 md:gap-6">
          {/* Index + Icon — utilitarian badge + inspection tag icon */}
          <div className="flex items-center gap-4 md:col-span-4">
            <span className="font-mono-tech text-xs font-semibold text-fg-muted">{numLabel}</span>
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border-2 border-border bg-white transition group-hover:border-orange">
              <ServiceIcon iconName={service.iconName} />
            </div>
            <h3 className="text-lg font-bold text-fg sm:text-xl">
              {service.title}
            </h3>
          </div>

          {/* Short Description */}
          <p className="text-sm leading-relaxed text-fg-muted md:col-span-8">
            {service.description}
          </p>
        </div>

        {/* Expand / Collapse Square Button — utilitarian style */}
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border-2 transition ${
            isOpen
              ? 'border-orange bg-orange text-white'
              : 'border-border bg-white text-fg group-hover:border-orange'
          }`}
        >
          {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
        </span>
      </button>

      {/* Expandable Details */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="overflow-hidden"
          >
            <div className="flex flex-col justify-between gap-6 px-2 pb-7 pt-1 sm:px-4 md:flex-row md:items-end md:pl-14">
              <ul className="space-y-2.5">
                {service.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-2.5 text-sm text-fg">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-orange" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>

              <a
                href={getWhatsAppUrl(
                  `Hi Aadinath Tyres, I would like to book ${service.title} for my vehicle.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-orange px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange/90"
              >
                <MessageCircle className="h-4 w-4" />
                Book {service.title}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
