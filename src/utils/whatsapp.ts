import { shopInfo } from '../data/shopInfo';

/**
 * Builds a WhatsApp click-to-chat URL with an optional pre-filled message.
 */
export function getWhatsAppUrl(message?: string): string {
  const number = shopInfo.whatsappNumber.replace(/\D/g, '');
  const base = `https://wa.me/${number}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
