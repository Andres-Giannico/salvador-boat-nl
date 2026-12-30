import Image from 'next/image';
import Link from 'next/link';
import Script from 'next/script';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { pageMetadata } from '@/lib/page-meta';
import { buildBlogPostingSchema } from '@/lib/blog-schema';
import { buildFaqPageSchema } from '@/lib/faq-schema';
import { getSiteLocale } from '@/lib/site-locale';

const locale = getSiteLocale();

export const metadata = pageMetadata({
  title: 'Cala Comte vs Cala Bassa by Boat: Which Ibiza Cove Is Better?',
  description:
    'Honest comparison of Cala Comte, Cala Bassa and Ibiza’s north coast by boat: water color, snorkeling, crowds, sunset views and how our captain picks the best daily route.',
  keywords:
    'cala comte vs cala bassa boat, best cove ibiza boat trip, san antonio boat trip route, cala comte sunset boat ibiza',
  path: '/blog/cala-comte-vs-cala-bassa-boat-trip',
  ogImage: '/images/optimized/salvador-ibiza-cala-comte-red-deck-aerial.webp',
  locale,
});

const blogSchema = buildBlogPostingSchema({
  title: 'Cala Comte vs Cala Bassa by Boat: Which Ibiza Cove Is Better?',
  description:
    'Honest comparison of Cala Comte, Cala Bassa and Ibiza’s north coast by boat: water color, snorkeling, crowds and sunset views.',
  path: '/blog/cala-comte-vs-cala-bassa-boat-trip',
  datePublished: '2026-12-29',
  image: '/images/optimized/salvador-ibiza-cala-comte-red-deck-aerial.webp',
});

const faqSchema = buildFaqPageSchema([
  {
    question: 'Does Salvador Ibiza visit Cala Comte or Cala Bassa?',
    answer:
      'Yes, on calm days our west coast route departs San Antonio toward Cala Comte and Cala Bassa. When wind or swell favors the north, our captain sails to secluded north coast coves and cliffs for calmer swimming.',
  },
]);

export default function CalaComteVsCalaBassaPage() {
  return (
    <>
      <Script
        id="blog-calas-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      <Script
        id="blog-calas-faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <Breadcrumbs />
        </div>
      </div>

      <article className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <Link href="/blog" className="mb-8 inline-flex items-center text-sm text-gray-600 hover:text-gray-900">
          ← Back to Blog
        </Link>

        <div className="relative mb-8 h-[48vh] min-h-[360px] w-full overflow-hidden rounded-2xl">
          <Image
            src="/images/optimized/salvador-ibiza-cala-comte-red-deck-aerial.webp"
            alt="Salvador Ibiza wooden boat anchored in Cala Comte turquoise water"
            fill
            className="object-cover"
            priority
          />
        </div>

        <header className="mb-8">
          <time className="text-sm text-gray-500">December 29, 2026</time>
          <h1 className="mt-2 text-4xl font-bold text-gray-900">
            Cala Comte vs Cala Bassa by Boat: Which Ibiza Cove Is Better?
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            Both are among the most famous bays on Ibiza&apos;s west coast — and both feel completely different from the sea than from the crowded sand.
          </p>
        </header>

        <div className="prose prose-lg max-w-none">
          <h2>Side-by-Side Comparison</h2>
          <table>
            <thead>
              <tr>
                <th>Feature</th>
                <th>Cala Comte (Platges de Comte)</th>
                <th>Cala Bassa</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Water Color</td>
                <td>Electric turquoise &amp; white sand</td>
                <td>Clear emerald, calm bay</td>
              </tr>
              <tr>
                <td>Best For</td>
                <td>Snorkeling, paddleboarding, iconic sunsets</td>
                <td>Relaxed swimming, families, sheltered water</td>
              </tr>
              <tr>
                <td>Vibe from the Boat</td>
                <td>Dramatic islets and golden cliffs</td>
                <td>Pine-fringed shoreline and easy anchorage</td>
              </tr>
              <tr>
                <td>Distance from San Antonio</td>
                <td>~25–30 minutes cruising</td>
                <td>~20 minutes cruising</td>
              </tr>
            </tbody>
          </table>

          <h2>Our Captain&apos;s Secret: When We Go North Instead</h2>
          <p>
            On days with west swell, the smartest move isn&apos;t forcing a bumpy anchor at Cala Comte. Our captain checks sea conditions every morning and often picks Ibiza&apos;s rugged north coast — calm turquoise water, dramatic sea caves and far fewer boats.
          </p>

          <div className="not-prose my-10 rounded-2xl bg-gradient-to-r from-sky-600 to-blue-700 p-8 text-center text-white shadow-xl">
            <h3 className="text-2xl font-bold mb-2">Experience Ibiza&apos;s Best Coves All-Inclusive</h3>
            <p className="text-sky-100 mb-6 max-w-xl mx-auto">
              3-hour Day Trip or Sunset Cruise from €80/person with open bar, tapas, paddleboards, kayaks and snorkeling.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/boat-trips/day-trip" className="rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 hover:bg-blue-50">
                Explore Day Trip
              </Link>
              <Link href="/boat-trips/sunset-trip" className="rounded-xl border border-white/50 bg-white/10 px-6 py-3 font-semibold text-white hover:bg-white/20">
                Explore Sunset Trip
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
