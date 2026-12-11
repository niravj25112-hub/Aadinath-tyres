import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, Camera, Wrench, Truck, Circle } from 'lucide-react';

const galleryCategories = [
  { id: 'all', label: 'All', icon: Camera },
  { id: 'workshop', label: 'Workshop', icon: Wrench },
  { id: 'services', label: 'Services', icon: Truck },
  { id: 'tyres', label: 'Tyres', icon: Circle },
] as const;

type GalleryCategory = typeof galleryCategories[number]['id'];

interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: Exclude<GalleryCategory, 'all'>;
  title: string;
  specs?: string[];
}

const galleryImages: GalleryImage[] = [
  {
    id: 'ws-1',
    src: '/services/tyre-fitting.jpg',
    alt: 'Tyre fitting station with modern equipment',
    category: 'workshop',
    title: 'Tyre Fitting Bay',
    specs: ['Hunter TCX635HD', '22"–30" Range', 'Run-flat Ready'],
  },
  {
    id: 'ws-2',
    src: '/services/wheel-balancing.jpg',
    alt: 'Digital wheel balancer in action',
    category: 'workshop',
    title: 'Wheel Balancing',
    specs: ['Hofmann Geodyna 7800', '±1g Accuracy', 'Auto Data Entry'],
  },
  {
    id: 'ws-3',
    src: '/services/wheel-alignment.jpg',
    alt: '3D wheel alignment system',
    category: 'workshop',
    title: '3D Alignment Bay',
    specs: ['Hunter HawkEye Elite', '4-Camera', 'Live Specs'],
  },
  {
    id: 'ws-4',
    src: '/services/puncture-repair.jpg',
    alt: 'Puncture repair workstation',
    category: 'workshop',
    title: 'Puncture Repair',
    specs: ['Vulcanizing Press', 'Mushroom Plugs', 'TUBELESS Only'],
  },
  {
    id: 'svc-1',
    src: '/services/tyre-fitting.jpg',
    alt: 'Technician mounting tyre on alloy wheel',
    category: 'services',
    title: 'Tyre Fitting Service',
    specs: ['Nitrogen Fill', 'Torque Wrench', 'Valve Replace'],
  },
  {
    id: 'svc-2',
    src: '/services/wheel-balancing.jpg',
    alt: 'Wheel balancing weights being applied',
    category: 'services',
    title: 'Wheel Balancing',
    specs: ['Adhesive Weights', 'Clip-on Weights', 'Road Force'],
  },
  {
    id: 'svc-3',
    src: '/services/wheel-alignment.jpg',
    alt: 'Alignment readings on screen',
    category: 'services',
    title: 'Wheel Alignment',
    specs: ['Camber/Caster/Toe', 'Steering Reset', 'Printout'],
  },
  {
    id: 'svc-4',
    src: '/services/puncture-repair.jpg',
    alt: 'Puncture being repaired with mushroom plug',
    category: 'services',
    title: 'Puncture Repair',
    specs: ['Internal Patch', 'Pressure Test', 'Warranty'],
  },
  {
    id: 'tyre-1',
    src: '/brands/bridgestone.png',
    alt: 'Bridgestone tyre range',
    category: 'tyres',
    title: 'Bridgestone',
    specs: ['Potenza', 'Turanza', 'Dueler', 'Ecopia'],
  },
  {
    id: 'tyre-2',
    src: '/brands/mrf.png',
    alt: 'MRF tyre range',
    category: 'tyres',
    title: 'MRF',
    specs: ['ZVTS', 'Wanderer', 'Perfinza', 'Muscle'],
  },
  {
    id: 'tyre-3',
    src: '/brands/ceat.png',
    alt: 'CEAT tyre range',
    category: 'tyres',
    title: 'CEAT',
    specs: ['SecuraDrive', 'Milaze', 'Gripp', 'CrossDrive'],
  },
  {
    id: 'tyre-4',
    src: '/brands/goodyear.png',
    alt: 'Goodyear tyre range',
    category: 'tyres',
    title: 'Goodyear',
    specs: ['Eagle F1', 'Assurance', 'Wrangler', 'EfficientGrip'],
  },
  {
    id: 'tyre-5',
    src: '/brands/jktyre.png',
    alt: 'JK Tyre range',
    category: 'tyres',
    title: 'JK Tyre',
    specs: ['UX Royale', 'Ranger', 'Blaze', 'Vectra'],
  },
  {
    id: 'tyre-6',
    src: '/brands/yokohama.png',
    alt: 'Yokohama tyre range',
    category: 'tyres',
    title: 'Yokohama',
    specs: ['ADVAN', 'BluEarth', 'Geolandar', 'iceGUARD'],
  },
];

const categoryLabels: Record<Exclude<GalleryCategory, 'all'>, string> = {
  workshop: 'Workshop',
  services: 'Services',
  tyres: 'Tyres',
};

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [lightboxOpen, setLightboxOpen] = useState<GalleryImage | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const filteredImages = activeCategory === 'all'
    ? galleryImages
    : galleryImages.filter((img) => img.category === activeCategory);

  const openLightbox = (image: GalleryImage) => {
    setLightboxOpen(image);
    setLightboxIndex(filteredImages.findIndex((img) => img.id === image.id));
  };

  const closeLightbox = () => setLightboxOpen(null);

  const navigateLightbox = (dir: number) => {
    const newIndex = (lightboxIndex + dir + filteredImages.length) % filteredImages.length;
    setLightboxIndex(newIndex);
    setLightboxOpen(filteredImages[newIndex]);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!lightboxOpen) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigateLightbox(-1);
    if (e.key === 'ArrowRight') navigateLightbox(1);
  };

  return (
    <>
      <section className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" onKeyDown={handleKeyDown}>
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <div>
              <span className="badge-stamp-fg text-sm sm:text-base">GALLERY</span>
              <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-bold text-fg tracking-tight">
                Workshop &amp; Work Gallery
              </h1>
              <p className="mt-3 max-w-xl text-fg-muted font-mono-tech text-sm">
                Real photos. Real equipment. No stock imagery.
              </p>
            </div>
            <div className="flex items-center gap-2 border-2 border-border p-1 card-util">
              {galleryCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium transition-all duration-200 ${
                    activeCategory === cat.id
                      ? 'bg-orange text-white'
                      : 'text-fg-muted hover:text-fg hover:bg-black/5'
                  }`}
                >
                  <cat.icon className="w-4 h-4" strokeWidth={2.5} aria-hidden="true" />
                  <span className="hidden sm:inline">{cat.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="mt-8 divider" />
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            { label: 'Service Bays', value: '4', spec: 'Hunter Equipped' },
            { label: 'Brands Stocked', value: '6', spec: 'Major Brands' },
            { label: 'Tyres Fitted / Mo', value: '300+', spec: 'Average' },
            { label: 'Years Operating', value: '12+', spec: 'Since 2012' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="card-util p-4 sm:p-6 border-2 border-border"
            >
              <div className="font-mono-tech text-3xl sm:text-4xl lg:text-5xl font-bold text-fg">
                {stat.value}
              </div>
              <div className="mt-1 font-medium text-fg">{stat.label}</div>
              <div className="mt-0.5 tag-inspect text-xs sm:text-sm">{stat.spec}</div>
            </motion.div>
          ))}
        </div>

        {/* Gallery Grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          role="list"
          aria-label="Workshop gallery"
        >
          {filteredImages.map((image, index) => (
            <motion.article
              key={image.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05, duration: 0.4 }}
              className="group relative cursor-pointer"
              role="listitem"
              onClick={() => openLightbox(image)}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && openLightbox(image)}
              tabIndex={0}
              aria-label={`View ${image.title} - ${image.alt}`}
            >
              <div className="relative aspect-[4/3] overflow-hidden card-util border-2 border-border">
                <motion.img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out"
                  style={{ transformOrigin: 'center center' }}
                  initial={{ scale: 1 }}
                  whileHover={{ scale: 1.08 }}
                />
                {/* Category badge */}
                <div className="absolute top-3 left-3 z-10">
                  <span className="tag-inspect px-2 py-1 text-xs">
                    {categoryLabels[image.category]}
                  </span>
                </div>
                {/* Expand icon overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                  <Expand
                    className="w-10 h-10 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 stroke-2"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </div>
                {/* Bottom gradient for text legibility */}
                <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/70 to-transparent" />
                {/* Title */}
                <div className="absolute bottom-3 left-3 right-3 z-10">
                  <h3 className="font-bold text-white text-lg sm:text-xl truncate">
                    {image.title}
                  </h3>
                  {image.specs && (
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      {image.specs.slice(0, 2).map((spec, i) => (
                        <span key={i} className="tag-inspect px-2 py-0.5 text-xs">
                          {spec}
                        </span>
                      ))}
                      {image.specs.length > 2 && (
                        <span className="tag-inspect px-2 py-0.5 text-xs text-fg-muted">
                          +{image.specs.length - 2} more
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {filteredImages.length === 0 && (
          <div className="card-util p-12 text-center border-2 border-border">
            <Camera className="mx-auto w-12 h-12 text-fg-muted mb-4" strokeWidth={1.5} />
            <h3 className="text-lg font-medium text-fg">No images in this category</h3>
            <p className="mt-1 text-fg-muted font-mono-tech text-sm">
              Check back soon — we're always adding more.
            </p>
          </div>
        )}
      </section>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-sm"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label={`${lightboxOpen.title} - Full size view`}
        >
          <div
            className="relative max-w-5xl w-full max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 z-10 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors text-white"
              aria-label="Close lightbox"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            {/* Nav buttons */}
            <button
              onClick={() => navigateLightbox(-1)}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors text-white hidden sm:flex"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" strokeWidth={2.5} />
            </button>
            <button
              onClick={() => navigateLightbox(1)}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors text-white hidden sm:flex"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" strokeWidth={2.5} />
            </button>

            {/* Image */}
            <div className="card-util border-2 border-border overflow-hidden relative">
              <img
                src={lightboxOpen.src}
                alt={lightboxOpen.alt}
                className="w-full h-auto max-h-[70vh] object-contain"
              />
              {/* Info panel */}
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 bg-gradient-to-t from-black/90 to-transparent">
                <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="badge-stamp-fg text-xs sm:text-sm">
                        {categoryLabels[lightboxOpen.category]}
                      </span>
                      <span className="font-mono-tech text-xs text-white/70">
                        {lightboxIndex + 1} / {filteredImages.length}
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white">
                      {lightboxOpen.title}
                    </h3>
                    {lightboxOpen.specs && lightboxOpen.specs.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-2">
                        {lightboxOpen.specs.map((spec, i) => (
                          <span key={i} className="tag-inspect px-3 py-1 text-sm">
                            {spec}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={closeLightbox}
                      className="px-4 py-2 bg-orange hover:bg-orange/90 text-white font-medium text-sm transition-colors border-2 border-orange"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Keyboard hint */}
            <p className="absolute bottom-6 left-1/2 -translate-x-1/2 font-mono-tech text-xs text-white/50 hidden md:block">
              ← → Navigate &nbsp;|&nbsp; Esc Close
            </p>
          </div>
        </motion.div>
      )}
    </>
  );
}