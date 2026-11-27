import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { getWhatsAppUrl } from '../../utils/whatsapp';

export default function WhatsAppButton() {
  return (
    <motion.a
      href={getWhatsAppUrl('Hello Aadinath Tyres! I would like to enquire about tyres/services.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Aadinath Tyres on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.6, type: 'spring', stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-[#1EBE5D]"
    >
      <MessageCircle className="h-5 w-5 fill-current" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </motion.a>
  );
}
