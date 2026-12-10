import { useMemo, useState } from 'react';
import { ArrowUpRight, Info, MessageCircle } from 'lucide-react';
import CategoryTabs, { type CategoryFilter } from '../components/products/CategoryTabs';
import TyreCard from '../components/products/TyreCard';
import { tyresData } from '../data/tyres';
import { getWhatsAppUrl } from '../utils/whatsapp';

const AUTHORIZED_BRANDS = ['MRF', 'CEAT', 'Yokohama', 'Goodyear', 'JK Tyre', 'Bridgestone'];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [activeBrand, setActiveBrand] = useState<string>('All');

  const filteredTyres = useMemo(
    () =>
      tyresData.filter((item) => {
        const matchesCat = activeCategory === 'all' || item.category === activeCategory;
        const matchesBrand = activeBrand === 'All' || item.brand === activeBrand;
        return matchesCat && matchesBrand;
      }),
    [activeCategory, activeBrand]
  );

  return (
    <div className="bg-white">
      {/* Editorial Dark Header inspired by Tyre Fit Banner */}
      <section className="relative overflow-hidden bg-navy-dark py-16 text-white sm:py-20">
        <div className="pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full bg-brand-red/15 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-8">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-brand-red">
              Tyres That Fit Your Life
            </span>
            <h1 className="mt-3 text-4xl font-bold leading-tight text-white sm:text-5xl">
              Your vehicle. Your roads.{' '}
              <span className="italic text-white/95">Your right tyre.</span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/75">
              Daily commutes, family trips, farm work, or highway hauls — explore our genuine
              multi-brand range. We don&apos;t list online prices because offers &amp; fitment vary;
              message us anytime for an honest quote.
            </p>

            {/* Clean Rectangular Feature Tags */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              {['Everyday comfort', 'Wet-weather grip', 'Value & performance'].map((tag) => (
                <span
                  key={tag}
                  className="border border-white/20 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/85"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Helpful Sidewall Tip Card */}
          <div className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm lg:col-span-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-red">
              <Info className="h-4 w-4" />
              Quick Tyre Size Tip
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-white/80">
              Your tyre size is printed right on the rubber sidewall — look for a code like{' '}
              <span className="font-mono font-bold text-white">205 / 55 R16</span>.
            </p>
            <a
              href={getWhatsAppUrl(
                'Hi Aadinath Tyres, I want to check tyre availability and quote for my vehicle.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 border-b border-brand-red pb-1 text-sm font-semibold text-white transition hover:text-brand-red"
            >
              Send your tyre size on WhatsApp
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Filters & Tyre Catalog */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <CategoryTabs
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          activeBrand={activeBrand}
          onBrandChange={setActiveBrand}
          brands={AUTHORIZED_BRANDS}
        />

        {filteredTyres.length > 0 ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredTyres.map((tyre, index) => (
              <TyreCard key={tyre.id} tyre={tyre} index={index} />
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-2xl border border-slate-200 bg-surface p-10 text-center">
            <p className="text-lg font-bold text-navy-dark">
              No matching tyres in this exact filter
            </p>
            <p className="mt-2 text-sm text-cool-grey">
              We stock many more sizes at our Chitri shop — message us your vehicle model on
              WhatsApp and we&apos;ll arrange the exact fit.
            </p>
            <a
              href={getWhatsAppUrl(
                `Hi Aadinath Tyres, I am looking for ${activeBrand} tyres.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-brand-red px-5 py-2.5 text-sm font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" />
              Ask on WhatsApp
            </a>
          </div>
        )}
      </section>
    </div>
  );
}
