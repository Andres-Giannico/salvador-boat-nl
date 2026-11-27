import type { SiteLocale } from "@/lib/site-locale";
import { pickLocale } from "@/lib/page-copy/pick";

export type FooterCopy = {
  aboutTitle: string;
  aboutText: string;
  aboutLink: string;
  explore: string;
  boatTrips: string;
  privateTrips: string;
  corporate: string;
  weddings: string;
  gallery: string;
  faq: string;
  blog: string;
  company: string;
  aboutUs: string;
  partners: string;
  contact: string;
  privacy: string;
  terms: string;
  contactTitle: string;
  whatsapp: string;
  kayakBefore: string;
  kayakLink: string;
  rights: string;
  backToTop: string;
  madeWith: string;
  reviewsTitle: string;
  reviewsNote: string;
};

const COPY: Record<SiteLocale, FooterCopy> = {
  en: {
    aboutTitle: "About Us",
    aboutText: "Experience Ibiza from the sea with our premium boat trips. Crystal-clear water and the Mediterranean, from San Antonio.",
    aboutLink: "About Salvador Ibiza",
    explore: "Explore",
    boatTrips: "Boat Trips",
    privateTrips: "Private Trips",
    corporate: "Corporate Events",
    weddings: "Weddings",
    gallery: "Gallery",
    faq: "FAQ",
    blog: "Blog",
    company: "Company",
    aboutUs: "About Us",
    partners: "Partners",
    contact: "Contact Us",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    contactTitle: "Contact",
    whatsapp: "WhatsApp Us",
    kayakBefore: "Discover more things to do in",
    kayakLink: "Ibiza on KAYAK",
    rights: "All rights reserved.",
    backToTop: "Back to top",
    madeWith: "Made with ❤️ from MDQ & IBZ",
    reviewsTitle: "What our guests say",
    reviewsNote: "Google reviews widget. Titles inside the widget follow the Elfsight project language.",
  },
  es: {
    aboutTitle: "Sobre nosotros",
    aboutText: "Vive Ibiza desde el mar con nuestras excursiones premium. Agua cristalina y Mediterráneo, desde San Antonio.",
    aboutLink: "Sobre Salvador Ibiza",
    explore: "Explorar",
    boatTrips: "Excursiones",
    privateTrips: "Charter privado",
    corporate: "Eventos de empresa",
    weddings: "Bodas",
    gallery: "Galería",
    faq: "Preguntas frecuentes",
    blog: "Blog",
    company: "Empresa",
    aboutUs: "Sobre nosotros",
    partners: "Partners",
    contact: "Contacto",
    privacy: "Política de privacidad",
    terms: "Términos del servicio",
    contactTitle: "Contacto",
    whatsapp: "Escríbenos por WhatsApp",
    kayakBefore: "Descubre más planes en",
    kayakLink: "Ibiza en KAYAK",
    rights: "Todos los derechos reservados.",
    backToTop: "Volver arriba",
    madeWith: "Hecho con ❤️ desde MDQ e IBZ",
    reviewsTitle: "Lo que dicen nuestros huéspedes",
    reviewsNote: "Widget de reseñas de Google. Los títulos internos dependen del idioma configurado en Elfsight.",
  },
  nl: {
    aboutTitle: "Over ons",
    aboutText: "Beleef Ibiza vanaf zee met onze premium boottochten. Helder water en de Middellandse Zee, vanuit San Antonio.",
    aboutLink: "Over Salvador Ibiza",
    explore: "Ontdekken",
    boatTrips: "Boottochten",
    privateTrips: "Privé tochten",
    corporate: "Zakelijke events",
    weddings: "Bruiloften",
    gallery: "Galerij",
    faq: "FAQ",
    blog: "Blog",
    company: "Bedrijf",
    aboutUs: "Over ons",
    partners: "Partners",
    contact: "Contact",
    privacy: "Privacybeleid",
    terms: "Voorwaarden",
    contactTitle: "Contact",
    whatsapp: "WhatsApp ons",
    kayakBefore: "Ontdek meer te doen in",
    kayakLink: "Ibiza op KAYAK",
    rights: "Alle rechten voorbehouden.",
    backToTop: "Terug naar boven",
    madeWith: "Gemaakt met ❤️ vanuit MDQ & IBZ",
    reviewsTitle: "Wat onze gasten zeggen",
    reviewsNote: "Google-reviews widget. Titels in de widget volgen de taal van het Elfsight-project.",
  },
  fr: {
    aboutTitle: "À propos",
    aboutText: "Vivez Ibiza depuis la mer avec nos excursions premium. Eau cristalline et Méditerranée, au départ de San Antonio.",
    aboutLink: "À propos de Salvador Ibiza",
    explore: "Explorer",
    boatTrips: "Excursions",
    privateTrips: "Charters privés",
    corporate: "Événements corporate",
    weddings: "Mariages",
    gallery: "Galerie",
    faq: "FAQ",
    blog: "Blog",
    company: "Entreprise",
    aboutUs: "À propos",
    partners: "Partenaires",
    contact: "Contact",
    privacy: "Politique de confidentialité",
    terms: "Conditions d'utilisation",
    contactTitle: "Contact",
    whatsapp: "WhatsApp",
    kayakBefore: "Découvrez plus d'idées à",
    kayakLink: "Ibiza sur KAYAK",
    rights: "Tous droits réservés.",
    backToTop: "Haut de page",
    madeWith: "Fait avec ❤️ depuis MDQ & IBZ",
    reviewsTitle: "Ce que disent nos clients",
    reviewsNote: "Widget d'avis Google. Les titres internes suivent la langue du projet Elfsight.",
  },
};

export function getFooterCopy(locale: SiteLocale): FooterCopy {
  return pickLocale(COPY, locale);
}
