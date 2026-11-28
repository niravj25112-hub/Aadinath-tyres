import { AnimatePresence, motion } from 'framer-motion';

interface TyreLoaderProps {
  isLoading: boolean;
}

export default function TyreLoader({ isLoading }: TyreLoaderProps) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="tyre-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeOut' } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white"
        >
          {/* Custom SVG Tyre with Rim Spokes */}
          <motion.svg
            width="88"
            height="88"
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1.15, ease: 'linear' }}
            aria-label="Loading Aadinath Tyres"
          >
            {/* Outer tyre rubber */}
            <circle cx="50" cy="50" r="44" stroke="#0F1F3D" strokeWidth="12" />
            {/* Tread notches */}
            <circle
              cx="50"
              cy="50"
              r="44"
              stroke="#1A3560"
              strokeWidth="12"
              strokeDasharray="6 6"
            />
            {/* Inner rim ring */}
            <circle cx="50" cy="50" r="28" stroke="#0F1F3D" strokeWidth="3.5" fill="#F4F6F9" />
            {/* 5 Alloy Spokes */}
            <line x1="50" y1="22" x2="50" y2="78" stroke="#0F1F3D" strokeWidth="4" strokeLinecap="round" />
            <line x1="23.4" y1="41.3" x2="76.6" y2="58.7" stroke="#0F1F3D" strokeWidth="4" strokeLinecap="round" />
            <line x1="33.5" y1="72.6" x2="66.5" y2="27.4" stroke="#0F1F3D" strokeWidth="4" strokeLinecap="round" />
            <line x1="23.4" y1="58.7" x2="76.6" y2="41.3" stroke="#0F1F3D" strokeWidth="4" strokeLinecap="round" />
            <line x1="33.5" y1="27.4" x2="66.5" y2="72.6" stroke="#0F1F3D" strokeWidth="4" strokeLinecap="round" />
            {/* Center hub cap */}
            <circle cx="50" cy="50" r="9" fill="#E8162B" />
            <circle cx="50" cy="50" r="3.5" fill="#FFFFFF" />
          </motion.svg>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.4 }}
            className="mt-5 flex flex-col items-center text-center"
          >
            <img
              src="/logo.png"
              alt="Aadinath Tyres"
              className="h-14 w-auto object-contain"
            />
            <p className="mt-2 text-xs uppercase tracking-[0.2em] text-cool-grey">
              Rolling out...
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
