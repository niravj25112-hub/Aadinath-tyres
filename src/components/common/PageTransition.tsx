import { type ReactNode } from 'react';
import { motion } from 'framer-motion';

interface PageTransitionProps {
  children: ReactNode;
}

export default function PageTransition({ children }: PageTransitionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.992 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -12, scale: 0.992 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
    >
      {/* Racing-red tread trail that wipes across the top on route change */}
      <motion.span
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 0.95 }}
        animate={{ scaleX: 1, opacity: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-brand-red"
      />

      {/* Rolling & spinning mini tyre gliding across the top edge */}
      <motion.div
        aria-hidden="true"
        initial={{ x: '-3rem', rotate: 0, opacity: 1 }}
        animate={{ x: '105vw', rotate: 720, opacity: [1, 1, 0.85, 0] }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none fixed top-14 left-0 z-50 drop-shadow-md"
      >
        <svg width="28" height="28" viewBox="0 0 100 100" fill="none">
          <circle cx="50" cy="50" r="42" stroke="#0F1F3D" strokeWidth="13" />
          <circle
            cx="50"
            cy="50"
            r="42"
            stroke="#1A3560"
            strokeWidth="13"
            strokeDasharray="7 7"
          />
          <circle cx="50" cy="50" r="25" stroke="#0F1F3D" strokeWidth="3.5" fill="#F4F6F9" />
          <line x1="50" y1="25" x2="50" y2="75" stroke="#0F1F3D" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="26" y1="42" x2="74" y2="58" stroke="#0F1F3D" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="34" y1="71" x2="66" y2="29" stroke="#0F1F3D" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="50" cy="50" r="9" fill="#E8162B" />
          <circle cx="50" cy="50" r="3.5" fill="#FFFFFF" />
        </svg>
      </motion.div>

      {children}
    </motion.div>
  );
}
