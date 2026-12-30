import SanAntonioBoatTripsClientPage from './page.client';
import { pageMetadata } from '@/lib/page-meta';
import { buildProductSchema } from '@/lib/product-schema';
import { getSiteLocale, type SiteLocale } from '@/lib/site-locale';

const SAN_ANTONIO_SEO: Record<SiteLocale, { title: string; description: string; keywords: string }> = {
  en: {
    title: 'Boat Trips San Antonio Ibiza | Departing from San Antonio Bay',
    description: "Join our boat trips departing from San Antonio Ibiza. Explore Ibiza's west coast with all-inclusive day and sunset cruises from San Antonio Bay.",
    keywords: 'boat trips san antonio ibiza, ibiza boat trips from san antonio, san antonio boat tour, sunset boat trip san antonio',
  },
  es: {
    title: 'Excursiones en Barco desde San Antonio Ibiza',
    description: 'Salidas diarias desde la bahía de San Antonio en barco tradicional. Excursiones de día y atardecer todo incluido por la costa oeste de Ibiza.',
    keywords: 'excursiones barco san antonio ibiza, paseos en barco san antonio, atardecer barco san antonio',
  },
  nl: {
    title: 'Boottochten vanuit San Antonio Ibiza | Dag & Zonsondergang',
    description: 'Ontdek de westkust van Ibiza met onze all-inclusive dag- en zonsondergangcruises vanuit de haven van San Antonio.',
    keywords: 'boottocht san antonio ibiza, boottochten vanuit san antonio, sunset cruise san antonio',
  },
  fr: {
    title: 'Excursions en Bateau depuis San Antonio Ibiza',
    description: 'Croisières tout compris journée et coucher de soleil au départ du port de San Antonio sur la côte ouest d’Ibiza.',
    keywords: 'excursion bateau san antonio ibiza, sortie bateau depuis san antonio, coucher de soleil san antonio',
  },
};

const locale = getSiteLocale();
const seo = SAN_ANTONIO_SEO[locale];

export const metadata = pageMetadata({
  ...seo,
  path: '/boat-trips/san-antonio',
  ogImage: '/images/optimized/salvador-ibiza-boat-drone-view.webp',
  ogImageAlt: 'Salvador boat trip departing from San Antonio Ibiza',
  locale,
});

export default async function SanAntonioBoatTripsPage() {
  const productSchema = await buildProductSchema({
    name: "Boat Trips from San Antonio Ibiza by Salvador",
    description:
      "Premium boat trips departing from San Antonio Ibiza. Explore the west coast with our day and sunset cruises including drinks, tapas, and water sports.",
    path: "/boat-trips/san-antonio",
    price: "80",
    image: "/images/optimized/salvador-ibiza-boat-drone-view.webp",
    duration: "PT3H",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <SanAntonioBoatTripsClientPage />
    </>
  );
}
