import Script from 'next/script';
import PrivateBoatTripsClientPage from './page.client';
import { FiUsers, FiGift, FiStar, FiCamera, FiCalendar, FiHelpCircle, FiBriefcase } from 'react-icons/fi';
import { pageMetadata } from '@/lib/page-meta';
import { buildProductSchema } from '@/lib/product-schema';
import { buildFaqPageSchema } from '@/lib/faq-schema';
import { getSiteLocale } from '@/lib/site-locale';
import { getPrivateCharterSeo } from '@/lib/page-copy/private-charter';
import { getPrivatePageCopy } from '@/lib/page-copy/private-page';

const locale = getSiteLocale();
const privateSeo = getPrivateCharterSeo(locale);

export const metadata = pageMetadata({
  ...privateSeo,
  path: '/private-boat-trips',
  ogImage: '/images/optimized/salvador-ibiza-cala-comte-wide-aerial-view.webp',
  ogImageAlt: 'Aerial drone view of the Salvador Ibiza boat during a private trip in Cala Comte.',
  locale,
});

const getIconName = (icon: typeof FiUsers): string => {
  if (icon === FiUsers) return 'FiUsers';
  if (icon === FiGift) return 'FiGift';
  if (icon === FiStar) return 'FiStar';
  if (icon === FiCamera) return 'FiCamera';
  if (icon === FiCalendar) return 'FiCalendar';
  if (icon === FiBriefcase) return 'FiBriefcase';
  return 'FiHelpCircle';
};

const perfectForItems = [
  { icon: getIconName(FiUsers), title: "Groups & Families", description: "Spacious deck for everyone.", color: "text-blue-500" },
  { icon: getIconName(FiGift), title: "Celebrations", description: "Birthdays, anniversaries, special days.", color: "text-pink-500" },
  { icon: getIconName(FiStar), title: "Special Occasions", description: "Proposals, unique events.", color: "text-yellow-500" },
  { icon: getIconName(FiCamera), title: "Photo Shoots", description: "Stunning backdrops guaranteed.", color: "text-purple-500" },
  { icon: getIconName(FiCalendar), title: "Pre/Post Wedding Parties", description: "Relax before or after the big day.", color: "text-orange-500", href: "/weddings" },
  {
    icon: getIconName(FiBriefcase),
    title: "Corporate Events",
    description: "Team building, client entertainment.",
    color: "text-teal-500",
    href: "/corporate-events"
  },
];

export default async function PrivateBoatTripsPage() {
  const productSchema = await buildProductSchema({
    name: privateSeo.title,
    description: privateSeo.description,
    path: "/private-boat-trips",
    price: "1350",
    image: "/images/optimized/salvador-ibiza-cala-comte-wide-aerial-view.webp",
    duration: "PT4H",
  });
  const faqSchema = buildFaqPageSchema(getPrivatePageCopy(locale).faqs);

  return (
    <>
      <Script
        id="private-boat-trips-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <Script
        id="private-boat-trips-faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <PrivateBoatTripsClientPage perfectFor={perfectForItems} />
    </>
  );
}
