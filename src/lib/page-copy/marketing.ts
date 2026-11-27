import type { SiteLocale } from "@/lib/site-locale";
import { pickLocale } from "@/lib/page-copy/pick";

type Pair = { title: string; description: string };
type Named = { name: string; description: string };
type Qa = { question: string; answer: string };

export type AboutCopy = {
  title: string;
  subtitle: string;
  journeyTitle: string;
  journey1: string;
  journey2: string;
  experienceTitle: string;
  experience: string;
  features: string[];
  crewTitle: string;
  crew: string;
  values: Pair[];
};

export type ContactCopy = {
  title: string;
  subtitle: string;
  info: string;
  phone: string;
  email: string;
  locationLabel: string;
  location: string;
  directions: string;
  hoursLabel: string;
  hours: string;
  hoursNote: string;
  cabin: string;
  cta: string;
  ctaButton: string;
};

export type BookNowCopy = {
  title: string;
  accent: string;
  dayTitle: string;
  dayBody: string;
  dayMore: string;
  dayBook: string;
  sunsetTitle: string;
  sunsetBody: string;
  sunsetMore: string;
  sunsetBook: string;
};

export type RoutesCopy = {
  title: string;
  subtitle: string;
  question: string;
  answer: string;
  westTitle: string;
  westBody: string;
  northTitle: string;
  northBody: string;
  stopsLabel: string;
  west: Pair[];
  north: Pair[];
};

export type CorporateCopy = {
  heroBefore: string;
  heroAccent: string;
  heroText: string;
  heroCta: string;
  cohesionTitle: string;
  cohesion1: string;
  cohesion2: string;
  inspireTitle: string;
  inspireText: string;
  idealTitle: string;
  packageTitle: string;
  more: string;
  contactCustom: string;
  galleryTitle: string;
  faqTitle: string;
  readyTitle: string;
  readyText: string;
  book: string;
  or: string;
  contact: string;
  highlights: Pair[];
  ideal: Pair[];
  included: Named[];
  faqs: Qa[];
};

const ABOUT: Record<SiteLocale, AboutCopy> = {
  en: {
    title: "The Salvador Ibiza Story",
    subtitle: "Creating unforgettable maritime experiences in the heart of the Mediterranean",
    journeyTitle: "Our Journey",
    journey1: "Salvador Ibiza was born from a passion for the Mediterranean and the island of Ibiza. A wish to share its clear water became a premium boat service that mixes comfort and a day you remember.",
    journey2: "Care for the details is why guests choose us for a day at sea in Ibiza.",
    experienceTitle: "The Salvador Experience",
    experience: "Come aboard a well-kept wooden boat with space on deck, comfortable seating and modern safety equipment.",
    features: ["Spacious sun deck", "Premium sound system", "Comfortable seating", "Water sports equipment", "Modern safety equipment"],
    crewTitle: "Meet Our Crew",
    crew: "The crew knows these waters and looks after every guest, so the day stays safe, easy and memorable.",
    values: [
      { title: "Passion for the details", description: "We look after every part of the day." },
      { title: "Maritime experience", description: "Years on Ibiza's water, with safety first." },
      { title: "Moments that stay", description: "A day designed to be remembered." },
      { title: "Guests first", description: "Comfort and a warm welcome come before everything else." },
    ],
  },
  es: {
    title: "La historia de Salvador Ibiza",
    subtitle: "Experiencias en el mar en el corazón del Mediterráneo",
    journeyTitle: "Nuestra historia",
    journey1: "Salvador Ibiza nace de la pasión por el Mediterráneo y por la isla. Las ganas de compartir sus aguas claras se convirtieron en un servicio de barco que une comodidad y un día para recordar.",
    journey2: "El cuidado de los detalles es la razón por la que nos eligen para un día en el mar en Ibiza.",
    experienceTitle: "La experiencia Salvador",
    experience: "Sube a un barco de madera cuidado, con cubierta amplia, asientos cómodos y equipo de seguridad moderno.",
    features: ["Cubierta soleada y amplia", "Equipo de sonido", "Asientos cómodos", "Material de deportes de agua", "Seguridad moderna"],
    crewTitle: "La tripulación",
    crew: "La tripulación conoce estas aguas y cuida de cada invitado para que el día sea seguro, fácil y memorable.",
    values: [
      { title: "Cuidado del detalle", description: "Miramos cada parte del día." },
      { title: "Experiencia en el mar", description: "Años en las aguas de Ibiza, con la seguridad por delante." },
      { title: "Momentos que se quedan", description: "Un día pensado para recordarse." },
      { title: "El invitado primero", description: "La comodidad y el trato cercano van por delante." },
    ],
  },
  nl: {
    title: "Het verhaal van Salvador Ibiza",
    subtitle: "Onvergetelijke dagen op zee in het hart van de Middellandse Zee",
    journeyTitle: "Onze weg",
    journey1: "Salvador Ibiza komt uit liefde voor de Middellandse Zee en het eiland. De wens om het heldere water te delen werd een bootdienst die comfort en een dag om te onthouden combineert.",
    journey2: "Aandacht voor details is waarom gasten ons kiezen voor een dag op zee bij Ibiza.",
    experienceTitle: "De Salvador-ervaring",
    experience: "Stap aan boord van een verzorgde houten boot, met ruimte op het dek, comfortabele zitplaatsen en moderne veiligheidsuitrusting.",
    features: ["Ruim zonnedek", "Geluidssysteem", "Comfortabele zitplaatsen", "Watersportmateriaal", "Moderne veiligheid"],
    crewTitle: "De bemanning",
    crew: "De bemanning kent dit water en zorgt voor elke gast, zodat de dag veilig, makkelijk en memorabel blijft.",
    values: [
      { title: "Oog voor detail", description: "We letten op elk onderdeel van de dag." },
      { title: "Ervaring op zee", description: "Jaren op het water van Ibiza, veiligheid eerst." },
      { title: "Momenten die blijven", description: "Een dag om te onthouden." },
      { title: "De gast eerst", description: "Comfort en een warm welkom gaan voor." },
    ],
  },
  fr: {
    title: "L'histoire de Salvador Ibiza",
    subtitle: "Des journées en mer au cœur de la Méditerranée",
    journeyTitle: "Notre histoire",
    journey1: "Salvador Ibiza est né d'une passion pour la Méditerranée et pour l'île. L'envie de partager ses eaux claires est devenue un service de bateau qui mêle confort et une journée mémorable.",
    journey2: "Le soin du détail est la raison pour laquelle on nous choisit pour une journée en mer à Ibiza.",
    experienceTitle: "L'expérience Salvador",
    experience: "Montez à bord d'un bateau en bois soigné, avec un pont spacieux, des assises confortables et un équipement de sécurité moderne.",
    features: ["Pont soleil spacieux", "Sono", "Assises confortables", "Matériel nautique", "Sécurité moderne"],
    crewTitle: "L'équipage",
    crew: "L'équipage connaît ces eaux et veille sur chaque invité pour que la journée reste sûre, simple et mémorable.",
    values: [
      { title: "Le souci du détail", description: "Nous soignons chaque moment de la journée." },
      { title: "L'expérience maritime", description: "Des années sur l'eau d'Ibiza, la sécurité d'abord." },
      { title: "Des moments qui restent", description: "Une journée faite pour être retenue." },
      { title: "L'invité d'abord", description: "Le confort et l'accueil passent avant tout." },
    ],
  },
};

const CONTACT: Record<SiteLocale, ContactCopy> = {
  en: {
    title: "Contact Us",
    subtitle: "Get in touch to plan your boat trip in Ibiza",
    info: "Contact Information",
    phone: "Phone",
    email: "Email",
    locationLabel: "Location",
    location: "San Antonio Port, Ibiza",
    directions: "Get Directions",
    hoursLabel: "Opening Hours",
    hours: "Late morning to early evening",
    hoursNote: "Daily during the season",
    cabin: "Our waterfront cabin at San Antonio Port",
    cta: "Ready to Book Your Trip?",
    ctaButton: "View Available Trips",
  },
  es: {
    title: "Contacto",
    subtitle: "Escríbenos para organizar tu excursión en barco en Ibiza",
    info: "Datos de contacto",
    phone: "Teléfono",
    email: "Email",
    locationLabel: "Ubicación",
    location: "Puerto de San Antonio, Ibiza",
    directions: "Cómo llegar",
    hoursLabel: "Horario",
    hours: "De media mañana a primera hora de la tarde",
    hoursNote: "Todos los días en temporada",
    cabin: "Nuestra caseta en el puerto de San Antonio",
    cta: "¿Listo para reservar?",
    ctaButton: "Ver excursiones",
  },
  nl: {
    title: "Contact",
    subtitle: "Neem contact op om je boottocht op Ibiza te plannen",
    info: "Contactgegevens",
    phone: "Telefoon",
    email: "E-mail",
    locationLabel: "Locatie",
    location: "Haven van San Antonio, Ibiza",
    directions: "Routebeschrijving",
    hoursLabel: "Openingstijden",
    hours: "Late ochtend tot vroege avond",
    hoursNote: "Dagelijks in het seizoen",
    cabin: "Ons huisje aan de haven van San Antonio",
    cta: "Klaar om te boeken?",
    ctaButton: "Tochten bekijken",
  },
  fr: {
    title: "Contact",
    subtitle: "Écrivez-nous pour organiser votre sortie en bateau à Ibiza",
    info: "Coordonnées",
    phone: "Téléphone",
    email: "E-mail",
    locationLabel: "Adresse",
    location: "Port de San Antonio, Ibiza",
    directions: "Itinéraire",
    hoursLabel: "Horaires",
    hours: "Fin de matinée jusqu'en début de soirée",
    hoursNote: "Tous les jours en saison",
    cabin: "Notre cabane sur le port de San Antonio",
    cta: "Prêt à réserver ?",
    ctaButton: "Voir les excursions",
  },
};

const BOOK: Record<SiteLocale, BookNowCopy> = {
  en: {
    title: "Book Your",
    accent: "Ibiza Adventure",
    dayTitle: "Day Trip",
    dayBody: "Join the 3-hour day trip. The departure time depends on your date: you see it when you book and on your voucher. Drinks, snacks and swim stops are included.",
    dayMore: "More about the day trip",
    dayBook: "Book the day trip",
    sunsetTitle: "Sunset Trip",
    sunsetBody: "A ~3-hour evening cruise. Departure follows the sunset on your date. The exact time appears when you book and on your voucher.",
    sunsetMore: "More about the sunset trip",
    sunsetBook: "Book the sunset trip",
  },
  es: {
    title: "Reserva tu",
    accent: "aventura en Ibiza",
    dayTitle: "Excursión de día",
    dayBody: "Únete a la excursión de 3 horas. La hora de salida depende de la fecha: la ves al reservar y en el voucher. Bebidas, snacks y paradas de baño incluidos.",
    dayMore: "Más sobre la excursión de día",
    dayBook: "Reservar la excursión de día",
    sunsetTitle: "Atardecer",
    sunsetBody: "Un crucero de unas 3 horas. La salida sigue el atardecer de tu fecha. La hora exacta aparece al reservar y en el voucher.",
    sunsetMore: "Más sobre el atardecer",
    sunsetBook: "Reservar el atardecer",
  },
  nl: {
    title: "Boek je",
    accent: "avontuur op Ibiza",
    dayTitle: "Dagtocht",
    dayBody: "Doe mee met de dagtocht van 3 uur. De vertrektijd hangt af van je datum: je ziet hem bij het boeken en op je voucher. Drank, snacks en zwemstops zijn inbegrepen.",
    dayMore: "Meer over de dagtocht",
    dayBook: "Dagtocht boeken",
    sunsetTitle: "Zonsondergang",
    sunsetBody: "Een avondcruise van ongeveer 3 uur. Vertrek volgt de zonsondergang van je datum. De exacte tijd staat bij het boeken en op je voucher.",
    sunsetMore: "Meer over de zonsondergang",
    sunsetBook: "Zonsondergang boeken",
  },
  fr: {
    title: "Réservez votre",
    accent: "aventure à Ibiza",
    dayTitle: "Excursion de jour",
    dayBody: "Rejoignez la sortie de 3 heures. L'heure de départ dépend de la date : vous la voyez à la réservation et sur le voucher. Boissons, snacks et arrêts baignade inclus.",
    dayMore: "En savoir plus sur la journée",
    dayBook: "Réserver la journée",
    sunsetTitle: "Coucher de soleil",
    sunsetBody: "Une croisière d'environ 3 heures. Le départ suit le coucher de soleil de votre date. L'heure exacte apparaît à la réservation et sur le voucher.",
    sunsetMore: "En savoir plus sur le sunset",
    sunsetBook: "Réserver le sunset",
  },
};

const ROUTES: Record<SiteLocale, RoutesCopy> = {
  en: {
    title: "Our Ibiza Boat Routes",
    subtitle: "From San Antonio we explore the west and north coasts. The highlights of each route are below.",
    question: "How is the route decided each day?",
    answer: "The captain chooses the safest and most enjoyable route, west or north, according to wind and sea. Both offer scenery and swim stops.",
    westTitle: "West Coast Route",
    westBody: "San Antonio to Cala Conta. Iconic beaches and clear turquoise water.",
    northTitle: "Northern Route",
    northBody: "San Antonio towards Sa Foradada, past Cala Gració and Cala Salada.",
    stopsLabel: "Stops and highlights",
    west: [
      { title: "Port des Torrent", description: "A calm, shallow beach before the more remote stops." },
      { title: "Cala Bassa", description: "White sand, pines and the Cala Bassa Beach Club." },
      { title: "Torre d'en Rovira", description: "A 17th-century watchtower seen from the water." },
      { title: "Cala Conta (Cala Comte)", description: "Turquoise water, fine sand and famous sunsets." },
    ],
    north: [
      { title: "Cala Gració & Cala Gracioneta", description: "Small coves near San Antonio for a swim and a snorkel." },
      { title: "Cala Salada", description: "A famous cove with clear water and boathouses." },
      { title: "Cap Blanc (Aquarium)", description: "A rugged coast and a natural sea cave." },
      { title: "Sa Foradada", description: "Anchor near the rock, in clear and quiet water." },
    ],
  },
  es: {
    title: "Nuestras rutas en barco en Ibiza",
    subtitle: "Desde San Antonio recorremos la costa oeste y la norte. Abajo, lo más destacado de cada ruta.",
    question: "¿Cómo se decide la ruta cada día?",
    answer: "El capitán elige la ruta más segura y agradable, oeste o norte, según el viento y el mar. Las dos tienen paisaje y paradas de baño.",
    westTitle: "Ruta de la costa oeste",
    westBody: "De San Antonio a Cala Conta. Playas conocidas y agua turquesa.",
    northTitle: "Ruta norte",
    northBody: "De San Antonio hacia Sa Foradada, pasando por Cala Gració y Cala Salada.",
    stopsLabel: "Paradas y puntos destacados",
    west: [
      { title: "Port des Torrent", description: "Playa tranquila y poco profunda antes de las paradas más alejadas." },
      { title: "Cala Bassa", description: "Arena blanca, pinos y el Cala Bassa Beach Club." },
      { title: "Torre d'en Rovira", description: "Una torre de vigilancia del siglo XVII, vista desde el agua." },
      { title: "Cala Conta (Cala Comte)", description: "Agua turquesa, arena fina y atardeceres famosos." },
    ],
    north: [
      { title: "Cala Gració y Cala Gracioneta", description: "Calas cerca de San Antonio para un baño y snorkel." },
      { title: "Cala Salada", description: "Cala conocida, agua clara y casetas de pescadores." },
      { title: "Cap Blanc (Aquarium)", description: "Costa rocosa y una cueva marina natural." },
      { title: "Sa Foradada", description: "Fondeo junto a la roca, en agua clara y tranquila." },
    ],
  },
  nl: {
    title: "Onze bootroutes op Ibiza",
    subtitle: "Vanuit San Antonio verkennen we de west- en noordkust. Hieronder de hoogtepunten van elke route.",
    question: "Hoe wordt de route elke dag gekozen?",
    answer: "De kapitein kiest de veiligste en fijnste route, west of noord, volgens wind en zee. Beide hebben uitzicht en zwemstops.",
    westTitle: "Westkust",
    westBody: "Van San Antonio naar Cala Conta. Bekende stranden en turquoise water.",
    northTitle: "Noordelijke route",
    northBody: "Van San Antonio richting Sa Foradada, langs Cala Gració en Cala Salada.",
    stopsLabel: "Stops en hoogtepunten",
    west: [
      { title: "Port des Torrent", description: "Een kalm, ondiep strand voor de verdere stops." },
      { title: "Cala Bassa", description: "Wit zand, dennen en de Cala Bassa Beach Club." },
      { title: "Torre d'en Rovira", description: "Een wachttoren uit de 17e eeuw, gezien vanaf het water." },
      { title: "Cala Conta (Cala Comte)", description: "Turquoise water, fijn zand en beroemde zonsondergangen." },
    ],
    north: [
      { title: "Cala Gració en Cala Gracioneta", description: "Kleine baaien bij San Antonio voor een duik en snorkelen." },
      { title: "Cala Salada", description: "Een bekende baai met helder water en boothuizen." },
      { title: "Cap Blanc (Aquarium)", description: "Een ruige kust en een natuurlijke zeegrot." },
      { title: "Sa Foradada", description: "Ankeren bij de rots, in helder en rustig water." },
    ],
  },
  fr: {
    title: "Nos itinéraires en bateau à Ibiza",
    subtitle: "Depuis San Antonio nous longeons les côtes ouest et nord. Les points forts de chaque route sont ci-dessous.",
    question: "Comment l'itinéraire est-il choisi chaque jour ?",
    answer: "Le capitaine choisit la route la plus sûre et la plus agréable, ouest ou nord, selon le vent et la mer. Les deux offrent des paysages et des arrêts baignade.",
    westTitle: "Côte ouest",
    westBody: "De San Antonio à Cala Conta. Plages connues et eau turquoise.",
    northTitle: "Route nord",
    northBody: "De San Antonio vers Sa Foradada, en passant par Cala Gració et Cala Salada.",
    stopsLabel: "Étapes et points forts",
    west: [
      { title: "Port des Torrent", description: "Une plage calme et peu profonde avant les arrêts plus éloignés." },
      { title: "Cala Bassa", description: "Sable blanc, pins et le Cala Bassa Beach Club." },
      { title: "Torre d'en Rovira", description: "Une tour de guet du XVIIe siècle, vue depuis l'eau." },
      { title: "Cala Conta (Cala Comte)", description: "Eau turquoise, sable fin et couchers de soleil célèbres." },
    ],
    north: [
      { title: "Cala Gració et Cala Gracioneta", description: "Petites criques près de San Antonio pour une baignade et du snorkeling." },
      { title: "Cala Salada", description: "Une crique connue, eau claire et cabanes de pêcheurs." },
      { title: "Cap Blanc (Aquarium)", description: "Une côte rocheuse et une grotte marine naturelle." },
      { title: "Sa Foradada", description: "Mouillage près du rocher, dans une eau claire et calme." },
    ],
  },
};

const CORPORATE: Record<SiteLocale, CorporateCopy> = {
  en: {
    heroBefore: "Elevate Your",
    heroAccent: "Corporate Event",
    heroText: "Team days, client meetings and incentive trips aboard Salvador Ibiza.",
    heroCta: "Book a Private Charter",
    cohesionTitle: "Team time at sea",
    cohesion1: "Take the team out of the office. Team building, incentives or thanking clients work better on the water.",
    cohesion2: "We handle timing and the details so the day runs smoothly.",
    inspireTitle: "A setting your team will remember",
    inspireText: "Professional, relaxed, and set up so everyone can enjoy the day.",
    idealTitle: "A good fit for",
    packageTitle: "Standard corporate charter",
    more: "Need more? Add premium catering, spirits or extra hours.",
    contactCustom: "Contact us to tailor the day",
    galleryTitle: "Your venue at sea",
    faqTitle: "Questions",
    readyTitle: "Ready to impress?",
    readyText: "Book Salvador for the next company day. It is a setting people remember.",
    book: "Check availability",
    or: "Or",
    contact: "contact us",
    highlights: [
      { title: "A venue people remember", description: "Leave the office and host clients or the team on the water." },
      { title: "Team spirit", description: "Shared time and activities, without a meeting room." },
      { title: "Incentives", description: "A day out that feels like a real reward." },
      { title: "Private and professional", description: "The crew keeps the day smooth and discreet." },
    ],
    ideal: [
      { title: "Team days", description: "Time together, on and off the water." },
      { title: "Clients", description: "Thank a client or host a meeting in a better setting." },
      { title: "Incentives", description: "Reward a result." },
      { title: "Company celebrations", description: "Milestones and end-of-project days." },
      { title: "Offsites", description: "Work and a swim, in private." },
    ],
    included: [
      { name: "4-hour private charter", description: "Salvador for your group, up to 35 guests" },
      { name: "Captain and crew", description: "Navigation and service" },
      { name: "Open bar", description: "Soft drinks, beer, wine, cava, sangria and water" },
      { name: "Tapas and fruit", description: "Included with the charter" },
      { name: "Water gear", description: "Paddleboards, kayaks and snorkeling equipment" },
      { name: "Sound system", description: "Bluetooth for your playlist" },
      { name: "Route options", description: "Adapted to the weather" },
      { name: "Photographer, optional", description: "Photos can be bought afterwards" },
    ],
    faqs: [
      { question: "What is included?", answer: "Exclusive use of the boat, captain and crew, fuel for the usual routes, open bar, snacks, fruit, paddleboards, kayaks and snorkeling gear." },
      { question: "Can the day be tailored?", answer: "Yes. We can shape the time around a team activity or leave it open. Tell us what you have in mind." },
      { question: "How many people?", answer: "Up to 35 guests plus crew." },
      { question: "Do we need to book ahead?", answer: "Yes, especially from June to September." },
      { question: "What if the weather is bad?", answer: "If it is not safe to leave, we move the date or refund the booking." },
    ],
  },
  es: {
    heroBefore: "Eleva tu",
    heroAccent: "evento de empresa",
    heroText: "Jornadas de equipo, reuniones con clientes e incentivos a bordo de Salvador Ibiza.",
    heroCta: "Reservar un charter privado",
    cohesionTitle: "El equipo, en el mar",
    cohesion1: "Saca al equipo de la oficina. El team building, los incentivos o agradecer a un cliente funcionan mejor en el agua.",
    cohesion2: "Nosotros cuidamos los horarios y los detalles para que el día fluya.",
    inspireTitle: "Un escenario que el equipo recuerda",
    inspireText: "Profesional, relajado y preparado para que todo el mundo disfrute.",
    idealTitle: "Encaja con",
    packageTitle: "Charter de empresa estándar",
    more: "¿Hace falta más? Añade catering premium, destilados u horas extra.",
    contactCustom: "Escríbenos para adaptarlo",
    galleryTitle: "Tu espacio en el mar",
    faqTitle: "Preguntas",
    readyTitle: "¿Listo para impresionar?",
    readyText: "Reserva Salvador para el próximo día de empresa. Es un escenario que se recuerda.",
    book: "Ver disponibilidad",
    or: "O",
    contact: "contáctanos",
    highlights: [
      { title: "Un lugar que se recuerda", description: "Sal de la oficina y recibe a clientes o al equipo en el mar." },
      { title: "Espíritu de equipo", description: "Tiempo compartido y actividades, sin sala de reuniones." },
      { title: "Incentivos", description: "Un día fuera que se siente como un premio de verdad." },
      { title: "Privado y profesional", description: "La tripulación hace que el día sea fluido y discreto." },
    ],
    ideal: [
      { title: "Días de equipo", description: "Tiempo juntos, dentro y fuera del agua." },
      { title: "Clientes", description: "Agradece a un cliente o haz una reunión en otro escenario." },
      { title: "Incentivos", description: "Premia un resultado." },
      { title: "Celebraciones", description: "Hitos y cierres de proyecto." },
      { title: "Retiros", description: "Trabajo y un baño, en privado." },
    ],
    included: [
      { name: "Charter privado de 4 horas", description: "El Salvador para tu grupo, hasta 35 invitados" },
      { name: "Capitán y tripulación", description: "Navegación y servicio" },
      { name: "Barra libre", description: "Refrescos, cerveza, vino, cava, sangría y agua" },
      { name: "Tapas y fruta", description: "Incluidas en el charter" },
      { name: "Material de agua", description: "Paddle, kayaks y equipo de snorkel" },
      { name: "Sonido", description: "Bluetooth para vuestra música" },
      { name: "Opciones de ruta", description: "Según el tiempo" },
      { name: "Fotógrafo, opcional", description: "Las fotos se pueden comprar después" },
    ],
    faqs: [
      { question: "¿Qué incluye?", answer: "Uso exclusivo del barco, capitán y tripulación, combustible de las rutas habituales, barra libre, snacks, fruta, paddle, kayaks y equipo de snorkel." },
      { question: "¿Se puede adaptar el día?", answer: "Sí. Podemos organizarlo alrededor de una dinámica de equipo o dejarlo libre. Cuéntanos la idea." },
      { question: "¿Cuántas personas?", answer: "Hasta 35 invitados más la tripulación." },
      { question: "¿Hay que reservar con tiempo?", answer: "Sí, sobre todo de junio a septiembre." },
      { question: "¿Y si hace mal tiempo?", answer: "Si no es seguro salir, cambiamos la fecha o devolvemos la reserva." },
    ],
  },
  nl: {
    heroBefore: "Til je",
    heroAccent: "bedrijfsevent",
    heroText: "Teamdagen, klantafspraken en incentive-trips aan boord van Salvador Ibiza.",
    heroCta: "Privé charter boeken",
    cohesionTitle: "Het team, op zee",
    cohesion1: "Haal het team uit kantoor. Teambuilding, incentives of een klant bedanken werkt beter op het water.",
    cohesion2: "Wij regelen timing en details zodat de dag soepel loopt.",
    inspireTitle: "Een setting die het team onthoudt",
    inspireText: "Professioneel, ontspannen en klaar zodat iedereen van de dag geniet.",
    idealTitle: "Past bij",
    packageTitle: "Standaard zakelijk charter",
    more: "Meer nodig? Voeg premium catering, sterke drank of extra uren toe.",
    contactCustom: "Neem contact op om de dag aan te passen",
    galleryTitle: "Jullie plek op zee",
    faqTitle: "Vragen",
    readyTitle: "Klaar om indruk te maken?",
    readyText: "Boek Salvador voor de volgende bedrijfsdag. Het is een setting die mensen onthouden.",
    book: "Beschikbaarheid bekijken",
    or: "Of",
    contact: "neem contact op",
    highlights: [
      { title: "Een plek die blijft hangen", description: "Weg uit kantoor, klanten of het team ontvangen op het water." },
      { title: "Teamgevoel", description: "Samen tijd en activiteiten, zonder vergaderzaal." },
      { title: "Incentives", description: "Een dag uit die als een echte beloning voelt." },
      { title: "Privé en professioneel", description: "De bemanning houdt de dag soepel en discreet." },
    ],
    ideal: [
      { title: "Teamdagen", description: "Samen, op en naast het water." },
      { title: "Klanten", description: "Bedank een klant of houd een afspraak in een betere setting." },
      { title: "Incentives", description: "Beloon een resultaat." },
      { title: "Bedrijfsfeesten", description: "Mijlpalen en afsluitingen." },
      { title: "Offsites", description: "Werken en een duik, privé." },
    ],
    included: [
      { name: "Privé charter van 4 uur", description: "Salvador voor je groep, tot 35 gasten" },
      { name: "Kapitein en bemanning", description: "Navigatie en service" },
      { name: "Open bar", description: "Frisdrank, bier, wijn, cava, sangria en water" },
      { name: "Tapas en fruit", description: "Inbegrepen bij het charter" },
      { name: "Watermateriaal", description: "Paddleboards, kajaks en snorkeluitrusting" },
      { name: "Geluid", description: "Bluetooth voor jullie playlist" },
      { name: "Route-opties", description: "Aangepast aan het weer" },
      { name: "Fotograaf, optioneel", description: "Foto's zijn achteraf te koop" },
    ],
    faqs: [
      { question: "Wat is inbegrepen?", answer: "Exclusief gebruik van de boot, kapitein en bemanning, brandstof voor de gebruikelijke routes, open bar, snacks, fruit, paddleboards, kajaks en snorkeluitrusting." },
      { question: "Kan de dag op maat?", answer: "Ja. We kunnen de tijd rond een teamactiviteit bouwen of openlaten. Vertel wat je in gedachten hebt." },
      { question: "Hoeveel personen?", answer: "Tot 35 gasten plus bemanning." },
      { question: "Moeten we vooruit boeken?", answer: "Ja, vooral van juni tot september." },
      { question: "Wat als het weer tegenvalt?", answer: "Als het niet veilig is om te vertrekken, verzetten we de datum of betalen we terug." },
    ],
  },
  fr: {
    heroBefore: "Élevez votre",
    heroAccent: "événement d'entreprise",
    heroText: "Journées d'équipe, rendez-vous clients et incentives à bord de Salvador Ibiza.",
    heroCta: "Réserver un charter privé",
    cohesionTitle: "L'équipe, en mer",
    cohesion1: "Sortez l'équipe du bureau. Le team building, les incentives ou remercier un client fonctionnent mieux sur l'eau.",
    cohesion2: "Nous gérons les horaires et les détails pour que la journée se passe bien.",
    inspireTitle: "Un cadre que l'équipe retient",
    inspireText: "Professionnel, détendu, et pensé pour que tout le monde profite de la journée.",
    idealTitle: "Adapté à",
    packageTitle: "Charter d'entreprise standard",
    more: "Besoin de plus ? Ajoutez un catering premium, des spiritueux ou des heures en plus.",
    contactCustom: "Contactez-nous pour l'adapter",
    galleryTitle: "Votre lieu en mer",
    faqTitle: "Questions",
    readyTitle: "Prêt à impressionner ?",
    readyText: "Réservez Salvador pour la prochaine journée d'entreprise. C'est un cadre que l'on retient.",
    book: "Voir les disponibilités",
    or: "Ou",
    contact: "contactez-nous",
    highlights: [
      { title: "Un lieu mémorable", description: "Quittez le bureau et recevez clients ou équipe sur l'eau." },
      { title: "Esprit d'équipe", description: "Du temps partagé et des activités, sans salle de réunion." },
      { title: "Incentives", description: "Une journée qui a vraiment le goût d'une récompense." },
      { title: "Privé et professionnel", description: "L'équipage garde la journée fluide et discrète." },
    ],
    ideal: [
      { title: "Journées d'équipe", description: "Du temps ensemble, sur l'eau et à bord." },
      { title: "Clients", description: "Remercier un client ou tenir une réunion dans un autre cadre." },
      { title: "Incentives", description: "Récompenser un résultat." },
      { title: "Célébrations", description: "Étapes et fins de projet." },
      { title: "Séminaires", description: "Du travail et une baignade, en privé." },
    ],
    included: [
      { name: "Charter privé de 4 heures", description: "Le Salvador pour votre groupe, jusqu'à 35 invités" },
      { name: "Capitaine et équipage", description: "Navigation et service" },
      { name: "Open bar", description: "Softs, bière, vin, cava, sangria et eau" },
      { name: "Tapas et fruits", description: "Inclus dans le charter" },
      { name: "Matériel nautique", description: "Paddle, kayaks et équipement de snorkeling" },
      { name: "Sono", description: "Bluetooth pour votre playlist" },
      { name: "Options d'itinéraire", description: "Selon la météo" },
      { name: "Photographe, en option", description: "Les photos peuvent s'acheter ensuite" },
    ],
    faqs: [
      { question: "Qu'est-ce qui est inclus ?", answer: "Usage exclusif du bateau, capitaine et équipage, carburant des itinéraires habituels, open bar, snacks, fruits, paddle, kayaks et matériel de snorkeling." },
      { question: "La journée peut-elle être adaptée ?", answer: "Oui. Nous pouvons l'organiser autour d'une activité d'équipe ou la laisser libre. Dites-nous l'idée." },
      { question: "Combien de personnes ?", answer: "Jusqu'à 35 invités plus l'équipage." },
      { question: "Faut-il réserver à l'avance ?", answer: "Oui, surtout de juin à septembre." },
      { question: "Et si le temps est mauvais ?", answer: "S'il n'est pas sûr de partir, nous déplaçons la date ou remboursons." },
    ],
  },
};

export const getAboutCopy = (locale: SiteLocale) => pickLocale(ABOUT, locale);
export const getContactCopy = (locale: SiteLocale) => pickLocale(CONTACT, locale);
export const getBookNowCopy = (locale: SiteLocale) => pickLocale(BOOK, locale);
export const getRoutesCopy = (locale: SiteLocale) => pickLocale(ROUTES, locale);
export const getCorporateCopy = (locale: SiteLocale) => pickLocale(CORPORATE, locale);
