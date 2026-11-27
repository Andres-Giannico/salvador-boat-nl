import { pageMetadata } from "@/lib/page-meta";
import type { PageSeoFields } from "@/lib/seo-i18n";
import { getSiteLocale, type SiteLocale } from "@/lib/site-locale";
import { pickLocale } from "@/lib/page-copy/pick";

type SeoMap = Record<SiteLocale, PageSeoFields>;

function pack(
  en: PageSeoFields,
  es: PageSeoFields,
  nl: PageSeoFields,
  fr: PageSeoFields
): SeoMap {
  return { en, es, nl, fr };
}

const PAGES: Record<string, SeoMap> = {
  about: pack(
    { title: "About Us - Premium Boat Experiences", description: "The story behind Salvador Ibiza, premium boat charters and shared trips from San Antonio." },
    { title: "Sobre nosotros | Salvador Ibiza", description: "La historia de Salvador Ibiza: excursiones y charters premium desde San Antonio." },
    { title: "Over ons | Salvador Ibiza", description: "Het verhaal van Salvador Ibiza: boottochten en privé charters vanuit San Antonio." },
    { title: "À propos | Salvador Ibiza", description: "L'histoire de Salvador Ibiza : excursions et charters premium au départ de San Antonio." }
  ),
  contact: pack(
    { title: "Contact Salvador Ibiza", description: "Contact Salvador Ibiza in San Antonio. Phone, WhatsApp, email and meeting point for your boat trip." },
    { title: "Contacto | Salvador Ibiza", description: "Contacta con Salvador Ibiza en San Antonio. Teléfono, WhatsApp, email y punto de encuentro." },
    { title: "Contact | Salvador Ibiza", description: "Neem contact op met Salvador Ibiza in San Antonio. Telefoon, WhatsApp, e-mail en vertrekpunt." },
    { title: "Contact | Salvador Ibiza", description: "Contactez Salvador Ibiza à San Antonio. Téléphone, WhatsApp, e-mail et point de rendez-vous." }
  ),
  "book-now": pack(
    { title: "Book Now | Salvador Ibiza", description: "Book a day trip, sunset cruise or private charter in Ibiza with live availability." },
    { title: "Reservar | Salvador Ibiza", description: "Reserva una excursión de día, atardecer o charter privado en Ibiza con disponibilidad en vivo." },
    { title: "Nu boeken | Salvador Ibiza", description: "Boek een dagtocht, zonsondergang of privé charter op Ibiza met live beschikbaarheid." },
    { title: "Réserver | Salvador Ibiza", description: "Réservez une excursion journée, coucher de soleil ou charter privé à Ibiza." }
  ),
  "corporate-events": pack(
    { title: "Corporate Boat Events Ibiza | Salvador", description: "Private boat events for teams and clients in Ibiza. Up to 35 guests from San Antonio." },
    { title: "Eventos corporativos en barco | Salvador Ibiza", description: "Eventos de empresa en barco privado en Ibiza. Hasta 35 invitados desde San Antonio." },
    { title: "Zakelijke boot events Ibiza | Salvador", description: "Privé bootevents voor teams en klanten op Ibiza. Tot 35 gasten vanuit San Antonio." },
    { title: "Événements corporate en bateau | Salvador", description: "Événements d'entreprise en bateau privé à Ibiza. Jusqu'à 35 invités depuis San Antonio." }
  ),
  weddings: pack(
    { title: "Wedding Boat Charter Ibiza | Salvador", description: "Celebrate your wedding or proposal on a private boat in Ibiza with Salvador." },
    { title: "Bodas en barco en Ibiza | Salvador", description: "Celebra tu boda o pedida en un barco privado en Ibiza con Salvador." },
    { title: "Bruiloft op een boot Ibiza | Salvador", description: "Vier je bruiloft of aanzoek op een privé boot op Ibiza met Salvador." },
    { title: "Mariage en bateau à Ibiza | Salvador", description: "Célébrez votre mariage ou demande en bateau privé à Ibiza avec Salvador." }
  ),
  routes: pack(
    { title: "Boat Routes in Ibiza | Salvador", description: "West and north coast routes from San Antonio: Cala Comte, Es Vedrà and hidden coves." },
    { title: "Rutas en barco en Ibiza | Salvador", description: "Rutas por la costa oeste y norte desde San Antonio: Cala Comte, Es Vedrà y calas." },
    { title: "Bootroutes op Ibiza | Salvador", description: "Routes langs de west- en noordkust vanuit San Antonio: Cala Comte, Es Vedrà en baaien." },
    { title: "Itinéraires bateau à Ibiza | Salvador", description: "Itinéraires côte ouest et nord depuis San Antonio : Cala Comte, Es Vedrà et criques." }
  ),
  groups: pack(
    { title: "Group Boat Trips Ibiza | Salvador", description: "Group boat trips in Ibiza for friends and celebrations. Up to 35 guests, all inclusive." },
    { title: "Excursiones en grupo en Ibiza | Salvador", description: "Excursiones en barco para grupos y celebraciones en Ibiza. Hasta 35 personas, todo incluido." },
    { title: "Groepsboottochten Ibiza | Salvador", description: "Boottochten voor groepen en vieringen op Ibiza. Tot 35 gasten, all-inclusive." },
    { title: "Excursions en groupe à Ibiza | Salvador", description: "Excursions en bateau pour groupes et célébrations à Ibiza. Jusqu'à 35 personnes." }
  ),
  paddle: pack(
    { title: "Paddleboard Boat Trip Ibiza | Salvador", description: "Boat trip with paddleboards included on Ibiza's west coast. All-inclusive from San Antonio." },
    { title: "Excursión con paddle surf en Ibiza | Salvador", description: "Excursión en barco con paddle surf incluido en la costa oeste de Ibiza." },
    { title: "Paddleboard boottocht Ibiza | Salvador", description: "Boottocht met paddleboards inbegrepen aan de westkust van Ibiza." },
    { title: "Excursion paddle à Ibiza | Salvador", description: "Excursion en bateau avec paddle inclus sur la côte ouest d'Ibiza." }
  ),
  snorkeling: pack(
    { title: "Snorkeling Boat Trip Ibiza | Salvador", description: "Snorkeling boat trip in Ibiza with gear, open bar and tapas included." },
    { title: "Excursión de snorkel en Ibiza | Salvador", description: "Excursión de snorkel en Ibiza con equipo, barra libre y tapas incluidas." },
    { title: "Snorkel boottocht Ibiza | Salvador", description: "Snorkeltocht op Ibiza met uitrusting, open bar en tapas inbegrepen." },
    { title: "Excursion snorkeling à Ibiza | Salvador", description: "Excursion snorkeling à Ibiza avec matériel, open bar et tapas inclus." }
  ),
  gallery: pack(
    { title: "Salvador Ibiza Photo Gallery", description: "Photos from day trips, sunset cruises and private charters aboard Salvador in Ibiza." },
    { title: "Galería de fotos | Salvador Ibiza", description: "Fotos de las excursiones de día, atardecer y charters privados a bordo de Salvador en Ibiza." },
    { title: "Fotogalerij | Salvador Ibiza", description: "Foto's van dagtochten, zonsondergang en privé charters aan boord van Salvador op Ibiza." },
    { title: "Galerie photo | Salvador Ibiza", description: "Photos des excursions de jour, couchers de soleil et charters privés à bord de Salvador à Ibiza." }
  ),
  family: pack(
    { title: "Family Boat Trips Ibiza | Salvador", description: "Family-friendly boat trips in Ibiza with life jackets, kids prices and calm west-coast stops." },
    { title: "Excursiones en familia en Ibiza | Salvador", description: "Excursiones en barco para familias en Ibiza, con chalecos, precio infantil y paradas tranquilas." },
    { title: "Gezinsboottochten Ibiza | Salvador", description: "Gezinsvriendelijke boottochten op Ibiza met zwemvesten, kindprijzen en rustige stops." },
    { title: "Excursions en famille à Ibiza | Salvador", description: "Excursions en bateau en famille à Ibiza, gilets, tarifs enfants et arrêts calmes." }
  ),
  "san-antonio": pack(
    { title: "San Antonio Boat Trips | Salvador Ibiza", description: "Boat trips departing from San Antonio port. Day, sunset and private charters with Salvador." },
    { title: "Excursiones en barco desde San Antonio | Salvador", description: "Excursiones que salen del puerto de San Antonio: día, atardecer y charter privado." },
    { title: "Boottochten vanuit San Antonio | Salvador", description: "Boottochten vanuit de haven van San Antonio: dag, zonsondergang en privé charter." },
    { title: "Excursions bateau depuis San Antonio | Salvador", description: "Excursions au départ du port de San Antonio : journée, sunset et charter privé." }
  ),
  privacy: pack(
    { title: "Privacy Policy | Salvador Ibiza", description: "How Salvador Ibiza collects, uses and protects personal data on this website." },
    { title: "Política de privacidad | Salvador Ibiza", description: "Cómo Salvador Ibiza recoge, usa y protege los datos personales en este sitio." },
    { title: "Privacybeleid | Salvador Ibiza", description: "Hoe Salvador Ibiza persoonsgegevens op deze website verzamelt, gebruikt en beschermt." },
    { title: "Politique de confidentialité | Salvador Ibiza", description: "Comment Salvador Ibiza collecte, utilise et protège les données personnelles." }
  ),
  terms: pack(
    { title: "Terms of Service | Salvador Ibiza", description: "Terms for booking and using Salvador Ibiza boat trips and this website." },
    { title: "Términos del servicio | Salvador Ibiza", description: "Condiciones de reserva y uso de las excursiones y del sitio de Salvador Ibiza." },
    { title: "Voorwaarden | Salvador Ibiza", description: "Voorwaarden voor boekingen en gebruik van de boottochten en deze website." },
    { title: "Conditions d'utilisation | Salvador Ibiza", description: "Conditions de réservation et d'utilisation des excursions et de ce site." }
  ),
  blog: pack(
    { title: "Salvador Ibiza Blog | Boat Tips & Stories", description: "Stories about boat trips, hidden coves, sunsets and life in Ibiza from the Salvador crew." },
    { title: "Blog Salvador Ibiza | Consejos y relatos", description: "Historias de excursiones, calas, atardeceres y la vida en Ibiza con la tripulación de Salvador." },
    { title: "Blog Salvador Ibiza | Tips en verhalen", description: "Verhalen over boottochten, baaien, zonsondergangen en het leven op Ibiza." },
    { title: "Blog Salvador Ibiza | Conseils et récits", description: "Récits d'excursions, criques, couchers de soleil et vie à Ibiza avec l'équipage Salvador." }
  ),
  partners: pack(
    { title: "Partners | Salvador Ibiza", description: "Partner with Salvador Ibiza: hotels, villas and local businesses sending guests on boat trips." },
    { title: "Partners | Salvador Ibiza", description: "Colabora con Salvador Ibiza: hoteles, villas y negocios locales que envían huéspedes a excursiones." },
    { title: "Partners | Salvador Ibiza", description: "Werk samen met Salvador Ibiza: hotels, villa's en lokale bedrijven." },
    { title: "Partenaires | Salvador Ibiza", description: "Devenez partenaire de Salvador Ibiza : hôtels, villas et commerces locaux." }
  ),
  "partners-earnings": pack(
    { title: "Partner Earnings | Salvador Ibiza", description: "How partners earn with Salvador Ibiza boat trip referrals." },
    { title: "Ganancias de partners | Salvador Ibiza", description: "Cómo ganan los partners con las reservas de excursiones de Salvador Ibiza." },
    { title: "Partnerinkomsten | Salvador Ibiza", description: "Hoe partners verdienen met verwijzingen naar boottochten van Salvador Ibiza." },
    { title: "Gains partenaires | Salvador Ibiza", description: "Comment les partenaires gagnent avec les réservations Salvador Ibiza." }
  ),
  "partners-turbookings": pack(
    { title: "Turbookings Partners | Salvador Ibiza", description: "Booking partner information for Turbookings and Salvador Ibiza." },
    { title: "Partners Turbookings | Salvador Ibiza", description: "Información para partners de reserva con Turbookings y Salvador Ibiza." },
    { title: "Turbookings partners | Salvador Ibiza", description: "Informatie voor boekingspartners van Turbookings en Salvador Ibiza." },
    { title: "Partenaires Turbookings | Salvador Ibiza", description: "Informations partenaires de réservation Turbookings et Salvador Ibiza." }
  ),
  "book-trips": pack(
    { title: "Book a Trip | Salvador Ibiza", description: "Reserve a shared day or sunset boat trip in Ibiza." },
    { title: "Reservar excursión | Salvador Ibiza", description: "Reserva una excursión compartida de día o atardecer en Ibiza." },
    { title: "Tocht boeken | Salvador Ibiza", description: "Reserveer een gedeelde dag- of zonsondergangtocht op Ibiza." },
    { title: "Réserver une excursion | Salvador Ibiza", description: "Réservez une excursion partagée de journée ou coucher de soleil à Ibiza." }
  ),
  "book-flyer": pack(
    { title: "Flyer Booking | Salvador Ibiza", description: "Book your Salvador Ibiza boat trip from our flyer." },
    { title: "Reserva desde flyer | Salvador Ibiza", description: "Reserva tu excursión Salvador Ibiza desde el flyer." },
    { title: "Boeken via flyer | Salvador Ibiza", description: "Boek je Salvador Ibiza boottocht via de flyer." },
    { title: "Réservation flyer | Salvador Ibiza", description: "Réservez votre excursion Salvador Ibiza depuis le flyer." }
  ),
  "blog-love": pack(
    { title: "Romantic Boat Charters in Ibiza", description: "A romantic sunset boat trip in Ibiza for couples, proposals and anniversaries with Salvador." },
    { title: "Charter romántico en Ibiza", description: "Un atardecer romántico en barco en Ibiza para parejas, pedidas y aniversarios con Salvador." },
    { title: "Romantische boottocht op Ibiza", description: "Een romantische zonsondergang op een boot op Ibiza voor stellen, aanzoeken en jubilea." },
    { title: "Charter romantique à Ibiza", description: "Un coucher de soleil romantique en bateau à Ibiza pour couples, demandes et anniversaires." }
  ),
  "blog-coves": pack(
    { title: "Hidden Coves of Ibiza by Boat", description: "How to reach Ibiza's hidden coves by boat from San Antonio with Salvador." },
    { title: "Calas escondidas de Ibiza en barco", description: "Cómo llegar a las calas escondidas de Ibiza en barco desde San Antonio con Salvador." },
    { title: "Verborgen baaien van Ibiza per boot", description: "Verborgen baaien van Ibiza bereiken per boot vanuit San Antonio met Salvador." },
    { title: "Criques secrètes d'Ibiza en bateau", description: "Comment rejoindre les criques secrètes d'Ibiza en bateau depuis San Antonio." }
  ),
  "blog-sunset": pack(
    { title: "Sunset Sailing in Ibiza", description: "Why a sunset boat trip is essential in Ibiza, from Café Mambo to the open sea." },
    { title: "Navegar al atardecer en Ibiza", description: "Por qué una excursión al atardecer es imprescindible en Ibiza, de Café Mambo al mar abierto." },
    { title: "Zeilen bij zonsondergang op Ibiza", description: "Waarom een zonsondergangtocht onmisbaar is op Ibiza, van Café Mambo naar open zee." },
    { title: "Navigation au coucher du soleil à Ibiza", description: "Pourquoi une sortie au coucher du soleil est incontournable à Ibiza." }
  ),
  "blog-midday": pack(
    { title: "Ibiza Midday Boat Trip", description: "Why a daytime boat trip in Ibiza is an unforgettable all-inclusive experience." },
    { title: "Excursión de mediodía en Ibiza", description: "Por qué una excursión de día en Ibiza es una experiencia todo incluido inolvidable." },
    { title: "Middag boottocht op Ibiza", description: "Waarom een dagtocht op Ibiza een onvergetelijke all-inclusive ervaring is." },
    { title: "Excursion de midi à Ibiza", description: "Pourquoi une excursion de journée à Ibiza est une expérience tout inclus inoubliable." }
  ),
};

export function staticPageMetadata(
  key: keyof typeof PAGES | string,
  path: string,
  extra?: { keywords?: string; robots?: { index: boolean; follow: boolean } }
) {
  const locale = getSiteLocale();
  const fields = pickLocale(PAGES[key] ?? PAGES.about, locale);
  return pageMetadata({
    ...fields,
    path,
    locale,
    ...(extra?.keywords ? { keywords: extra.keywords } : {}),
    ...(extra?.robots ? { robots: extra.robots } : {}),
  });
}

export function getStaticPageSeo(key: string, locale: SiteLocale): PageSeoFields {
  return pickLocale(PAGES[key] ?? PAGES.about, locale);
}
