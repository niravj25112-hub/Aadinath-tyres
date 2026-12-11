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
    <div className="bg-bg">
      {/* Editorial Header — utilitarian dark frame */}
      <section className="bg-fg py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-8">
            <span className="text-xs font-medium uppercase tracking-wider text-orange">
              Tyres That Fit Your Life
            </span>
            <h1 className="mt-3 text-4xl font-bold leading-tight text-white sm:text-5xl">
              Your vehicle. Your roads.{' '}
              <span className="italic text-white/70">Your right tyre.</span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/70">
              Daily commutes, family trips, farm work, or highway hauls — explore our genuine
              multi-brand range. We don&apos;t list online prices because offers &amp; fitment vary;
              message us anytime for an honest quote.
            </p>

            {/* Feature Tags — inspection tag style */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              {['Everyday comfort', 'Wet-weather grip', 'Value & performance'].map((tag) => (
                <span
                  key={tag}
                  className="tag-inspect"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Helpful Sidewall Tip Card — utilitarian card */}
          <div className="card-util p-6 lg:col-span-4">
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-orange">
              <Info className="h-4 w-4" />
              Quick Tyre Size Tip
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-white/80">
              Your tyre size is printed right on the rubber sidewall — look for a code like{' '}
              <span className="font-mono-tech font-bold text-white">205 / 55 R16</span>.
            </p>
            <a
              href={getWhatsAppUrl(
                'Hi Aadinath Tyres, I want to check tyre availability and quote for my vehicle.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 border-b-2 border-orange pb-1 text-sm font-semibold text-white transition hover:text-orange/80"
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
          <div className="mt-12 card-util p-10 text-center">
            <p className="text-lg font-bold text-fg">
              No matching tyres in this exact filter
            </p>
            <p className="mt-2 text-sm text-fg-muted">
              We stock many more sizes at our Chitri shop — message us your vehicle model on
              WhatsApp and we&apos;ll arrange the exact fit.
            </p>
            <a
              href={getWhatsAppUrl(
                `Hi Aadinath Tyres, I am looking for ${activeBrand} tyres.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-orange px-5 py-2.5 text-sm font-semibold text-white"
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
