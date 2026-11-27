import type { SiteLocale } from "@/lib/site-locale";
import { pickLocale } from "@/lib/page-copy/pick";

export type Named = { name: string; description: string };
export type Qa = { question: string; answer: string };
export type Titled = { title: string; description: string };
export type WhyItem = { title: string; text: string };

export type PrivatePageCopy = {
  badge: string;
  guestsBadge: string;
  routesBadge: string;
  groupsBadge: string;
  bookNow: string;
  noteLabel: string;
  noteBody: string;
  noteAfter: string;
  noteLink: string;
  upgrade: string;
  includesTitle: string;
  galleryTitle: string;
  faqTitle: string;
  detailsTitle: string;
  durationLabel: string;
  durationValue: string;
  capacityLabel: string;
  capacityValue: string;
  pricingLabel: string;
  lowSeason: string;
  lowPrice: string;
  highSeason: string;
  highPrice: string;
  extraHour: string;
  extraPrice: string;
  vatNote: string;
  contactLink: string;
  whyTitle: string;
  idealTitle: string;
  closeLabel: string;
  included: Named[];
  faqs: Qa[];
  why: WhyItem[];
  ideal: Titled[];
};

const PAGE: Record<SiteLocale, PrivatePageCopy> = {
  en: {
    badge: "Premium Experience",
    guestsBadge: "Up to 35 Guests",
    routesBadge: "Curated Routes",
    groupsBadge: "Ideal for Groups",
    bookNow: "Book Your Charter Now",
    noteLabel: "Note:",
    noteBody: "This section is for booking a private charter (entire group).",
    noteAfter: "If you are looking for individual tickets for our shared trips, please visit our",
    noteLink: "boat trips page",
    upgrade:
      "Upgrade Options: Enhance your experience with our premium tapas menu (€35pp + VAT) or add bottles of spirits (€55/bottle + VAT, includes mixers). Ask for details!",
    includesTitle: "What Your Private Charter Includes",
    galleryTitle: "Charter Moments Gallery",
    faqTitle: "Charter FAQs",
    detailsTitle: "Charter Details & Booking",
    durationLabel: "Duration:",
    durationValue: "4 Hours (+ up to 2 Extra)",
    capacityLabel: "Capacity:",
    capacityValue: "Up to 35 Guests",
    pricingLabel: "Pricing (4 Hours):",
    lowSeason: "Low Season:",
    lowPrice: "€1350 + €30/PP Bar",
    highSeason: "High Season:",
    highPrice: "€1650 + €30/PP Bar",
    extraHour: "Extra Hour:",
    extraPrice: "€500",
    vatNote: "Excludes 21% VAT. Full day and custom quotes available.",
    contactLink: "Contact for questions",
    whyTitle: "Why Choose Salvador?",
    idealTitle: "Ideal For...",
    closeLabel: "Close booking",
    included: [
      { name: "Exclusive Boat Use (4 Hrs)", description: "Salvador Ibiza just for your group" },
      { name: "Captain & Crew", description: "Professional and friendly service" },
      { name: "Standard Open Bar", description: "Beer, wine, cava, sangria, soft drinks, water" },
      { name: "Light Tapas & Fruit", description: "Spanish snacks and fresh fruit included" },
      { name: "Water Sports Gear", description: "Paddleboards, kayaks, snorkeling equipment" },
      { name: "Premium Sound System", description: "Bluetooth connection available" },
      { name: "Fuel Included", description: "Standard routes covered" },
      { name: "Safety & Insurance", description: "Full equipment and insurance for all" },
      { name: "Optional Onboard Photographer", description: "Photos available for optional purchase afterwards." },
    ],
    faqs: [
      { question: "What is the maximum capacity?", answer: "The Salvador is licensed for up to 35 guests plus crew, with ample space for your group." },
      { question: "How do the routes work?", answer: "Your route is customizable. We usually cruise the west coast (Cala Bassa, Cala Conta) or the north (Cala Salada, Punta Galera). The captain chooses the safest and most enjoyable option for the weather." },
      { question: "What exactly is included?", answer: "Exclusive boat use, captain and crew, standard fuel, unlimited drinks (beer, wine, cava, sangria, soft drinks, water), snacks, fruit, paddleboards, kayaks and snorkeling gear." },
      { question: "What is the duration and price structure?", answer: "The standard charter is 4 hours. Base price starts at €1,350 (May/Oct) or €1,650 (Jun–Sep), plus €30 per person. You can add up to 2 extra hours at €500 per hour while booking, subject to availability. 21% VAT is not included." },
      { question: "What are the time slots?", answer: "The 4-hour charter is available for midday or sunset slots. Extra hours can be added during booking. Morning departures need a custom arrangement: contact us." },
      { question: "Can we bring extra food or drinks?", answer: "You may bring your own food. Outside drinks are not allowed because we provide the open bar. You can upgrade to the premium tapas menu for €35 per person plus VAT." },
    ],
    why: [
      { title: "Historic Charm", text: "Sail aboard a beautifully restored piece of Balearic history." },
      { title: "Personalized Service", text: "Our crew is dedicated to making your day perfect." },
      { title: "Total Flexibility", text: "Your route, your schedule, your music." },
      { title: "Effortless Enjoyment", text: "Drinks and gear are included. You just relax." },
    ],
    ideal: [
      { title: "Groups & Families", description: "Spacious deck for everyone." },
      { title: "Celebrations", description: "Birthdays, anniversaries, special days." },
      { title: "Special Occasions", description: "Proposals and unique events." },
      { title: "Photo Shoots", description: "Stunning backdrops guaranteed." },
      { title: "Pre/Post Wedding Parties", description: "Relax before or after the big day." },
      { title: "Corporate Events", description: "Team building and client entertainment." },
    ],
  },
  es: {
    badge: "Experiencia premium",
    guestsBadge: "Hasta 35 invitados",
    routesBadge: "Rutas a medida",
    groupsBadge: "Ideal para grupos",
    bookNow: "Reservar el charter",
    noteLabel: "Nota:",
    noteBody: "Esta sección es para reservar un charter privado (el grupo entero).",
    noteAfter: "Si buscas plazas individuales en las excursiones compartidas, visita nuestra",
    noteLink: "página de excursiones",
    upgrade:
      "Extras: menú premium de tapas (35 € por persona + IVA) o botellas de destilados (55 € por botella + IVA, con refrescos). Pregúntanos.",
    includesTitle: "Qué incluye tu charter privado",
    galleryTitle: "Galería del charter",
    faqTitle: "Preguntas del charter",
    detailsTitle: "Detalles y reserva",
    durationLabel: "Duración:",
    durationValue: "4 horas (+ hasta 2 extra)",
    capacityLabel: "Capacidad:",
    capacityValue: "Hasta 35 invitados",
    pricingLabel: "Precio (4 horas):",
    lowSeason: "Temporada baja:",
    lowPrice: "1.350 € + 30 €/persona de barra",
    highSeason: "Temporada alta:",
    highPrice: "1.650 € + 30 €/persona de barra",
    extraHour: "Hora extra:",
    extraPrice: "500 €",
    vatNote: "IVA del 21 % no incluido. Hay día completo y presupuestos a medida.",
    contactLink: "Contactar",
    whyTitle: "Por qué elegir Salvador",
    idealTitle: "Ideal para...",
    closeLabel: "Cerrar la reserva",
    included: [
      { name: "Barco en exclusiva (4 h)", description: "El Salvador solo para tu grupo" },
      { name: "Capitán y tripulación", description: "Servicio profesional y cercano" },
      { name: "Barra libre estándar", description: "Cerveza, vino, cava, sangría, refrescos y agua" },
      { name: "Tapas ligeras y fruta", description: "Aperitivos y fruta fresca incluidos" },
      { name: "Material de deportes de agua", description: "Paddle, kayaks y equipo de snorkel" },
      { name: "Equipo de sonido", description: "Conexión Bluetooth" },
      { name: "Combustible incluido", description: "Rutas habituales cubiertas" },
      { name: "Seguridad y seguro", description: "Equipo y seguro para todos" },
      { name: "Fotógrafo a bordo (opcional)", description: "Las fotos se pueden comprar después." },
    ],
    faqs: [
      { question: "¿Cuál es la capacidad máxima?", answer: "El Salvador está autorizado para hasta 35 invitados más la tripulación, con espacio de sobra para el grupo." },
      { question: "¿Cómo funcionan las rutas?", answer: "La ruta se adapta. Solemos navegar la costa oeste (Cala Bassa, Cala Conta) o el norte (Cala Salada, Punta Galera). El capitán elige la opción más segura y agradable según el tiempo." },
      { question: "¿Qué está incluido?", answer: "Uso exclusivo del barco, capitán y tripulación, combustible habitual, bebidas ilimitadas (cerveza, vino, cava, sangría, refrescos y agua), snacks, fruta, paddle, kayaks y equipo de snorkel." },
      { question: "¿Duración y precios?", answer: "El charter estándar dura 4 horas. El precio base empieza en 1.350 € (mayo y octubre) o 1.650 € (junio a septiembre), más 30 € por persona. Puedes añadir hasta 2 horas extra a 500 € la hora al reservar, según disponibilidad. El IVA del 21 % no está incluido." },
      { question: "¿Qué horarios hay?", answer: "El charter de 4 horas se ofrece a mediodía o al atardecer. Las horas extra se añaden al reservar. Las salidas de mañana se organizan a medida: escríbenos." },
      { question: "¿Podemos llevar comida o bebida?", answer: "Podéis traer comida. Las bebidas de fuera no están permitidas porque hay barra libre. El menú premium de tapas cuesta 35 € por persona más IVA." },
    ],
    why: [
      { title: "Encanto histórico", text: "Navega en una pieza restaurada de la historia balear." },
      { title: "Servicio personalizado", text: "La tripulación cuida de que el día salga perfecto." },
      { title: "Flexibilidad total", text: "Tu ruta, tu horario y tu música." },
      { title: "Disfrutar sin complicaciones", text: "Bebidas y material incluidos. Tú solo relájate." },
    ],
    ideal: [
      { title: "Grupos y familias", description: "Cubierta amplia para todos." },
      { title: "Celebraciones", description: "Cumpleaños, aniversarios y días especiales." },
      { title: "Ocasiones especiales", description: "Pedidas y eventos únicos." },
      { title: "Sesiones de fotos", description: "Fondos espectaculares." },
      { title: "Antes o después de la boda", description: "Relájate alrededor del gran día." },
      { title: "Eventos de empresa", description: "Equipo y clientes." },
    ],
  },
  nl: {
    badge: "Premium ervaring",
    guestsBadge: "Tot 35 gasten",
    routesBadge: "Routes op maat",
    groupsBadge: "Ideaal voor groepen",
    bookNow: "Charter reserveren",
    noteLabel: "Let op:",
    noteBody: "Dit gedeelte is voor een privé charter (de hele groep).",
    noteAfter: "Zoek je losse plaatsen op onze gedeelde tochten, ga dan naar onze",
    noteLink: "boottochtenpagina",
    upgrade:
      "Extra's: premium tapasmenu (€35 p.p. + btw) of flessen sterke drank (€55 per fles + btw, mixers inbegrepen). Vraag gerust.",
    includesTitle: "Wat je privé charter inhoudt",
    galleryTitle: "Galerij van het charter",
    faqTitle: "Veelgestelde vragen",
    detailsTitle: "Details en boeken",
    durationLabel: "Duur:",
    durationValue: "4 uur (+ maximaal 2 extra)",
    capacityLabel: "Capaciteit:",
    capacityValue: "Tot 35 gasten",
    pricingLabel: "Prijs (4 uur):",
    lowSeason: "Laagseizoen:",
    lowPrice: "€1350 + €30 p.p. bar",
    highSeason: "Hoogseizoen:",
    highPrice: "€1650 + €30 p.p. bar",
    extraHour: "Extra uur:",
    extraPrice: "€500",
    vatNote: "Exclusief 21% btw. Hele dag en offertes op maat mogelijk.",
    contactLink: "Vragen? Neem contact op",
    whyTitle: "Waarom Salvador?",
    idealTitle: "Ideaal voor...",
    closeLabel: "Boeken sluiten",
    included: [
      { name: "Boot exclusief (4 uur)", description: "Salvador alleen voor jouw groep" },
      { name: "Kapitein en bemanning", description: "Professionele en vriendelijke service" },
      { name: "Standaard open bar", description: "Bier, wijn, cava, sangria, frisdrank en water" },
      { name: "Lichte tapas en fruit", description: "Snacks en vers fruit inbegrepen" },
      { name: "Watersportmateriaal", description: "Paddleboards, kajaks en snorkeluitrusting" },
      { name: "Premium geluid", description: "Bluetoothverbinding" },
      { name: "Brandstof inbegrepen", description: "Standaardroutes gedekt" },
      { name: "Veiligheid en verzekering", description: "Materiaal en verzekering voor iedereen" },
      { name: "Fotograaf aan boord (optioneel)", description: "Foto's achteraf optioneel te koop." },
    ],
    faqs: [
      { question: "Wat is de maximale capaciteit?", answer: "De Salvador is vergund voor maximaal 35 gasten plus bemanning, met ruim plaats voor je groep." },
      { question: "Hoe werken de routes?", answer: "De route is aanpasbaar. Meestal varen we de westkust (Cala Bassa, Cala Conta) of het noorden (Cala Salada, Punta Galera). De kapitein kiest de veiligste en fijnste optie voor het weer." },
      { question: "Wat is precies inbegrepen?", answer: "Exclusief gebruik van de boot, kapitein en bemanning, standaard brandstof, onbeperkt drinken (bier, wijn, cava, sangria, frisdrank, water), snacks, fruit, paddleboards, kajaks en snorkeluitrusting." },
      { question: "Duur en prijs?", answer: "Het standaard charter duurt 4 uur. De basisprijs start bij €1.350 (mei/okt) of €1.650 (jun–sep), plus €30 per persoon. Je kunt tot 2 extra uren toevoegen voor €500 per uur, afhankelijk van beschikbaarheid. 21% btw is niet inbegrepen." },
      { question: "Welke tijdsloten zijn er?", answer: "Het charter van 4 uur is beschikbaar voor middag of zonsondergang. Extra uren voeg je toe bij het boeken. Ochtendvertrek regel je op maat: neem contact op." },
      { question: "Mogen we extra eten of drinken meenemen?", answer: "Eigen eten mag aan boord. Drank van buiten is niet toegestaan, want er is een open bar. Het premium tapasmenu kost €35 per persoon plus btw." },
    ],
    why: [
      { title: "Historische charme", text: "Vaar op een zorgvuldig gerestaureerd stuk Balearische geschiedenis." },
      { title: "Persoonlijke service", text: "De bemanning zorgt dat je dag klopt." },
      { title: "Volledige flexibiliteit", text: "Jouw route, jouw tijd en jouw muziek." },
      { title: "Ontspannen genieten", text: "Drank en materiaal zijn inbegrepen. Jij ontspant." },
    ],
    ideal: [
      { title: "Groepen en families", description: "Ruim dek voor iedereen." },
      { title: "Vieringen", description: "Verjaardagen, jubilea en bijzondere dagen." },
      { title: "Speciale momenten", description: "Aanzoeken en unieke events." },
      { title: "Fotoshoots", description: "Prachtige achtergronden." },
      { title: "Voor of na de bruiloft", description: "Ontspan rond de grote dag." },
      { title: "Zakelijke events", description: "Teambuilding en klanten." },
    ],
  },
  fr: {
    badge: "Expérience premium",
    guestsBadge: "Jusqu'à 35 invités",
    routesBadge: "Itinéraires sur mesure",
    groupsBadge: "Idéal pour les groupes",
    bookNow: "Réserver le charter",
    noteLabel: "Note :",
    noteBody: "Cette section sert à réserver un charter privé (le groupe entier).",
    noteAfter: "Pour des places individuelles sur les sorties partagées, consultez notre",
    noteLink: "page des excursions",
    upgrade:
      "Options : menu tapas premium (35 € par personne + TVA) ou bouteilles d'alcools (55 € la bouteille + TVA, softs inclus). Demandez-nous.",
    includesTitle: "Ce que comprend votre charter privé",
    galleryTitle: "Galerie du charter",
    faqTitle: "Questions sur le charter",
    detailsTitle: "Détails et réservation",
    durationLabel: "Durée :",
    durationValue: "4 heures (+ jusqu'à 2 en plus)",
    capacityLabel: "Capacité :",
    capacityValue: "Jusqu'à 35 invités",
    pricingLabel: "Tarif (4 heures) :",
    lowSeason: "Basse saison :",
    lowPrice: "1 350 € + 30 €/pers. bar",
    highSeason: "Haute saison :",
    highPrice: "1 650 € + 30 €/pers. bar",
    extraHour: "Heure supplémentaire :",
    extraPrice: "500 €",
    vatNote: "TVA 21 % non incluse. Journée complète et devis sur mesure possibles.",
    contactLink: "Nous contacter",
    whyTitle: "Pourquoi choisir Salvador ?",
    idealTitle: "Idéal pour...",
    closeLabel: "Fermer la réservation",
    included: [
      { name: "Bateau en exclusivité (4 h)", description: "Le Salvador rien que pour votre groupe" },
      { name: "Capitaine et équipage", description: "Service professionnel et attentionné" },
      { name: "Open bar standard", description: "Bière, vin, cava, sangria, softs et eau" },
      { name: "Tapas légères et fruits", description: "En-cas et fruits frais inclus" },
      { name: "Matériel nautique", description: "Paddle, kayaks et équipement de snorkeling" },
      { name: "Sonorisation", description: "Connexion Bluetooth" },
      { name: "Carburant inclus", description: "Itinéraires habituels couverts" },
      { name: "Sécurité et assurance", description: "Équipement et assurance pour tous" },
      { name: "Photographe à bord (option)", description: "Photos disponibles à l'achat ensuite." },
    ],
    faqs: [
      { question: "Quelle est la capacité maximale ?", answer: "Le Salvador est autorisé pour 35 invités plus l'équipage, avec largement de la place." },
      { question: "Comment fonctionnent les itinéraires ?", answer: "L'itinéraire s'adapte. Nous longeons en général la côte ouest (Cala Bassa, Cala Conta) ou le nord (Cala Salada, Punta Galera). Le capitaine choisit l'option la plus sûre et la plus agréable selon la météo." },
      { question: "Qu'est-ce qui est inclus ?", answer: "Usage exclusif du bateau, capitaine et équipage, carburant habituel, boissons à volonté (bière, vin, cava, sangria, softs, eau), snacks, fruits, paddle, kayaks et matériel de snorkeling." },
      { question: "Durée et tarifs ?", answer: "Le charter standard dure 4 heures. Le prix de base commence à 1 350 € (mai/oct.) ou 1 650 € (juin–sept.), plus 30 € par personne. Vous pouvez ajouter jusqu'à 2 heures à 500 € l'heure lors de la réservation, selon disponibilité. La TVA de 21 % n'est pas incluse." },
      { question: "Quels sont les horaires ?", answer: "Le charter de 4 heures est proposé le midi ou au coucher du soleil. Les heures en plus s'ajoutent à la réservation. Les départs le matin se font sur mesure : contactez-nous." },
      { question: "Peut-on apporter nourriture ou boissons ?", answer: "Vous pouvez apporter votre nourriture. Les boissons extérieures ne sont pas autorisées, car l'open bar est inclus. Le menu tapas premium coûte 35 € par personne plus TVA." },
    ],
    why: [
      { title: "Charme historique", text: "Naviguez sur un bateau restauré de l'histoire des Baléares." },
      { title: "Service personnalisé", text: "L'équipage veille à ce que la journée soit parfaite." },
      { title: "Flexibilité totale", text: "Votre route, votre horaire, votre musique." },
      { title: "Profiter sans effort", text: "Boissons et matériel inclus. Vous n'avez qu'à vous détendre." },
    ],
    ideal: [
      { title: "Groupes et familles", description: "Un pont spacieux pour tout le monde." },
      { title: "Célébrations", description: "Anniversaires et journées spéciales." },
      { title: "Occasions spéciales", description: "Demandes en mariage et événements uniques." },
      { title: "Séances photo", description: "Des décors superbes." },
      { title: "Avant ou après le mariage", description: "Se détendre autour du grand jour." },
      { title: "Événements d'entreprise", description: "Équipe et clients." },
    ],
  },
};

export function getPrivatePageCopy(locale: SiteLocale): PrivatePageCopy {
  return pickLocale(PAGE, locale);
}
