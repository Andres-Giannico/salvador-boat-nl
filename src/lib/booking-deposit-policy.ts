/**
 * Deposit and cancellation copy for Turbookings widgets and marketing UI.
 * Shared/mixed trips: €20/person deposit, refund only if cancelled >48h before departure.
 * Private charters: confirmation deposit, refund only if cancelled >72h before departure.
 */

import type { SiteLocale } from "@/lib/site-locale";
import { pickLocale } from "@/lib/page-copy/pick";

type DepositBundle = {
  sharedMixedObservation: string;
  privateCharterObservation: string;
  weddingCharterObservation: string;
  sharedCancellationBullet: string;
  highlightCancellation: string;
  cancellationFaq: string;
};

const DEPOSIT: Record<SiteLocale, DepositBundle> = {
  en: {
    sharedMixedObservation:
      "After completing your booking, you will receive a confirmation voucher with all the details including meeting point and time. Please ensure your contact information (phone and email) is correct as we may need to reach you regarding your booking. A deposit of €20 per person is required to secure your reservation, with the remaining balance paid onboard on the day of the trip. Deposit & cancellation: deposit refunds are only possible if you cancel more than 48 hours before your trip's departure time, so we can offer your places to other guests. Cancellations within 48 hours of departure are non-refundable (deposit retained). Contact us as early as possible to cancel.",
    privateCharterObservation:
      "Make sure you selected the amount of guests you will have on the boat as the price is calculated per person. After the reservation you will get the voucher with all the info such as location and booking details. Confirmation deposit & cancellation: a confirmation deposit is required to secure your private charter. Deposit refunds apply only if you cancel more than 72 hours before departure, allowing us time to re-offer the date. Cancellations within 72 hours are non-refundable (deposit retained). Contact us as early as possible to cancel.",
    weddingCharterObservation:
      "Make sure you selected the amount of guests for your wedding. After the reservation you will get the voucher with all the info as location and booking details. Confirmation deposit & cancellation: a confirmation deposit is required to secure your private charter. Deposit refunds apply only if you cancel more than 72 hours before departure, allowing us time to re-offer the date. Cancellations within 72 hours are non-refundable (deposit retained). Contact us as early as possible to cancel.",
    sharedCancellationBullet:
      "Deposit refundable if you cancel more than 48 hours before departure (shared trips); within 48 hours the deposit is not refunded",
    highlightCancellation:
      "48-hour deposit refund policy on shared trips (72 hours for private charters)",
    cancellationFaq:
      "When you book online you pay a deposit to secure your place. Shared and mixed trips (day and sunset): the deposit is refunded only if you cancel more than 48 hours before departure, so we can resell your tickets. Cancellations within 48 hours are non-refundable. Private charters: the confirmation deposit is refunded only if you cancel more than 72 hours before departure; within 72 hours the deposit is not refunded. If the captain cancels for unsafe weather, we reschedule or refund as described in our weather policy — that is separate from guest-initiated cancellations.",
  },
  es: {
    sharedMixedObservation:
      "Tras completar la reserva recibirás un voucher de confirmación con el punto de encuentro y la hora. Comprueba que el teléfono y el email sean correctos. Se requiere un depósito de 20 € por persona para asegurar la plaza; el resto se paga a bordo el día de la excursión. Depósito y cancelación: solo reembolsamos el depósito si cancelas con más de 48 horas de antelación respecto a la salida, para poder ofrecer esas plazas a otros huéspedes. Las cancelaciones con menos de 48 horas no son reembolsables (se retiene el depósito). Contáctanos lo antes posible para cancelar.",
    privateCharterObservation:
      "Asegúrate de indicar el número de invitados: el precio se calcula por persona. Tras la reserva recibirás el voucher con la ubicación y los detalles. Depósito de confirmación y cancelación: se requiere un depósito para asegurar el charter privado. Solo se reembolsa si cancelas con más de 72 horas de antelación, para poder volver a ofrecer la fecha. Con menos de 72 horas el depósito no se devuelve. Contáctanos lo antes posible para cancelar.",
    weddingCharterObservation:
      "Indica el número de invitados de la boda. Tras la reserva recibirás el voucher con la ubicación y los detalles. Depósito de confirmación y cancelación: se requiere un depósito para asegurar el charter. Solo se reembolsa si cancelas con más de 72 horas de antelación. Con menos de 72 horas no hay devolución. Contáctanos lo antes posible para cancelar.",
    sharedCancellationBullet:
      "Depósito reembolsable si cancelas con más de 48 horas de antelación (excursiones compartidas); con menos de 48 horas no se reembolsa",
    highlightCancellation:
      "Política de reembolso del depósito: 48 horas en excursiones compartidas (72 horas en charters privados)",
    cancellationFaq:
      "Al reservar online pagáis un depósito para confirmar la plaza. Excursiones compartidas y mixtas (día y atardecer): solo devolvemos el depósito si canceláis con más de 48 horas de antelación respecto a la salida, para poder volver a vender esos tickets. Cancelaciones con menos de 48 horas: el depósito no se reembolsa. Charters privados: solo reembolsamos el depósito de confirmación si canceláis con más de 72 horas de antelación; con menos de 72 horas no hay devolución. Si el capitán cancela por mal tiempo o condiciones inseguras, reprogramamos o reembolsamos según nuestra política de meteorología — distinto de una cancelación iniciada por el cliente.",
  },
  nl: {
    sharedMixedObservation:
      "Na je boeking ontvang je een bevestigingsvoucher met ontmoetingspunt en tijd. Controleer of telefoon en e-mail kloppen. Een aanbetaling van €20 per persoon is nodig om je plek te reserveren; de rest betaal je aan boord op de dag van de tocht. Annulering: de aanbetaling wordt alleen terugbetaald als je meer dan 48 uur vóór vertrek annuleert, zodat we de plaatsen aan andere gasten kunnen aanbieden. Annuleringen binnen 48 uur zijn niet restitueerbaar. Neem zo vroeg mogelijk contact op om te annuleren.",
    privateCharterObservation:
      "Controleer het aantal gasten: de prijs wordt per persoon berekend. Na de reservering ontvang je de voucher met locatie en details. Bevestigingsaanbetaling: alleen restitueerbaar als je meer dan 72 uur vóór vertrek annuleert, zodat we de datum opnieuw kunnen aanbieden. Binnen 72 uur wordt de aanbetaling niet terugbetaald. Neem zo vroeg mogelijk contact op.",
    weddingCharterObservation:
      "Controleer het aantal gasten voor je bruiloft. Na de reservering ontvang je de voucher met locatie en details. Bevestigingsaanbetaling alleen restitueerbaar bij annulering meer dan 72 uur vóór vertrek. Binnen 72 uur geen restitutie. Neem zo vroeg mogelijk contact op.",
    sharedCancellationBullet:
      "Aanbetaling restitueerbaar bij annulering meer dan 48 uur vóór vertrek (gedeelde tochten); binnen 48 uur geen restitutie",
    highlightCancellation:
      "Restitutiebeleid aanbetaling: 48 uur bij gedeelde tochten (72 uur bij privé charters)",
    cancellationFaq:
      "Bij online boeken betaal je een aanbetaling om je plek vast te leggen. Gedeelde dag- en zonsondergangtochten: de aanbetaling wordt alleen terugbetaald als je meer dan 48 uur vóór vertrek annuleert. Binnen 48 uur is de aanbetaling niet restitueerbaar. Privé charters: de bevestigingsaanbetaling alleen bij annulering meer dan 72 uur vóór vertrek; binnen 72 uur geen restitutie. Als de kapitein annuleert wegens onveilig weer, plannen we om of restitueren we volgens ons weerbeleid — los van een annulering door de gast.",
  },
  fr: {
    sharedMixedObservation:
      "Après la réservation vous recevez un voucher avec le point de rendez-vous et l'heure. Vérifiez téléphone et e-mail. Un acompte de 20 € par personne est requis ; le solde se règle à bord le jour de l'excursion. Remboursement de l'acompte uniquement si vous annulez plus de 48 heures avant le départ, afin de proposer les places à d'autres passagers. Moins de 48 heures : acompte non remboursable. Contactez-nous dès que possible pour annuler.",
    privateCharterObservation:
      "Indiquez le nombre d'invités : le prix est calculé par personne. Après la réservation vous recevez le voucher avec le lieu et les détails. Acompte de confirmation remboursable uniquement si vous annulez plus de 72 heures avant le départ. Moins de 72 heures : non remboursable. Contactez-nous dès que possible.",
    weddingCharterObservation:
      "Indiquez le nombre d'invités pour le mariage. Après la réservation vous recevez le voucher. Acompte remboursable uniquement plus de 72 heures avant le départ. Moins de 72 heures : pas de remboursement. Contactez-nous dès que possible.",
    sharedCancellationBullet:
      "Acompte remboursable si vous annulez plus de 48 heures avant le départ (excursions partagées) ; sous 48 heures, non remboursé",
    highlightCancellation:
      "Politique d'acompte : 48 heures pour les excursions partagées (72 heures pour les charters privés)",
    cancellationFaq:
      "En réservant en ligne vous versez un acompte pour confirmer la place. Excursions partagées (journée et coucher de soleil) : l'acompte n'est remboursé que si vous annulez plus de 48 heures avant le départ. Moins de 48 heures : non remboursable. Charters privés : acompte remboursé uniquement plus de 72 heures avant le départ. Si le capitaine annule pour météo dangereuse, nous reprogrammons ou remboursons selon notre politique météo — distinct d'une annulation initiée par le client.",
  },
};

function bundle(locale: SiteLocale): DepositBundle {
  return pickLocale(DEPOSIT, locale);
}

export function getSharedMixedDepositObservation(locale: SiteLocale): string {
  return bundle(locale).sharedMixedObservation;
}

export function getPrivateCharterDepositObservation(locale: SiteLocale): string {
  return bundle(locale).privateCharterObservation;
}

export function getWeddingCharterDepositObservation(locale: SiteLocale): string {
  return bundle(locale).weddingCharterObservation;
}

export function getBookingGuaranteeSharedCancellation(locale: SiteLocale): string {
  return bundle(locale).sharedCancellationBullet;
}

export function getBookingHighlightCancellation(locale: SiteLocale): string {
  return bundle(locale).highlightCancellation;
}

export function getCancellationPolicyFaq(locale: SiteLocale): string {
  return bundle(locale).cancellationFaq;
}

/** English defaults kept for existing imports. Prefer locale getters in UI. */
export const SHARED_MIXED_DEPOSIT_OBSERVATION = DEPOSIT.en.sharedMixedObservation;
export const PRIVATE_CHARTER_DEPOSIT_OBSERVATION = DEPOSIT.en.privateCharterObservation;
export const WEDDING_CHARTER_DEPOSIT_OBSERVATION = DEPOSIT.en.weddingCharterObservation;
export const BOOKING_GUARANTEE_SHARED_CANCELLATION = DEPOSIT.en.sharedCancellationBullet;
export const BOOKING_HIGHLIGHT_CANCELLATION = DEPOSIT.en.highlightCancellation;
export const CANCELLATION_POLICY_FAQ_EN = DEPOSIT.en.cancellationFaq;
export const CANCELLATION_POLICY_FAQ_ES = DEPOSIT.es.cancellationFaq;
