import type { SiteLocale } from "@/lib/site-locale";
import { pickLocale } from "@/lib/page-copy/pick";

export type HomeCard = {
  title: string;
  description: string;
  features: string[];
  price: string;
  priceSubtext: string;
  detailsText: string;
  ctaText: string;
  badgeText?: string;
};

export type HomeSections = {
  chooseTitle: string;
  chooseText: string;
  activitiesTitle: string;
  activitiesText: string;
  explorePrefix: string;
  viewAll: string;
  day: HomeCard;
  sunset: HomeCard;
  privateCharter: HomeCard;
  activities: { title: string; description: string }[];
};

const COPY: Record<SiteLocale, HomeSections> = {
  en: {
    chooseTitle: "Choose Your Ibiza Boat Experience",
    chooseText: "All-inclusive shared trips from €80 per adult, or exclusive private charters from €1350.",
    activitiesTitle: "Our Activities",
    activitiesText: "Discover the experiences Salvador offers in the clear water of Ibiza.",
    explorePrefix: "Explore",
    viewAll: "View All Trips",
    day: {
      title: "Daytime Experience",
      description: "Sun, sea, and adventure await.",
      features: ["15 Premium Paddle Boards & 2 Kayaks", "Snorkeling Equipment", "Swimming in Crystal Clear Waters", "Premium Open Bar & Fresh Sangria", "Spanish Tapas & Fresh Fruit", "Premium Sound System"],
      price: "€80 per adult",
      priceSubtext: "Children 6-12: €45 | Under 6: Free",
      detailsText: "Explore Details",
      ctaText: "Reserve Day Trip — €80",
    },
    sunset: {
      title: "Sunset Voyage",
      description: "Experience Ibiza's iconic sunset from the sea.",
      features: ["Sunset Swimming at Hidden Coves", "15 Paddle Boards & 2 Kayaks", "Snorkeling Equipment", "Premium Bar & Unlimited Cava", "Spanish Tapas Selection", "Sunset at Café Mambo"],
      price: "€80 per adult",
      priceSubtext: "Children 6-12: €45 | Under 6: Free",
      detailsText: "Explore Details",
      ctaText: "Reserve Sunset — €80",
    },
    privateCharter: {
      title: "Private Experience",
      description: "Your personalized day at sea.",
      features: ["Full Water Sports Equipment", "Private Swimming Spots", "Customized Route", "Premium Open Bar", "Catering Options", "Up to 35 Guests"],
      price: "Starting at €1350",
      priceSubtext: "Additional guests: €30 per person",
      detailsText: "Request Information",
      ctaText: "Request Private Charter",
      badgeText: "4 Hours",
    },
    activities: [
      { title: "Sunset Trip", description: "Ibiza's best sunsets, seen from the sea" },
      { title: "San Antonio", description: "Depart from San Antonio with everything included" },
      { title: "Snorkeling", description: "Clear water and gear included" },
      { title: "Groups", description: "For celebrations and larger groups" },
      { title: "Paddle Surf", description: "Paddle in Ibiza's coves" },
      { title: "All Inclusive", description: "Drinks, tapas and gear on board" },
      { title: "Day Trip", description: "A daytime cruise to the best spots" },
      { title: "Family", description: "A calm trip to enjoy with the family" },
    ],
  },
  es: {
    chooseTitle: "Elige tu experiencia en barco en Ibiza",
    chooseText: "Excursiones compartidas todo incluido desde 80 € por adulto, o charter privado desde 1.350 €.",
    activitiesTitle: "Nuestras actividades",
    activitiesText: "Descubre las experiencias que Salvador ofrece en las aguas de Ibiza.",
    explorePrefix: "Ver",
    viewAll: "Ver todas las excursiones",
    day: {
      title: "Excursión de día",
      description: "Sol, mar y un día en el agua.",
      features: ["15 paddle y 2 kayaks", "Equipo de snorkel", "Baño en aguas claras", "Barra libre y sangría", "Tapas y fruta", "Equipo de sonido"],
      price: "80 € por adulto",
      priceSubtext: "Niños 6-12: 45 € | Menores de 6: gratis",
      detailsText: "Ver detalles",
      ctaText: "Reservar el día — 80 €",
    },
    sunset: {
      title: "Atardecer",
      description: "El atardecer de Ibiza visto desde el mar.",
      features: ["Baño al atardecer en calas", "15 paddle y 2 kayaks", "Equipo de snorkel", "Barra libre y cava", "Selección de tapas", "Atardecer en Café Mambo"],
      price: "80 € por adulto",
      priceSubtext: "Niños 6-12: 45 € | Menores de 6: gratis",
      detailsText: "Ver detalles",
      ctaText: "Reservar el atardecer — 80 €",
    },
    privateCharter: {
      title: "Charter privado",
      description: "Un día en el mar solo para tu grupo.",
      features: ["Material de deportes de agua", "Paradas de baño privadas", "Ruta a medida", "Barra libre", "Opciones de catering", "Hasta 35 invitados"],
      price: "Desde 1.350 €",
      priceSubtext: "Invitados extra: 30 € por persona",
      detailsText: "Pedir información",
      ctaText: "Pedir charter privado",
      badgeText: "4 horas",
    },
    activities: [
      { title: "Atardecer", description: "Los mejores atardeceres de Ibiza, desde el mar" },
      { title: "San Antonio", description: "Salida desde San Antonio, todo incluido" },
      { title: "Snorkel", description: "Agua clara y equipo incluido" },
      { title: "Grupos", description: "Para celebraciones y grupos grandes" },
      { title: "Paddle surf", description: "Paddle en las calas de Ibiza" },
      { title: "Todo incluido", description: "Bebidas, tapas y material a bordo" },
      { title: "Excursión de día", description: "Un crucero diurno a los mejores sitios" },
      { title: "Familia", description: "Una salida tranquila para disfrutar en familia" },
    ],
  },
  nl: {
    chooseTitle: "Kies je bootervaring op Ibiza",
    chooseText: "All-inclusive gedeelde tochten vanaf €80 per volwassene, of een privé charter vanaf €1350.",
    activitiesTitle: "Onze activiteiten",
    activitiesText: "Ontdek wat Salvador aanbiedt in het heldere water van Ibiza.",
    explorePrefix: "Bekijk",
    viewAll: "Alle tochten bekijken",
    day: {
      title: "Dagtocht",
      description: "Zon, zee en een dag op het water.",
      features: ["15 paddleboards en 2 kajaks", "Snorkeluitrusting", "Zwemmen in helder water", "Open bar en sangria", "Tapas en fruit", "Geluidssysteem"],
      price: "€80 per volwassene",
      priceSubtext: "Kinderen 6-12: €45 | Onder 6: gratis",
      detailsText: "Details bekijken",
      ctaText: "Dagtocht reserveren — €80",
    },
    sunset: {
      title: "Zonsondergang",
      description: "De zonsondergang van Ibiza vanaf zee.",
      features: ["Zwemmen bij zonsondergang", "15 paddleboards en 2 kajaks", "Snorkeluitrusting", "Open bar en cava", "Selectie tapas", "Zonsondergang bij Café Mambo"],
      price: "€80 per volwassene",
      priceSubtext: "Kinderen 6-12: €45 | Onder 6: gratis",
      detailsText: "Details bekijken",
      ctaText: "Zonsondergang reserveren — €80",
    },
    privateCharter: {
      title: "Privé charter",
      description: "Een dag op zee alleen voor jouw groep.",
      features: ["Volledig watersportmateriaal", "Eigen zwemplekken", "Route op maat", "Open bar", "Cateringopties", "Tot 35 gasten"],
      price: "Vanaf €1350",
      priceSubtext: "Extra gasten: €30 per persoon",
      detailsText: "Informatie aanvragen",
      ctaText: "Privé charter aanvragen",
      badgeText: "4 uur",
    },
    activities: [
      { title: "Zonsondergang", description: "De mooiste zonsondergangen van Ibiza, vanaf zee" },
      { title: "San Antonio", description: "Vertrek vanuit San Antonio, alles inbegrepen" },
      { title: "Snorkelen", description: "Helder water en materiaal inbegrepen" },
      { title: "Groepen", description: "Voor vieringen en grotere groepen" },
      { title: "Paddle surf", description: "Paddelen in de baaien van Ibiza" },
      { title: "All-inclusive", description: "Drank, tapas en materiaal aan boord" },
      { title: "Dagtocht", description: "Een dagcruise naar de mooiste plekken" },
      { title: "Gezin", description: "Een rustige tocht om samen te doen" },
    ],
  },
  fr: {
    chooseTitle: "Choisissez votre expérience en bateau à Ibiza",
    chooseText: "Sorties partagées tout inclus dès 80 € par adulte, ou charter privé dès 1 350 €.",
    activitiesTitle: "Nos activités",
    activitiesText: "Découvrez les expériences Salvador dans les eaux claires d'Ibiza.",
    explorePrefix: "Voir",
    viewAll: "Voir toutes les excursions",
    day: {
      title: "Excursion de jour",
      description: "Soleil, mer et une journée sur l'eau.",
      features: ["15 paddles et 2 kayaks", "Équipement de snorkeling", "Bain en eau claire", "Open bar et sangria", "Tapas et fruits", "Sono"],
      price: "80 € par adulte",
      priceSubtext: "Enfants 6-12 ans : 45 € | Moins de 6 ans : gratuit",
      detailsText: "Voir les détails",
      ctaText: "Réserver la journée — 80 €",
    },
    sunset: {
      title: "Coucher de soleil",
      description: "Le coucher de soleil d'Ibiza vu depuis la mer.",
      features: ["Bain au coucher du soleil", "15 paddles et 2 kayaks", "Équipement de snorkeling", "Open bar et cava", "Sélection de tapas", "Coucher de soleil à Café Mambo"],
      price: "80 € par adulte",
      priceSubtext: "Enfants 6-12 ans : 45 € | Moins de 6 ans : gratuit",
      detailsText: "Voir les détails",
      ctaText: "Réserver le sunset — 80 €",
    },
    privateCharter: {
      title: "Charter privé",
      description: "Une journée en mer rien que pour votre groupe.",
      features: ["Matériel nautique complet", "Arrêts de baignade privés", "Itinéraire sur mesure", "Open bar", "Options de restauration", "Jusqu'à 35 invités"],
      price: "Dès 1 350 €",
      priceSubtext: "Invités supplémentaires : 30 € par personne",
      detailsText: "Demander des informations",
      ctaText: "Demander un charter privé",
      badgeText: "4 heures",
    },
    activities: [
      { title: "Coucher de soleil", description: "Les plus beaux couchers de soleil d'Ibiza, depuis la mer" },
      { title: "San Antonio", description: "Départ de San Antonio, tout inclus" },
      { title: "Snorkeling", description: "Eau claire et matériel inclus" },
      { title: "Groupes", description: "Pour les célébrations et les grands groupes" },
      { title: "Paddle", description: "Paddle dans les criques d'Ibiza" },
      { title: "Tout inclus", description: "Boissons, tapas et matériel à bord" },
      { title: "Excursion de jour", description: "Une croisière de jour vers les plus beaux spots" },
      { title: "Famille", description: "Une sortie calme à partager en famille" },
    ],
  },
};

export function getHomeSections(locale: SiteLocale): HomeSections {
  return pickLocale(COPY, locale);
}
