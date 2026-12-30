import type { SiteLocale } from "@/lib/site-locale";
import { pickLocale } from "@/lib/page-copy/pick";

export type BlogPostCard = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  imageUrl: string;
  category: string;
  lead: string;
};

type Localized = { title: string; excerpt: string; category: string; lead: string };

const BASE = [
  {
    slug: "private-boat-charter-ibiza-cost-guide",
    date: "December 29, 2026",
    author: "Salvador Team",
    imageUrl: "/images/optimized/salvador-ibiza-cala-comte-wide-aerial-view.webp",
  },
  {
    slug: "corporate-events-boat-ibiza",
    date: "December 29, 2026",
    author: "Salvador Team",
    imageUrl: "/images/optimized/salvador-ibiza-boat-aerial-view.webp",
  },
  {
    slug: "cala-comte-vs-cala-bassa-boat-trip",
    date: "December 29, 2026",
    author: "Captain Alex",
    imageUrl: "/images/optimized/salvador-ibiza-cala-comte-red-deck-aerial.webp",
  },
  {
    slug: "discover-love-at-sea",
    date: "April 25, 2025",
    author: "Salvador Team",
    imageUrl: "/images/blog/discover-love-at-sea.webp",
  },
  {
    slug: "hidden-coves-ibiza",
    date: "April 20, 2025",
    author: "Captain Alex",
    imageUrl: "/images/blog/hidden-cove.webp",
  },
  {
    slug: "sunset-sailing-ibiza",
    date: "April 15, 2025",
    author: "Guest Writer",
    imageUrl: "/images/optimized/sunset-sailing-cruise-ibiza.webp",
  },
  {
    slug: "ibiza-midday-magic-boat-trip",
    date: "May 28, 2024",
    author: "Salvador Team",
    imageUrl: "/images/blog/midday-magic-placeholder.webp",
  },
] as const;

const TEXT: Record<string, Record<SiteLocale, Localized>> = {
  "private-boat-charter-ibiza-cost-guide": {
    en: { title: "Private Boat Charter Ibiza: Prices, Capacity & What's Included", excerpt: "Real breakdown of private boat charter prices in Ibiza (up to 35 guests), open bar, fuel, routes and extra hours.", category: "Private Charters", lead: "Planning a private boat charter in Ibiza? Here is a transparent breakdown of prices, capacity, routes and what is included." },
    es: { title: "Charter privado en Ibiza: precios, capacidad y qué incluye", excerpt: "Guía real de precios para alquilar un barco privado en Ibiza (hasta 35 personas), barra libre, combustible y rutas.", category: "Charter privado", lead: "¿Planeas un charter privado en Ibiza? Aquí tienes un desglose claro de precios, capacidad, rutas y qué está incluido." },
    nl: { title: "Privé bootcharter Ibiza: prijzen, capaciteit & wat is inbegrepen", excerpt: "Transparant overzicht van privé charterprijzen op Ibiza (tot 35 gasten), open bar, brandstof en routes.", category: "Privé charter", lead: "Een privé boot huren op Ibiza? Dit zijn de echte prijzen, capaciteit, routes en inclusieve services." },
    fr: { title: "Charter privé à Ibiza : prix, capacité et prestations incluses", excerpt: "Guide transparent des tarifs d'un bateau privé à Ibiza (jusqu'à 35 invités), open bar, carburant et itinéraires.", category: "Charters privés", lead: "Vous préparez un charter privé à Ibiza ? Voici le détail des tarifs, de la capacité et de ce qui est inclus." },
  },
  "corporate-events-boat-ibiza": {
    en: { title: "Corporate Events & Team Building on a Boat in Ibiza: Complete Guide", excerpt: "How to organize a memorable company event, offsite or client cruise for up to 35 guests from San Antonio.", category: "Corporate Events", lead: "From team building with paddleboards to sunset client hospitality, here is how to run an effortless corporate boat event in Ibiza." },
    es: { title: "Eventos de empresa y team building en barco en Ibiza: guía completa", excerpt: "Cómo organizar un evento corporativo, incentivo o salida con clientes para hasta 35 personas desde San Antonio.", category: "Eventos corporativos", lead: "Desde team building con paddle surf hasta atardeceres para clientes: así se organiza un evento corporativo redondo en Ibiza." },
    nl: { title: "Zakelijke events & team building op een boot op Ibiza: complete gids", excerpt: "Zo organiseer je een onvergetelijk bedrijfsuitje of klantevent voor tot 35 gasten vanuit San Antonio.", category: "Zakelijke events", lead: "Van team building met SUP tot sunset hospitality: een complete gids voor zakelijke bootcharters op Ibiza." },
    fr: { title: "Événements corporate & team building en bateau à Ibiza : le guide", excerpt: "Comment organiser un séminaire, incentive ou sortie clients jusqu'à 35 personnes au départ de San Antonio.", category: "Événements corporate", lead: "Du team building en paddle au sunset pour vos clients : tout pour réussir votre événement en mer à Ibiza." },
  },
  "cala-comte-vs-cala-bassa-boat-trip": {
    en: { title: "Cala Comte vs Cala Bassa by Boat: Which Ibiza Cove Is Better?", excerpt: "Compare water clarity, sunset views, snorkeling spots and boat access between Cala Comte, Cala Bassa and the north coast.", category: "Routes & Coves", lead: "Wondering which west coast cove is best by boat? Compare Cala Comte, Cala Bassa and our captain's north coast alternative." },
    es: { title: "Cala Comte vs Cala Bassa en barco: ¿cuál es mejor?", excerpt: "Comparamos color del agua, atardecer, snorkel y acceso en barco entre Cala Comte, Cala Bassa y la costa norte.", category: "Rutas y calas", lead: "¿Dudas entre Cala Comte y Cala Bassa en barco? Comparamos ambas calas y la alternativa de costa norte." },
    nl: { title: "Cala Comte vs Cala Bassa per boot: welke baai is mooier?", excerpt: "Vergelijk helder water, zonsondergang, snorkelplekken en bereikbaarheid tussen Cala Comte en Cala Bassa.", category: "Routes & baaien", lead: "Twijfel je tussen Cala Comte en Cala Bassa per boot? Vergelijk beide baaien en de noordkustroute." },
    fr: { title: "Cala Comte vs Cala Bassa en bateau : quelle crique choisir ?", excerpt: "Comparatif eau turquoise, coucher de soleil, snorkeling et accès en bateau entre Cala Comte et Cala Bassa.", category: "Itinéraires & criques", lead: "Vous hésitez entre Cala Comte et Cala Bassa en bateau ? Comparatif complet et alternative côte nord." },
  },
  "discover-love-at-sea": {
    en: { title: "Discover Love at Sea: A Romantic Sunset Trip", excerpt: "A romantic Ibiza sunset aboard Salvador for couples and celebrations.", category: "Romantic Trips", lead: "Share Ibiza's sunset from the deck of Salvador, with open bar, tapas and a private feel even on a shared cruise." },
    es: { title: "El amor en el mar: un atardecer romántico", excerpt: "Un atardecer romántico en Ibiza a bordo de Salvador, para parejas y celebraciones.", category: "Viajes románticos", lead: "Comparte el atardecer de Ibiza desde la cubierta de Salvador, con barra libre, tapas y ambiente íntimo." },
    nl: { title: "Liefde op zee: een romantische zonsondergang", excerpt: "Een romantische zonsondergang op Ibiza aan boord van Salvador.", category: "Romantisch", lead: "Deel de zonsondergang van Ibiza vanaf het dek van Salvador, met open bar en tapas." },
    fr: { title: "L'amour en mer : un coucher de soleil romantique", excerpt: "Un coucher de soleil romantique à Ibiza à bord de Salvador.", category: "Romantique", lead: "Partagez le coucher de soleil d'Ibiza depuis le pont de Salvador, open bar et tapas inclus." },
  },
  "hidden-coves-ibiza": {
    en: { title: "Explore Ibiza's Hidden Coves by Boat", excerpt: "Secret coves you can only reach from the sea, departing San Antonio.", category: "Exploration", lead: "The captain chooses west or north so you swim in coves that roads never reach." },
    es: { title: "Calas escondidas de Ibiza en barco", excerpt: "Calas secretas solo accesibles por mar, saliendo de San Antonio.", category: "Exploración", lead: "El capitán elige oeste o norte para bañarte en calas a las que no llega la carretera." },
    nl: { title: "Verborgen baaien van Ibiza per boot", excerpt: "Geheime baaien die je alleen vanaf zee bereikt, vanuit San Antonio.", category: "Verkennen", lead: "De kapitein kiest west of noord zodat je zwemt in baaien zonder weg ernaartoe." },
    fr: { title: "Criques secrètes d'Ibiza en bateau", excerpt: "Des criques accessibles seulement par la mer, au départ de San Antonio.", category: "Exploration", lead: "Le capitaine choisit ouest ou nord pour nager dans des criques sans route." },
  },
  "sunset-sailing-ibiza": {
    en: { title: "Why a Sunset Sailing Trip is a Must-Do in Ibiza", excerpt: "Ibiza's sunset from the best viewpoint: the deck of Salvador.", category: "Experiences", lead: "Café Mambo, cava and the open sea: why the sunset cruise is the island essential." },
    es: { title: "Por qué el atardecer en barco es imprescindible en Ibiza", excerpt: "El atardecer de Ibiza desde el mejor mirador: la cubierta de Salvador.", category: "Experiencias", lead: "Café Mambo, cava y mar abierto: por qué el crucero al atardecer es esencial." },
    nl: { title: "Waarom een zonsondergangtocht een must is op Ibiza", excerpt: "De zonsondergang van Ibiza vanaf het beste uitzicht: het dek van Salvador.", category: "Ervaringen", lead: "Café Mambo, cava en open zee: waarom de sunsetcruise onmisbaar is." },
    fr: { title: "Pourquoi le coucher de soleil en bateau est incontournable", excerpt: "Le sunset d'Ibiza depuis le meilleur point de vue : le pont de Salvador.", category: "Expériences", lead: "Café Mambo, cava et mer ouverte : pourquoi la croisière sunset est essentielle." },
  },
  "ibiza-midday-magic-boat-trip": {
    en: { title: "Ibiza's Midday Magic: Why a Day Trip is Unforgettable", excerpt: "Sunshine, clear water and an all-inclusive daytime boat adventure.", category: "Experiences", lead: "Three hours of paddle, snorkel, tapas and open bar on Ibiza's west coast." },
    es: { title: "La magia del mediodía: por qué la excursión de día es inolvidable", excerpt: "Sol, agua clara y una aventura diurna todo incluido.", category: "Experiencias", lead: "Tres horas de paddle, snorkel, tapas y barra libre en la costa oeste de Ibiza." },
    nl: { title: "Middagmaagie: waarom een dagtocht onvergetelijk is", excerpt: "Zon, helder water en een all-inclusive dagavontuur.", category: "Ervaringen", lead: "Drie uur paddle, snorkel, tapas en open bar aan de westkust van Ibiza." },
    fr: { title: "La magie de midi : pourquoi l'excursion de jour est inoubliable", excerpt: "Soleil, eau claire et une aventure de journée tout inclus.", category: "Expériences", lead: "Trois heures de paddle, snorkel, tapas et open bar sur la côte ouest d'Ibiza." },
  },
};

const INDEX: Record<SiteLocale, { title: string; intro: string }> = {
  en: { title: "Salvador Ibiza Blog", intro: "Stories, tips and insights from our days on the Mediterranean." },
  es: { title: "Blog de Salvador Ibiza", intro: "Historias, consejos y relatos de nuestros días en el Mediterráneo." },
  nl: { title: "Blog van Salvador Ibiza", intro: "Verhalen, tips en inzichten van onze dagen op de Middellandse Zee." },
  fr: { title: "Blog Salvador Ibiza", intro: "Récits, conseils et regards sur nos journées en Méditerranée." },
};

export function getBlogIndexCopy(locale: SiteLocale) {
  return pickLocale(INDEX, locale);
}

export function getBlogPosts(locale: SiteLocale): BlogPostCard[] {
  return BASE.map((post) => {
    const text = pickLocale(TEXT[post.slug], locale);
    return { ...post, ...text };
  });
}

export function getBlogPost(slug: string, locale: SiteLocale): BlogPostCard | undefined {
  return getBlogPosts(locale).find((post) => post.slug === slug);
}
