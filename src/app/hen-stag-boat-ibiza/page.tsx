import Image from 'next/image';
import Link from 'next/link';
import Script from 'next/script';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import FAQ from '@/components/trips/FAQ';
import { businessContact, getSiteUrl } from '@/config/site';
import { pageMetadata } from '@/lib/page-meta';
import { buildFaqPageSchema } from '@/lib/faq-schema';
import { getSiteLocale, type SiteLocale } from '@/lib/site-locale';

const locale = getSiteLocale();

type Copy = {
  metaTitle: string;
  metaDesc: string;
  keywords: string;
  badge: string;
  h1: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
  highlightsTitle: string;
  highlights: { title: string; desc: string }[];
  pricingTitle: string;
  sharedLabel: string;
  sharedPrice: string;
  sharedDesc: string;
  privateLabel: string;
  privatePrice: string;
  privateDesc: string;
  faqTitle: string;
  faqs: { question: string; answer: string }[];
};

const COPY: Record<SiteLocale, Copy> = {
  en: {
    metaTitle: 'Hen, Stag & Birthday Boat Trips Ibiza | Up to 35 Guests',
    metaDesc:
      'Celebrate a hen party, stag do or milestone birthday on Salvador Ibiza. Private wooden boat (up to 35 guests) or shared all-inclusive trips with open bar, tapas, music & SUP.',
    keywords:
      'hen party boat ibiza, stag do boat ibiza, birthday boat trip ibiza, private celebration boat san antonio, group boat party ibiza',
    badge: 'Private Charter or Shared Group · San Antonio',
    h1: 'Hen, Stag & Birthday Boat Trips in Ibiza',
    subtitle:
      'Swap overcrowded party boats for an authentic wooden boat with open bar, Spanish tapas, your own Bluetooth playlist, paddleboards and turquoise coves — for up to 35 guests.',
    primaryCta: 'View Private Charter Options',
    secondaryCta: 'Request a Fast Quote',
    highlightsTitle: 'Why Groups Love Salvador Ibiza',
    highlights: [
      { title: 'Up to 35 Guests', desc: 'Spacious wooden deck, shaded seating and onboard bathroom — room for the whole crew.' },
      { title: 'Open Bar & Tapas Included', desc: 'Unlimited beer, wine, cava, sangria, soft drinks, water, Spanish tapas and fresh fruit.' },
      { title: 'Your Own Music', desc: 'Connect your phone via Bluetooth and soundtrack your celebration from San Antonio to Cala Comte.' },
      { title: 'Water Sports Included', desc: '15 paddleboards, kayaks and snorkeling gear ready at every swim stop.' },
    ],
    pricingTitle: 'Two Easy Ways to Celebrate',
    sharedLabel: 'Shared Group Tickets (3h)',
    sharedPrice: '€80 / person',
    sharedDesc: 'Great for smaller groups (4–15 guests) joining our day or sunset cruise with open bar, tapas and water sports.',
    privateLabel: 'Exclusive Private Charter (4h)',
    privatePrice: 'From €1,350 + €30/pp bar',
    privateDesc: 'The entire boat just for your hen, stag or birthday group (up to 35 guests). Custom route, playlist and optional upgrades.',
    faqTitle: 'Hen, Stag & Birthday FAQs',
    faqs: [
      {
        question: 'Can we play our own music on the boat?',
        answer: 'Yes! On private charters you can connect your phone via Bluetooth to our onboard sound system and play your own playlist.',
      },
      {
        question: 'How many people can join a private celebration?',
        answer: 'Salvador Ibiza is licensed for up to 35 guests plus captain and crew.',
      },
      {
        question: 'Is this a loud nightclub party boat?',
        answer: 'No — it is a classy, fun and relaxed traditional wooden boat. Ideal for groups who want great music, swimming, open bar and unforgettable photos without chaos.',
      },
      {
        question: 'Where do we board in Ibiza?',
        answer: 'All trips depart from Puerto de San Antonio (Avinguda del Doctor Fleming, 07820 Sant Antoni de Portmany).',
      },
    ],
  },
  es: {
    metaTitle: 'Despedidas de Soltero/a y Cumpleaños en Barco en Ibiza',
    metaDesc:
      'Celebra tu despedida de soltero/a o cumpleaños en Salvador Ibiza. Barco de madera exclusivo (hasta 35 personas) o excursión compartida con barra libre, tapas, música y paddle.',
    keywords:
      'despedida de soltero barco ibiza, despedida de soltera ibiza barco, cumpleaños en barco ibiza, barco privado celebraciones san antonio',
    badge: 'Charter privado o grupo compartido · San Antonio',
    h1: 'Despedidas de Soltero/a y Cumpleaños en Barco en Ibiza',
    subtitle:
      'Olvídate de los party boats masificados: disfruta de un barco de madera auténtico con barra libre, tapas, tu playlist por Bluetooth, paddle surf y calas turquesa para hasta 35 invitados.',
    primaryCta: 'Ver Charter Privado',
    secondaryCta: 'Pedir Presupuesto Rápido',
    highlightsTitle: 'Por qué los grupos eligen Salvador Ibiza',
    highlights: [
      { title: 'Hasta 35 personas', desc: 'Cubierta amplia de madera, zona de sombra y baño a bordo para todo tu grupo.' },
      { title: 'Barra libre y tapas', desc: 'Cerveza, vino, cava, sangría, refrescos, agua, tapas españolas y fruta fresca incluidos.' },
      { title: 'Tu propia música', desc: 'Conecta tu móvil por Bluetooth y pon la banda sonora desde San Antonio hasta Cala Comte.' },
      { title: 'Deportes acuáticos', desc: '15 tablas de paddle surf, kayaks y equipo de snorkel en cada parada de baño.' },
    ],
    pricingTitle: 'Dos formas de celebrarlo',
    sharedLabel: 'Plazas en grupo (3 h)',
    sharedPrice: '80 € / persona',
    sharedDesc: 'Ideal para grupos pequeños (4–15 personas) en nuestra excursión de día o atardecer todo incluido.',
    privateLabel: 'Charter Privado Exclusivo (4 h)',
    privatePrice: 'Desde 1.350 € + 30 €/p barra',
    privateDesc: 'Todo el barco solo para tu despedida o cumpleaños (hasta 35 personas), ruta a medida y tu propia música.',
    faqTitle: 'Preguntas frecuentes para celebraciones',
    faqs: [
      {
        question: '¿Podemos poner nuestra propia música?',
        answer: 'Sí. En charters privados puedes conectar tu teléfono por Bluetooth a nuestro equipo de sonido y elegir tu playlist.',
      },
      {
        question: '¿Cuál es la capacidad máxima para una despedida o cumpleaños?',
        answer: 'Salvador Ibiza tiene capacidad autorizada para hasta 35 invitados más patrón y tripulación.',
      },
      {
        question: '¿Es un party boat ruidoso o algo más cuidado?',
        answer: 'Es un barco tradicional de madera con ambiente divertido, cuidado y relajado: buena música, barra libre, calas increíbles y baño.',
      },
      {
        question: '¿Desde dónde sale el barco?',
        answer: 'Salimos desde el Puerto de San Antonio (Avinguda del Doctor Fleming, 07820 Sant Antoni de Portmany).',
      },
    ],
  },
  nl: {
    metaTitle: 'Vrijgezellenfeest & Verjaardag op een Boot op Ibiza',
    metaDesc:
      'Vier een vrijgezellenfeest of verjaardag aan boord van Salvador Ibiza. Privé bootcharter (tot 35 gasten) of gedeelde all-inclusive tocht met open bar, tapas, muziek en SUP.',
    keywords:
      'vrijgezellenfeest boot ibiza, verjaardag boot ibiza, privé feestboot san antonio, groepsboot ibiza',
    badge: 'Privé charter of gedeelde groep · San Antonio',
    h1: 'Vrijgezellenfeesten & Verjaardagen op een Boot op Ibiza',
    subtitle:
      'Geen drukke partyboot, maar een authentieke houten boot met open bar, tapas, eigen Bluetooth-playlist, paddleboards en turquoise baaien voor tot 35 gasten.',
    primaryCta: 'Bekijk Privé Charter',
    secondaryCta: 'Vraag snelle offerte aan',
    highlightsTitle: 'Waarom groepen kiezen voor Salvador Ibiza',
    highlights: [
      { title: 'Tot 35 gasten', desc: 'Ruim houten dek, schaduwplekken en toilet aan boord voor de hele groep.' },
      { title: 'Open bar & tapas', desc: 'Bier, wijn, cava, sangria, frisdrank, water, Spaanse tapas en vers fruit inbegrepen.' },
      { title: 'Eigen muziek', desc: 'Verbind je telefoon via Bluetooth en kies je eigen sfeer en playlist.' },
      { title: 'Watersport inbegrepen', desc: '15 paddleboards, kajaks en snorkelspullen bij elke zwemstop.' },
    ],
    pricingTitle: 'Twee makkelijke opties',
    sharedLabel: 'Gedeelde groepstickets (3 u)',
    sharedPrice: '€80 / persoon',
    sharedDesc: 'Ideaal voor kleinere groepen (4–15 gasten) op onze dag- of zonsondergangcruise.',
    privateLabel: 'Exclusief Privé Charter (4 u)',
    privatePrice: 'Vanaf €1.350 + €30 p.p. bar',
    privateDesc: 'De hele boot voor jullie groep (tot 35 gasten) met eigen route en muziek.',
    faqTitle: 'Veelgestelde vragen voor groepsfeesten',
    faqs: [
      {
        question: 'Mogen we onze eigen muziek draaien?',
        answer: 'Ja! Bij privé charters kun je je eigen telefoon via Bluetooth verbinden met onze geluidsinstallatie.',
      },
      {
        question: 'Hoeveel mensen mogen mee?',
        answer: 'Salvador Ibiza is gecertificeerd voor maximaal 35 gasten plus kapitein en bemanning.',
      },
      {
        question: 'Is dit een luide partyboot?',
        answer: 'Nee, het is een stijlvolle, gezellige traditionele houten boot met open bar, muziek en rustige zwemstops.',
      },
      {
        question: 'Waar vertrekken we?',
        answer: 'Alle tochten vertrekken vanuit de haven van San Antonio (Avinguda del Doctor Fleming, 07820).',
      },
    ],
  },
  fr: {
    metaTitle: 'EVJF, EVG & Anniversaires en Bateau à Ibiza | Jusqu’à 35 invités',
    metaDesc:
      'Fêtez un EVJF, EVG ou anniversaire sur Salvador Ibiza. Bateau en bois privé (jusqu’à 35 personnes) ou sortie partagée tout compris avec open bar, tapas, musique et paddle.',
    keywords:
      'evjf bateau ibiza, evg bateau ibiza, anniversaire bateau ibiza, privatisation bateau groupe san antonio',
    badge: 'Charter privé ou groupe partagé · San Antonio',
    h1: 'EVJF, EVG & Anniversaires en Bateau à Ibiza',
    subtitle:
      'Oubliez les party boats bondés : célébrez à bord d’un bateau en bois authentique avec open bar, tapas, votre playlist Bluetooth, paddles et criques turquoise jusqu’à 35 invités.',
    primaryCta: 'Voir le Charter Privé',
    secondaryCta: 'Demander un devis rapide',
    highlightsTitle: 'Pourquoi les groupes adorent Salvador Ibiza',
    highlights: [
      { title: "Jusqu'à 35 invités", desc: 'Grand pont en bois, zones ombragées et toilettes à bord pour tout le groupe.' },
      { title: 'Open bar & tapas inclus', desc: 'Bière, vin, cava, sangria, softs, eau, tapas espagnoles et fruits frais.' },
      { title: 'Votre musique', desc: 'Connectez votre téléphone en Bluetooth pour diffuser votre playlist.' },
      { title: 'Sports nautiques inclus', desc: '15 paddles, kayaks et équipement de snorkeling à chaque arrêt.' },
    ],
    pricingTitle: 'Deux formules simples',
    sharedLabel: 'Billets groupe partagés (3 h)',
    sharedPrice: '80 € / personne',
    sharedDesc: 'Parfait pour les petits groupes (4–15 personnes) sur nos sorties journée ou coucher de soleil.',
    privateLabel: 'Charter Privé Exclusif (4 h)',
    privatePrice: 'Dès 1 350 € + 30 €/p bar',
    privateDesc: "Tout le bateau rien que pour votre fête (jusqu'à 35 invités), itinéraire et musique au choix.",
    faqTitle: 'FAQ EVJF, EVG & anniversaires',
    faqs: [
      {
        question: 'Peut-on mettre notre propre musique ?',
        answer: 'Oui ! En charter privé, vous connectez votre téléphone en Bluetooth sur notre système audio.',
      },
      {
        question: 'Combien de personnes peuvent monter à bord ?',
        answer: "Salvador Ibiza peut accueillir jusqu'à 35 invités plus capitaine et équipage.",
      },
      {
        question: 'Est-ce un party boat bruyant ?',
        answer: 'Non, c’est un bateau traditionnel en bois convivial et élégant avec musique, open bar et baignades.',
      },
      {
        question: 'D’où part le bateau ?',
        answer: 'Tous les départs se font depuis le port de San Antonio (Avinguda del Doctor Fleming, 07820).',
      },
    ],
  },
};

const copy = COPY[locale];

export const metadata = pageMetadata({
  title: copy.metaTitle,
  description: copy.metaDesc,
  keywords: copy.keywords,
  path: '/hen-stag-boat-ibiza',
  ogImage: '/images/optimized/friends-ibiza-sunset-boat.webp',
  locale,
});

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: copy.metaTitle,
  description: copy.metaDesc,
  provider: {
    '@type': 'LocalBusiness',
    name: 'Salvador Ibiza',
    url: getSiteUrl(),
  },
  areaServed: {
    '@type': 'Place',
    name: 'Ibiza, Balearic Islands, Spain',
  },
  offers: [
    {
      '@type': 'Offer',
      name: copy.sharedLabel,
      price: '80',
      priceCurrency: 'EUR',
      availability: 'https://schema.org/InStock',
      url: `${getSiteUrl()}/book-now`,
    },
    {
      '@type': 'Offer',
      name: copy.privateLabel,
      price: '1350',
      priceCurrency: 'EUR',
      availability: 'https://schema.org/InStock',
      url: `${getSiteUrl()}/private-boat-trips`,
    },
  ],
};

export default function HenStagBoatIbizaPage() {
  const faqSchema = buildFaqPageSchema(copy.faqs);

  return (
    <>
      <Script
        id="hen-stag-service-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <Script
        id="hen-stag-faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-cyan-50">
        <div className="bg-white border-b border-gray-200">
          <div className="container mx-auto px-4 py-4">
            <Breadcrumbs />
          </div>
        </div>

        {/* Hero */}
        <section className="relative h-[68vh] min-h-[480px] flex items-center justify-center text-center text-white overflow-hidden">
          <Image
            src="/images/optimized/friends-ibiza-sunset-boat.webp"
            alt="Friends celebrating a hen, stag or birthday on Salvador Ibiza boat"
            fill
            priority
            className="object-cover object-center brightness-[0.6]"
          />
          <div className="relative z-10 max-w-4xl mx-auto px-4">
            <span className="inline-block rounded-full bg-white/15 backdrop-blur-sm border border-white/25 px-4 py-1.5 text-xs md:text-sm uppercase tracking-wider mb-4">
              {copy.badge}
            </span>
            <h1 className="font-display text-4xl md:text-6xl font-bold mb-5 leading-tight">
              {copy.h1}
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-8">
              {copy.subtitle}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/private-boat-trips"
                className="rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-7 py-3.5 font-semibold text-white shadow-lg hover:from-blue-700 hover:to-cyan-600 transition"
              >
                {copy.primaryCta}
              </Link>
              <Link
                href="/contact"
                className="rounded-xl bg-white/15 backdrop-blur-sm border border-white/40 px-7 py-3.5 font-semibold text-white hover:bg-white/25 transition"
              >
                {copy.secondaryCta}
              </Link>
            </div>
          </div>
        </section>

        {/* Highlights */}
        <section className="container mx-auto px-4 py-16 max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            {copy.highlightsTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {copy.highlights.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-6 shadow-md border border-gray-100"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Pricing Comparison */}
        <section className="container mx-auto px-4 py-10 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-10">
            {copy.pricingTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 flex flex-col">
              <h3 className="text-xl font-bold text-gray-900 mb-2">{copy.sharedLabel}</h3>
              <p className="text-3xl font-extrabold text-blue-600 mb-4">{copy.sharedPrice}</p>
              <p className="text-gray-600 mb-6 flex-grow">{copy.sharedDesc}</p>
              <Link
                href="/book-now"
                className="text-center rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 transition"
              >
                {copy.sharedLabel}
              </Link>
            </div>

            <div className="bg-gradient-to-br from-slate-900 to-blue-900 text-white rounded-2xl p-8 shadow-xl flex flex-col">
              <h3 className="text-xl font-bold mb-2">{copy.privateLabel}</h3>
              <p className="text-3xl font-extrabold text-cyan-300 mb-4">{copy.privatePrice}</p>
              <p className="text-blue-100 mb-6 flex-grow">{copy.privateDesc}</p>
              <a
                href={`https://wa.me/${businessContact.whatsappNumber}?text=${encodeURIComponent(copy.metaTitle)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-center rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 transition"
              >
                WhatsApp · {copy.secondaryCta}
              </a>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="container mx-auto px-4 py-16 max-w-4xl">
          <FAQ items={copy.faqs} title={copy.faqTitle} />
        </section>
      </div>
    </>
  );
}
