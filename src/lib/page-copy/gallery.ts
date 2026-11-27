import type { SiteLocale } from "@/lib/site-locale";
import { pickLocale } from "@/lib/page-copy/pick";

export type GalleryCopy = {
  title: string;
  intro: string;
  sunsetTitle: string;
  sunsetText: string;
  sportsTitle: string;
  sportsText: string;
  luxuryTitle: string;
  luxuryText: string;
  ctaBefore: string;
  ctaLink: string;
  ctaAfter: string;
  videoTitle: string;
  videoText: string;
  videoFrame: string;
  book: string;
};

const COPY: Record<SiteLocale, GalleryCopy> = {
  en: {
    title: "Salvador Ibiza Gallery",
    intro: "Discover Salvador Ibiza boat trips through our photo gallery. From aerial views to moments on deck, these images show our all-inclusive experiences around Ibiza.",
    sunsetTitle: "Sunset Adventures",
    sunsetText: "Ibiza sunsets from our traditional wooden boat. Golden hour, calm water and the open sea.",
    sportsTitle: "Water Sports",
    sportsText: "Paddleboarding, kayaking and snorkeling in clear Mediterranean water, with paddleboards and gear on board.",
    luxuryTitle: "All-Inclusive",
    luxuryText: "Spanish tapas, drinks and time on deck during our day and sunset trips.",
    ctaBefore: "Ready to create your own memories?",
    ctaLink: "Book your Salvador Ibiza adventure",
    ctaAfter: "and become part of the gallery.",
    videoTitle: "Experience Salvador Ibiza",
    videoText: "Take a short look at a day on the water with us.",
    videoFrame: "Salvador Ibiza boat experience",
    book: "Book Your Experience",
  },
  es: {
    title: "Galería de Salvador Ibiza",
    intro: "Descubre las excursiones en barco de Salvador Ibiza en esta galería. De las vistas aéreas a los momentos en cubierta: así son nuestras experiencias todo incluido alrededor de Ibiza.",
    sunsetTitle: "Atardeceres",
    sunsetText: "Los atardeceres de Ibiza desde nuestro barco de madera. Hora dorada, agua en calma y mar abierto.",
    sportsTitle: "Deportes de agua",
    sportsText: "Paddle, kayak y snorkel en el Mediterráneo, con tablas y material a bordo.",
    luxuryTitle: "Todo incluido",
    luxuryText: "Tapas, bebidas y tiempo en cubierta en las excursiones de día y de atardecer.",
    ctaBefore: "¿Listo para crear tus propios recuerdos?",
    ctaLink: "Reserva tu aventura con Salvador Ibiza",
    ctaAfter: "y forma parte de la galería.",
    videoTitle: "Vive Salvador Ibiza",
    videoText: "Un vistazo corto a un día en el mar con nosotros.",
    videoFrame: "Experiencia en barco Salvador Ibiza",
    book: "Reservar la experiencia",
  },
  nl: {
    title: "Galerij van Salvador Ibiza",
    intro: "Ontdek de boottochten van Salvador Ibiza in deze galerij. Van luchtfoto's tot momenten op het dek: zo zien onze all-inclusive ervaringen rond Ibiza eruit.",
    sunsetTitle: "Zonsondergangen",
    sunsetText: "De zonsondergangen van Ibiza vanaf onze traditionele houten boot. Gouden uur, kalm water en open zee.",
    sportsTitle: "Watersport",
    sportsText: "Paddelen, kajakken en snorkelen in helder Middellandse Zeewater, met boards en materiaal aan boord.",
    luxuryTitle: "All-inclusive",
    luxuryText: "Spaanse tapas, drankjes en tijd op het dek tijdens onze dag- en zonsondergangtochten.",
    ctaBefore: "Klaar om je eigen herinneringen te maken?",
    ctaLink: "Boek je Salvador Ibiza-avontuur",
    ctaAfter: "en kom in de galerij.",
    videoTitle: "Beleef Salvador Ibiza",
    videoText: "Een korte blik op een dag op het water met ons.",
    videoFrame: "Salvador Ibiza bootervaring",
    book: "Ervaring boeken",
  },
  fr: {
    title: "Galerie Salvador Ibiza",
    intro: "Découvrez les excursions en bateau de Salvador Ibiza dans cette galerie. Des vues aériennes aux moments sur le pont : voici nos expériences tout inclus autour d'Ibiza.",
    sunsetTitle: "Couchers de soleil",
    sunsetText: "Les couchers de soleil d'Ibiza depuis notre bateau en bois. Heure dorée, eau calme et mer ouverte.",
    sportsTitle: "Sports nautiques",
    sportsText: "Paddle, kayak et snorkeling en Méditerranée, avec planches et matériel à bord.",
    luxuryTitle: "Tout inclus",
    luxuryText: "Tapas, boissons et temps sur le pont pendant les sorties de jour et au coucher du soleil.",
    ctaBefore: "Prêt à créer vos propres souvenirs ?",
    ctaLink: "Réservez votre aventure Salvador Ibiza",
    ctaAfter: "et rejoignez la galerie.",
    videoTitle: "Vivre Salvador Ibiza",
    videoText: "Un court aperçu d'une journée en mer avec nous.",
    videoFrame: "Expérience en bateau Salvador Ibiza",
    book: "Réserver l'expérience",
  },
};

export function getGalleryCopy(locale: SiteLocale): GalleryCopy {
  return pickLocale(COPY, locale);
}
