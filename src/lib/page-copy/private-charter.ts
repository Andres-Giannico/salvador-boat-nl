import type { SiteLocale } from "@/lib/site-locale";
import type { PageSeoFields } from "@/lib/seo-i18n";
import { pickLocale } from "@/lib/page-copy/pick";

const SEO: Record<SiteLocale, PageSeoFields> = {
  en: {
    title: "Private Boat Trips Ibiza - Your Exclusive Salvador Experience",
    description:
      "Exclusive private boat charter in Ibiza. Up to 35 guests, customized routes, premium service and all-inclusive luxury. From €1,350.",
    keywords:
      "private boat trips ibiza, private boat tour ibiza, private boat charter ibiza, exclusive boat tour",
    ogTitle: "Private Boat Trips Ibiza - Exclusive Salvador Experience",
    ogDescription:
      "Exclusive private boat charter in Ibiza. Up to 35 guests, customized routes and all-inclusive luxury.",
  },
  es: {
    title: "Charter Privado en Ibiza | Salvador",
    description:
      "Charter privado exclusivo en Ibiza. Hasta 35 invitados, rutas a medida y servicio premium todo incluido. Desde 1.350 €.",
    ogTitle: "Charter privado en barco en Ibiza | Salvador",
    ogDescription: "Barco privado para hasta 35 personas, rutas a medida y lujo todo incluido.",
  },
  nl: {
    title: "Privé Boottocht Ibiza | Salvador",
    description:
      "Exclusieve privé charter op Ibiza. Tot 35 gasten, route op maat en premium all-inclusive service. Vanaf €1.350.",
    ogTitle: "Privé bootcharter Ibiza | Salvador",
    ogDescription: "Privé boot voor maximaal 35 gasten, routes op maat en all-inclusive luxe.",
  },
  fr: {
    title: "Charter Privé à Ibiza | Salvador",
    description:
      "Charter privé exclusif à Ibiza. Jusqu'à 35 invités, itinéraire sur mesure et service premium tout inclus. Dès 1 350 €.",
    ogTitle: "Excursion bateau privée à Ibiza | Salvador",
    ogDescription: "Bateau privé jusqu'à 35 personnes, routes sur mesure et luxe tout inclus.",
  },
};

export type PrivateUi = {
  heroLine1: string;
  heroLine2: string;
  heroSubtitle: string;
  oasisPrefix: string;
  oasisAccent: string;
  body1: string;
  body2: string;
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
  bookTitle: string;
};

const UI: Record<SiteLocale, PrivateUi> = {
  en: {
    heroLine1: "Your Exclusive Ibiza",
    heroLine2: "Private Boat Charter",
    heroSubtitle: "Unforgettable moments, unparalleled freedom, and tailored luxury on the Mediterranean.",
    oasisPrefix: "Your Private",
    oasisAccent: "Oasis at Sea",
    body1:
      "Escape the ordinary and elevate your Ibiza holiday with a private charter aboard the historic Salvador. Cruise turquoise water, find secluded coves and create memories tailored to your group.",
    body2:
      "Celebrations, family time, clients or a perfect day at sea: we handle the details so you can enjoy the Mediterranean.",
    ctaTitle: "Ready to Set Sail on Your Perfect Ibiza Experience?",
    ctaText: "Charter the elegant Salvador boat and create unforgettable memories with your group",
    ctaButton: "Reserve Your Charter Now",
    bookTitle: "Book Your Private Charter",
  },
  es: {
    heroLine1: "Tu Ibiza exclusiva",
    heroLine2: "Charter privado",
    heroSubtitle: "Momentos inolvidables, libertad total y lujo a medida en el Mediterráneo.",
    oasisPrefix: "Tu oasis",
    oasisAccent: "privado en el mar",
    body1:
      "Eleva tus vacaciones en Ibiza con un charter privado a bordo del histórico Salvador. Aguas turquesas, calas escondidas y un día diseñado para tu grupo.",
    body2:
      "Celebraciones, familia, clientes o un día perfecto en el mar: nosotros nos ocupamos de los detalles.",
    ctaTitle: "¿Listo para zarpar en tu experiencia perfecta en Ibiza?",
    ctaText: "Alquila el elegante Salvador y crea recuerdos inolvidables con tu grupo",
    ctaButton: "Reservar el charter",
    bookTitle: "Reserva tu charter privado",
  },
  nl: {
    heroLine1: "Jouw exclusieve Ibiza",
    heroLine2: "Privé bootcharter",
    heroSubtitle: "Onvergetelijke momenten, totale vrijheid en luxe op maat op de Middellandse Zee.",
    oasisPrefix: "Jouw privé",
    oasisAccent: "oase op zee",
    body1:
      "Maak je Ibiza-vakantie bijzonder met een privé charter aan boord van de historische Salvador. Turkoois water, verborgen baaien en een dag op maat voor jouw groep.",
    body2:
      "Vieringen, familie, klanten of een perfecte dag op zee: wij regelen de details.",
    ctaTitle: "Klaar om te vertrekken voor jouw perfecte Ibiza-ervaring?",
    ctaText: "Charter de elegante Salvador en maak onvergetelijke herinneringen met je groep",
    ctaButton: "Charter reserveren",
    bookTitle: "Boek je privé charter",
  },
  fr: {
    heroLine1: "Votre Ibiza exclusive",
    heroLine2: "Charter privé",
    heroSubtitle: "Moments inoubliables, liberté totale et luxe sur mesure en Méditerranée.",
    oasisPrefix: "Votre oasis",
    oasisAccent: "privée en mer",
    body1:
      "Élevez vos vacances à Ibiza avec un charter privé à bord du Salvador historique. Eaux turquoise, criques secrètes et une journée pensée pour votre groupe.",
    body2:
      "Célébrations, famille, clients ou une journée parfaite en mer : nous gérons les détails.",
    ctaTitle: "Prêt à larguer les amarres pour votre expérience idéale à Ibiza ?",
    ctaText: "Affrétez l'élégant Salvador et créez des souvenirs inoubliables avec votre groupe",
    ctaButton: "Réserver le charter",
    bookTitle: "Réservez votre charter privé",
  },
};

export function getPrivateCharterSeo(locale: SiteLocale): PageSeoFields {
  return pickLocale(SEO, locale);
}

export function getPrivateCharterUi(locale: SiteLocale): PrivateUi {
  return pickLocale(UI, locale);
}
