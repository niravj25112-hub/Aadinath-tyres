import { motion } from 'framer-motion';
import type { VehicleCategory } from '../../types';

export type CategoryFilter = 'all' | VehicleCategory;

interface CategoryTabsProps {
  activeCategory: CategoryFilter;
  onCategoryChange: (cat: CategoryFilter) => void;
  activeBrand: string;
  onBrandChange: (brand: string) => void;
  brands: string[];
}

const categories: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All Vehicles' },
  { id: 'car', label: 'Car & SUV' },
  { id: 'bike', label: 'Bike & Scooter' },
  { id: 'truck', label: 'Truck & Bus' },
  { id: 'tractor', label: 'Tractor & Farm' },
];

export default function CategoryTabs({
  activeCategory,
  onCategoryChange,
  activeBrand,
  onBrandChange,
  brands,
}: CategoryTabsProps) {
  return (
    <div className="space-y-4">
      {/* Vehicle Category Tabs */}
      <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Vehicle Categories">
        {categories.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onCategoryChange(cat.id)}
              className={`relative cursor-pointer rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                isActive ? 'text-white' : 'bg-surface text-navy-dark/80 hover:text-navy-dark'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="product-category-pill"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  className="absolute inset-0 rounded-xl bg-navy-dark shadow-md"
                />
              )}
              <span className="relative z-10">{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Brand Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-cool-grey">
          Brand:
        </span>
        {['All', ...brands].map((brand) => {
          const isSelected = activeBrand === brand;
          return (
            <button
              key={brand}
              type="button"
              onClick={() => onBrandChange(brand)}
              className={`cursor-pointer rounded-full border px-3.5 py-1 text-xs font-semibold transition ${
                isSelected
                  ? 'border-brand-red bg-brand-red text-white shadow-sm'
                  : 'border-slate-200 bg-white text-navy-dark/75 hover:border-navy-dark/30 hover:text-navy-dark'
              }`}
            >
              {brand}
            </button>
          );
        })}
      </div>
    </div>
  );
}
