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
      {/* Vehicle Category Tabs — utilitarian badge style */}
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
              className={`relative cursor-pointer rounded-lg border-2 px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
                isActive
                  ? 'border-orange bg-orange text-white'
                  : 'border-border bg-white text-fg hover:border-orange hover:bg-fg/5'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="product-category-pill"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  className="absolute inset-0 rounded-lg bg-orange"
                />
              )}
              <span className="relative z-10">{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Brand Filter Pills — inspection tag style */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-1 text-xs font-medium uppercase tracking-wider text-fg-muted">
          Brand:
        </span>
        {['All', ...brands].map((brand) => {
          const isSelected = activeBrand === brand;
          return (
            <button
              key={brand}
              type="button"
              onClick={() => onBrandChange(brand)}
              className={`cursor-pointer rounded-lg border-2 px-3.5 py-1 text-xs font-semibold transition-all duration-200 ${
                isSelected
                  ? 'border-orange bg-orange text-white'
                  : 'border-border bg-white text-fg hover:border-orange hover:bg-fg/5'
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
