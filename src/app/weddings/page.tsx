import WeddingsClientPage from './page.client';
import { getSiteUrl } from '@/config/site';
import { pageMetadata } from '@/lib/page-meta';
import { buildFaqPageSchema } from '@/lib/faq-schema';
import { getStaticPageSeo } from '@/lib/page-copy/static-seo';
import { getSiteLocale, type SiteLocale } from '@/lib/site-locale';

const WEDDING_FAQS: Record<SiteLocale, { question: string; answer: string }[]> = {
  en: [
    {
      question: 'How many guests can attend a boat wedding on Salvador Ibiza?',
      answer: 'Salvador Ibiza is licensed for up to 35 guests plus crew, making it ideal for intimate elopements, pre-wedding parties, and wedding celebrations at sea.',
    },
    {
      question: 'What are the wedding charter prices?',
      answer: 'Packages start at €1,500 for romantic elopements (up to 6 guests), €2,500 for intimate celebrations (up to 20 guests), and €4,000 for full luxury wedding experiences (up to 35 guests), plus optional catering and upgrades.',
    },
    {
      question: 'Where does the wedding boat depart from?',
      answer: 'All wedding charters depart from Puerto de San Antonio, Ibiza, and can cruise along the west coast (Cala Comte, Cala Bassa) or north coast depending on sea conditions.',
    },
    {
      question: 'Can we arrange catering, photography, and custom music?',
      answer: 'Yes. Standard open bar and light tapas are included, and you can upgrade to premium catering, champagne/spirits bottles, onboard photography, and your own playlist via our Bluetooth sound system.',
    },
  ],
  es: [
    {
      question: '¿Cuántos invitados caben en una boda en barco en Salvador Ibiza?',
      answer: 'Salvador Ibiza tiene capacidad autorizada para hasta 35 invitados más tripulación, ideal para bodas íntimas, pre-bodas y celebraciones en el mar.',
    },
    {
      question: '¿Cuánto cuestan los paquetes de boda en barco?',
      answer: 'Los paquetes empiezan en 1.500 € (hasta 6 invitados), 2.500 € para celebraciones íntimas (hasta 20 invitados) y 4.000 € para la experiencia completa (hasta 35 invitados), con opciones extra de catering y bebida.',
    },
    {
      question: '¿Desde dónde sale el barco para las bodas?',
      answer: 'Salimos desde el Puerto de San Antonio, Ibiza, con rutas por la costa oeste (Cala Comte, Cala Bassa) o la costa norte según las condiciones del mar.',
    },
    {
      question: '¿Se puede personalizar la música, el catering y la fotografía?',
      answer: 'Sí. Incluye barra libre estándar y tapas ligeras, y puedes añadir menú premium, botellas, fotógrafo a bordo y tu propia playlist por Bluetooth.',
    },
  ],
  nl: [
    {
      question: 'Hoeveel gasten kunnen mee met een bruiloft op Salvador Ibiza?',
      answer: 'Salvador Ibiza biedt plaats aan maximaal 35 gasten plus bemanning, ideaal voor intieme bruiloften en pre-wedding feestjes op zee.',
    },
    {
      question: 'Wat kosten de trouwpakketten op zee?',
      answer: 'Pakketten beginnen bij €1.500 (tot 6 gasten), €2.500 (tot 20 gasten) en €4.000 (tot 35 gasten), met optionele upgrades voor catering en drankjes.',
    },
    {
      question: 'Waar vertrekt de trouwboot?',
      answer: 'Alle charters vertrekken vanuit de haven van San Antonio, Ibiza, richting de westkust (Cala Comte, Cala Bassa) of noordkust.',
    },
    {
      question: 'Kunnen we catering, muziek en fotografie regelen?',
      answer: 'Ja. Standaard open bar en tapas zijn inbegrepen, en je kunt upgraden met luxe catering, flessen, een fotograaf aan boord en eigen muziek via Bluetooth.',
    },
  ],
  fr: [
    {
      question: "Combien d'invités peuvent assister à un mariage sur Salvador Ibiza ?",
      answer: "Salvador Ibiza accueille jusqu'à 35 invités plus équipage, idéal pour les mariages intimes, pré-mariages et célébrations en mer.",
    },
    {
      question: 'Quels sont les tarifs des forfaits mariage en bateau ?',
      answer: 'Les forfaits commencent à 1 500 € (jusqu’à 6 invités), 2 500 € (jusqu’à 20 invités) et 4 000 € (jusqu’à 35 invités), avec options traiteur et boissons.',
    },
    {
      question: "D'où part le bateau pour les mariages ?",
      answer: 'Tous les charters partent du port de San Antonio, Ibiza, vers la côte ouest (Cala Comte, Cala Bassa) ou la côte nord selon la météo.',
    },
    {
      question: 'Peut-on personnaliser le traiteur, la musique et la photo ?',
      answer: 'Oui. Open bar standard et tapas sont inclus, avec possibilité de traiteur premium, bouteilles, photographe à bord et playlist via Bluetooth.',
    },
  ],
};

const weddingLocale = getSiteLocale();
const weddingSeo = getStaticPageSeo('weddings', weddingLocale);

export const metadata = pageMetadata({
  ...weddingSeo,
  path: '/weddings',
  locale: weddingLocale,
  ogImage: '/images/boat/private-new/tapasycavapopabarco_1.webp',
  ogImageAlt: 'Elegant wedding setup with champagne and catering on Salvador Ibiza boat',
});

// Wedding Schema for better SEO
const weddingSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Ibiza Boat Wedding Ceremonies",
  "description": "Romantic wedding ceremonies and celebrations aboard Salvador Ibiza traditional wooden boat. Intimate packages for elopements and luxury weddings at sea.",
  "provider": {
    "@type": "LocalBusiness",
    "name": "Salvador Ibiza",
    "url": getSiteUrl()
  },
  "areaServed": {
    "@type": "Place",
    "name": "Ibiza, Balearic Islands, Spain"
  },
  "offers": [
    {
      "@type": "Offer",
      "name": "Romantic Elopement Package",
      "description": "Intimate wedding ceremony for up to 6 guests with champagne toast and romantic cruise",
      "price": "1500",
      "priceCurrency": "EUR"
    },
    {
      "@type": "Offer", 
      "name": "Intimate Celebration Package",
      "description": "Wedding celebration for up to 20 guests with premium catering, open bar and wedding coordinator",
      "price": "2500",
      "priceCurrency": "EUR"
    },
    {
      "@type": "Offer",
      "name": "Luxury Wedding Package", 
      "description": "Ultimate wedding experience for up to 35 guests with professional photographer and custom decorations",
      "price": "4000",
      "priceCurrency": "EUR"
    }
  ],
  "serviceType": "Wedding Ceremony",
  "category": "Wedding Services",
  "audience": {
    "@type": "Audience",
    "name": "Couples planning destination weddings"
  }
};

export default function WeddingsPage() {
  const faqSchema = buildFaqPageSchema(WEDDING_FAQS[weddingLocale]);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(weddingSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <WeddingsClientPage />
    </>
  );
} 