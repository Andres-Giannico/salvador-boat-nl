import type { SiteLocale } from "@/lib/site-locale";
import { pickLocale } from "@/lib/page-copy/pick";
import {
  getBookingGuaranteeSharedCancellation,
  getSharedMixedDepositObservation,
} from "@/lib/booking-deposit-policy";

export type SharedBookingUi = {
  guaranteesTitle: string;
  quickReservation: string;
  instantConfirmation: string;
  cancellation: string;
  allInclusive: string;
  expertGuides: string;
  partialPaymentStrong: string;
  partialPaymentRest: string;
  paymentMethodsTitle: string;
  securePayment: string;
  stripeProcessed: string;
  cardsAlt: string;
  ageTitle: string;
  adults: string;
  children: string;
  infants: string;
  freeLabel: string;
  guestsLabel: string;
  confirmPay: string;
  addons: string;
  childrenAge: string;
  infantAge: string;
  depositObservation: string;
};

const UI: Record<SiteLocale, Omit<SharedBookingUi, "cancellation" | "depositObservation">> = {
  en: {
    guaranteesTitle: "Booking Guarantees",
    quickReservation: "Quick and easy reservation",
    instantConfirmation: "Instant confirmation",
    allInclusive: "All-inclusive experiences",
    expertGuides: "Expert guides and personalized attention",
    partialPaymentStrong: "Partial online payment",
    partialPaymentRest: "(20€ per person to reserve), the rest is paid onboard on the day of the trip.",
    paymentMethodsTitle: "Payment Methods",
    securePayment: "Secure payment through major credit cards, Apple Pay, and Google Pay.",
    stripeProcessed: "All transactions are securely processed by Stripe.",
    cardsAlt: "Payment methods accepted",
    ageTitle: "Age Groups & Pricing",
    adults: "Adults:",
    children: "Children (6-12 years):",
    infants: "Infants (0-5 years):",
    freeLabel: "Free",
    guestsLabel: "Guests",
    confirmPay: "CONFIRM & PAY",
    addons: "Add-ons",
    childrenAge: "6 to 12 Years",
    infantAge: "0 to 6 Years",
  },
  es: {
    guaranteesTitle: "Garantías de reserva",
    quickReservation: "Reserva rápida y sencilla",
    instantConfirmation: "Confirmación inmediata",
    allInclusive: "Experiencias todo incluido",
    expertGuides: "Guías expertos y atención personalizada",
    partialPaymentStrong: "Pago parcial online",
    partialPaymentRest: "(20 € por persona para reservar); el resto se paga a bordo el día de la excursión.",
    paymentMethodsTitle: "Métodos de pago",
    securePayment: "Pago seguro con las principales tarjetas, Apple Pay y Google Pay.",
    stripeProcessed: "Todas las transacciones las procesa Stripe de forma segura.",
    cardsAlt: "Métodos de pago aceptados",
    ageTitle: "Edades y precios",
    adults: "Adultos:",
    children: "Niños (6-12 años):",
    infants: "Bebés (0-5 años):",
    freeLabel: "Gratis",
    guestsLabel: "Huéspedes",
    confirmPay: "CONFIRMAR Y PAGAR",
    addons: "Extras",
    childrenAge: "De 6 a 12 años",
    infantAge: "De 0 a 6 años",
  },
  nl: {
    guaranteesTitle: "Boekingsgaranties",
    quickReservation: "Snel en eenvoudig reserveren",
    instantConfirmation: "Directe bevestiging",
    allInclusive: "All-inclusive ervaringen",
    expertGuides: "Ervaren gidsen en persoonlijke aandacht",
    partialPaymentStrong: "Gedeeltelijke online betaling",
    partialPaymentRest: "(€20 per persoon om te reserveren); de rest betaal je aan boord op de dag van de tocht.",
    paymentMethodsTitle: "Betaalmethoden",
    securePayment: "Veilig betalen met creditcards, Apple Pay en Google Pay.",
    stripeProcessed: "Alle transacties worden veilig verwerkt door Stripe.",
    cardsAlt: "Geaccepteerde betaalmethoden",
    ageTitle: "Leeftijden en prijzen",
    adults: "Volwassenen:",
    children: "Kinderen (6-12 jaar):",
    infants: "Baby's (0-5 jaar):",
    freeLabel: "Gratis",
    guestsLabel: "Gasten",
    confirmPay: "BEVESTIGEN EN BETALEN",
    addons: "Extra's",
    childrenAge: "6 tot 12 jaar",
    infantAge: "0 tot 6 jaar",
  },
  fr: {
    guaranteesTitle: "Garanties de réservation",
    quickReservation: "Réservation rapide et simple",
    instantConfirmation: "Confirmation immédiate",
    allInclusive: "Expériences tout compris",
    expertGuides: "Guides experts et attention personnalisée",
    partialPaymentStrong: "Paiement partiel en ligne",
    partialPaymentRest: "(20 € par personne pour réserver) ; le solde se règle à bord le jour de l'excursion.",
    paymentMethodsTitle: "Moyens de paiement",
    securePayment: "Paiement sécurisé par cartes, Apple Pay et Google Pay.",
    stripeProcessed: "Toutes les transactions sont traitées de façon sécurisée par Stripe.",
    cardsAlt: "Moyens de paiement acceptés",
    ageTitle: "Âges et tarifs",
    adults: "Adultes :",
    children: "Enfants (6-12 ans) :",
    infants: "Bébés (0-5 ans) :",
    freeLabel: "Gratuit",
    guestsLabel: "Invités",
    confirmPay: "CONFIRMER ET PAYER",
    addons: "Options",
    childrenAge: "De 6 à 12 ans",
    infantAge: "De 0 à 6 ans",
  },
};

export function getSharedBookingUi(locale: SiteLocale): SharedBookingUi {
  const base = pickLocale(UI, locale);
  return {
    ...base,
    cancellation: getBookingGuaranteeSharedCancellation(locale),
    depositObservation: getSharedMixedDepositObservation(locale),
  };
}

/** Known English widget labels → locale. Applied when callers still pass EN strings. */
const WIDGET_PHRASES: Record<string, Record<SiteLocale, string>> = {
  "BOOK DAY TRIP": { en: "BOOK DAY TRIP", es: "RESERVAR EXCURSIÓN DE DÍA", nl: "DAGTOCHT BOEKEN", fr: "RÉSERVER EXCURSION JOUR" },
  "BOOK SUNSET TRIP": { en: "BOOK SUNSET TRIP", es: "RESERVAR ATARDECER", nl: "ZONSONDERGANG BOEKEN", fr: "RÉSERVER COUCHER DE SOLEIL" },
  "BOOK SAN ANTONIO TRIP": { en: "BOOK SAN ANTONIO TRIP", es: "RESERVAR SAN ANTONIO", nl: "SAN ANTONIO BOEKEN", fr: "RÉSERVER SAN ANTONIO" },
  "BOOK FAMILY TRIP": { en: "BOOK FAMILY TRIP", es: "RESERVAR EN FAMILIA", nl: "GEZINSTOCHT BOEKEN", fr: "RÉSERVER EN FAMILLE" },
  "BOOK GROUP TRIP": { en: "BOOK GROUP TRIP", es: "RESERVAR GRUPO", nl: "GROEPSTOCHT BOEKEN", fr: "RÉSERVER GROUPE" },
  "BOOK SUP TRIP": { en: "BOOK SUP TRIP", es: "RESERVAR PADDLE", nl: "SUP BOEKEN", fr: "RÉSERVER PADDLE" },
  "BOOK SNORKELING TRIP": { en: "BOOK SNORKELING TRIP", es: "RESERVAR SNORKEL", nl: "SNORKELEN BOEKEN", fr: "RÉSERVER SNORKEL" },
  "RESERVE NOW": { en: "RESERVE NOW", es: "RESERVAR AHORA", nl: "NU RESERVEREN", fr: "RÉSERVER" },
  "BOOK NOW": { en: "BOOK NOW", es: "RESERVAR", nl: "BOEKEN", fr: "RÉSERVER" },
  "INQUIRE NOW": { en: "INQUIRE NOW", es: "CONSULTAR AHORA", nl: "NU AANVRAGEN", fr: "DEMANDER" },
  "Select Charter Option": { en: "Select Charter Option", es: "Elige el charter", nl: "Kies je charter", fr: "Choisir le charter" },
  "Optional Upgrades (e.g., Extra Hours)": { en: "Optional Upgrades (e.g., Extra Hours)", es: "Extras (por ejemplo, horas extra)", nl: "Extra's (bijv. extra uren)", fr: "Options (par ex. heures en plus)" },
  "PAY CONFIRMATION DEPOSIT OF ": { en: "PAY CONFIRMATION DEPOSIT OF ", es: "PAGAR LA SEÑAL DE ", nl: "AANBETALING BETALEN VAN ", fr: "PAYER L'ACOMPTE DE " },
  "CONFIRM & PAY": { en: "CONFIRM & PAY", es: "CONFIRMAR Y PAGAR", nl: "BEVESTIGEN EN BETALEN", fr: "CONFIRMER ET PAYER" },
  "CLICK TO PAY": { en: "CLICK TO PAY", es: "PAGAR", nl: "BETALEN", fr: "PAYER" },
  "Day Experience": { en: "Day Experience", es: "Experiencia de día", nl: "Dagervaring", fr: "Expérience journée" },
  "Sunset Experience": { en: "Sunset Experience", es: "Experiencia atardecer", nl: "Zonsondergang", fr: "Expérience coucher de soleil" },
  "Add-ons": { en: "Add-ons", es: "Extras", nl: "Extra's", fr: "Options" },
  Guests: { en: "Guests", es: "Huéspedes", nl: "Gasten", fr: "Invités" },
  Quantity: { en: "Quantity", es: "Cantidad", nl: "Aantal", fr: "Quantité" },
  Participants: { en: "Participants", es: "Participantes", nl: "Deelnemers", fr: "Participants" },
  "6 to 12 Years": { en: "6 to 12 Years", es: "De 6 a 12 años", nl: "6 tot 12 jaar", fr: "De 6 à 12 ans" },
  "0 to 6 Years": { en: "0 to 6 Years", es: "De 0 a 6 años", nl: "0 tot 6 jaar", fr: "De 0 à 6 ans" },
  "0 to 5 Years": { en: "0 to 5 Years", es: "De 0 a 5 años", nl: "0 tot 5 jaar", fr: "De 0 à 5 ans" },
  "Experience Type": { en: "Experience Type", es: "Tipo de experiencia", nl: "Type ervaring", fr: "Type d'expérience" },
};

export function localizeWidgetString(value: string, locale: SiteLocale): string {
  const row = WIDGET_PHRASES[value];
  if (!row) return value;
  return row[locale] ?? value;
}

export function localizeWidgetProperties(
  props: Record<string, unknown> | undefined,
  locale: SiteLocale
): Record<string, unknown> {
  if (!props || locale === "en") return props ?? {};
  const keys = [
    "bookNow",
    "confirmReservationAndPay",
    "selectExperienceLabel",
    "addonsLabel",
    "quantity",
    "childrenAge",
    "infantAge",
  ] as const;
  const next: Record<string, unknown> = { ...props };
  for (const key of keys) {
    const value = next[key];
    if (typeof value === "string") {
      next[key] = localizeWidgetString(value, locale);
    }
  }
  return next;
}
