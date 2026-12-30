'use client';

import { motion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { businessContact } from '@/config/site';
import { getClientSiteLocale, type SiteLocale } from '@/lib/site-locale';

const LABELS: Record<SiteLocale, string> = {
  en: 'Chat with us',
  es: 'WhatsApp',
  nl: 'WhatsApp ons',
  fr: 'WhatsApp',
};

const DEFAULT_MESSAGES: Record<SiteLocale, string> = {
  en: "Hello, I'm interested in booking a boat trip with Salvador Ibiza.",
  es: 'Hola, estoy interesado/a en reservar una excursión en barco con Salvador Ibiza.',
  nl: 'Hallo, ik ben geïnteresseerd in het boeken van een boottocht bij Salvador Ibiza.',
  fr: "Bonjour, je souhaite réserver une excursion en bateau avec Salvador Ibiza.",
};

const PRIVATE_MESSAGES: Record<SiteLocale, string> = {
  en: "Hello, I'd like a quote for a private boat charter with Salvador Ibiza.",
  es: 'Hola, quiero pedir presupuesto para un charter privado con Salvador Ibiza.',
  nl: 'Hallo, ik wil graag een offerte voor een privé bootcharter bij Salvador Ibiza.',
  fr: 'Bonjour, je souhaite un devis pour un charter privé avec Salvador Ibiza.',
};

const CORPORATE_MESSAGES: Record<SiteLocale, string> = {
  en: "Hello, I'd like information about a corporate event aboard Salvador Ibiza.",
  es: 'Hola, quiero información sobre un evento de empresa a bordo de Salvador Ibiza.',
  nl: 'Hallo, ik wil graag informatie over een zakelijk evenement aan boord van Salvador Ibiza.',
  fr: "Bonjour, je souhaite des informations sur un événement corporate à bord de Salvador Ibiza.",
};

const WEDDING_MESSAGES: Record<SiteLocale, string> = {
  en: "Hello, I'd like information about a boat wedding or celebration on Salvador Ibiza.",
  es: 'Hola, quiero información sobre bodas o celebraciones en barco en Salvador Ibiza.',
  nl: 'Hallo, ik wil graag informatie over een bruiloft op zee bij Salvador Ibiza.',
  fr: 'Bonjour, je souhaite des informations sur un mariage en bateau avec Salvador Ibiza.',
};

function getPrefilledMessage(pathname: string, locale: SiteLocale): string {
  if (pathname.startsWith('/corporate-events')) return CORPORATE_MESSAGES[locale];
  if (pathname.startsWith('/weddings')) return WEDDING_MESSAGES[locale];
  if (pathname.startsWith('/private-boat-trips')) return PRIVATE_MESSAGES[locale];
  return DEFAULT_MESSAGES[locale];
}

const WhatsAppButton = () => {
  const pathname = usePathname() || '/';
  const locale = getClientSiteLocale();
  const phoneNumber = businessContact.whatsappNumber;
  const message = getPrefilledMessage(pathname, locale);

  const handleClick = () => {
    if (typeof window !== 'undefined' && Array.isArray((window as unknown as { dataLayer?: unknown[] }).dataLayer)) {
      (window as unknown as { dataLayer: Record<string, unknown>[] }).dataLayer.push({
        event: 'whatsapp_click',
        page_path: pathname,
        locale,
        lead_intent: pathname.startsWith('/corporate-events')
          ? 'corporate'
          : pathname.startsWith('/weddings')
            ? 'wedding'
            : pathname.startsWith('/private-boat-trips')
              ? 'private_charter'
              : 'general',
      });
    }
  };

  return (
    <motion.a
      href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={LABELS[locale]}
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-50"
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, duration: 0.5 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      <div className="flex items-center bg-green-600 text-white p-3 rounded-full shadow-lg hover:bg-green-700 transition-colors group">
        <svg fill="currentColor" viewBox="0 0 24 24" className="w-7 h-7">
          <path d="M17.6 6.2c-1.6-1.6-3.7-2.5-5.8-2.5-4.5 0-8.2 3.7-8.2 8.2 0 1.4.4 2.8 1.1 4l-1.2 4.3 4.4-1.2c1.2.7 2.5 1 3.9 1 0 0 0 0 0 0 4.5 0 8.2-3.7 8.2-8.2 0-2.2-.9-4.2-2.4-5.6zm-5.8 12.7c-1.2 0-2.4-.3-3.4-1l-.3-.1-2.5.7.7-2.5-.2-.3c-.7-1.1-1.1-2.5-1.1-3.8 0-3.8 3.1-6.9 6.9-6.9 1.8 0 3.6.7 4.9 2 1.3 1.3 2 3 2 4.9 0 3.8-3.1 6.9-6.9 7z" />
          <path d="M13.5 10.1l-1.6-.7c-.2-.1-.4-.1-.5.1-.1.2-.5.6-.6.7-.1.1-.2.1-.4 0-.2-.1-.7-.3-1.4-.9-.5-.5-.8-.9-.9-1.1-.1-.2 0-.3.1-.4.1-.1.2-.2.3-.4.1-.1.2-.2.2-.4.1-.2 0-.4 0-.5 0-.1-.5-1.2-.7-1.6-.2-.4-.4-.4-.5-.4h-.4c-.1 0-.4.1-.6.3-.2.3-.8.7-.8 1.8s.8 2.1.9 2.2c.1.1 1.4 2.2 3.5 3.1.5.2.9.3 1.2.4.5.2.9.1 1.3.1.4 0 1.2-.5 1.3-.9.1-.5.1-.9.1-1 0-.1-.1-.2-.3-.3z" />
        </svg>
        <span className="hidden md:block ml-2 font-medium">{LABELS[locale]}</span>
      </div>
    </motion.a>
  );
};

export default WhatsAppButton;
