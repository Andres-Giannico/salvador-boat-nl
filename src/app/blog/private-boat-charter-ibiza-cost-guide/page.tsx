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
  title: "Private Boat Charter Ibiza: Prices, Capacity & What's Included (2026)",
  description:
    'Transparent guide to private boat charter prices in Ibiza for up to 35 guests. Compare low vs high season rates, open bar, routes, extra hours and catering.',
  keywords:
    'private boat charter ibiza price, how much is a private boat in ibiza, private boat trip ibiza 35 guests, san antonio private charter cost',
  path: '/blog/private-boat-charter-ibiza-cost-guide',
  ogImage: '/images/optimized/salvador-ibiza-cala-comte-wide-aerial-view.webp',
  locale,
});

const blogSchema = buildBlogPostingSchema({
  title: "Private Boat Charter Ibiza: Prices, Capacity & What's Included (2026)",
  description:
    'Transparent guide to private boat charter prices in Ibiza for up to 35 guests. Compare low vs high season rates, open bar, routes, extra hours and catering.',
  path: '/blog/private-boat-charter-ibiza-cost-guide',
  datePublished: '2026-12-29',
  image: '/images/optimized/salvador-ibiza-cala-comte-wide-aerial-view.webp',
});

const faqSchema = buildFaqPageSchema([
  {
    question: 'How much does a private boat charter in Ibiza cost?',
    answer:
      'A 4-hour private charter aboard Salvador Ibiza (up to 35 guests) starts at €1,350 in low season (May/October) and €1,650 in high season (June–September), plus €30 per person for the standard open bar and 21% VAT.',
  },
  {
    question: 'How many guests can fit on a private charter?',
    answer:
      'Salvador Ibiza is licensed for up to 35 guests plus captain and crew, offering spacious shaded and sunlit wooden deck areas.',
  },
  {
    question: 'What is included in the base charter price?',
    answer:
      'The base price includes exclusive use of the boat for 4 hours, professional captain and crew, standard fuel, Bluetooth sound system, safety equipment, and water sports gear (paddleboards, kayaks and snorkeling masks).',
  },
]);

export default function PrivateCharterCostGuidePage() {
  return (
    <>
      <Script
        id="blog-private-cost-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      <Script
        id="blog-private-cost-faq-schema"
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
            src="/images/optimized/salvador-ibiza-cala-comte-wide-aerial-view.webp"
            alt="Aerial view of Salvador Ibiza private boat charter in Cala Comte"
            fill
            className="object-cover"
            priority
          />
        </div>

        <header className="mb-8">
          <time className="text-sm text-gray-500">December 29, 2026</time>
          <h1 className="mt-2 text-4xl font-bold text-gray-900">
            Private Boat Charter Ibiza: Prices, Capacity &amp; What&apos;s Included
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            Booking a private boat for a birthday, family reunion, wedding or company offsite shouldn&apos;t involve hidden fees. Here is the exact price structure for chartering Salvador Ibiza from San Antonio.
          </p>
        </header>

        <div className="prose prose-lg max-w-none">
          <h2>Quick Price Breakdown (4-Hour Private Charter)</h2>
          <table>
            <thead>
              <tr>
                <th>Item</th>
                <th>Low Season (May / Oct)</th>
                <th>High Season (Jun – Sep)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Exclusive Boat (up to 35 guests)</td>
                <td>€1,350 + VAT</td>
                <td>€1,650 + VAT</td>
              </tr>
              <tr>
                <td>Standard Open Bar (beer, wine, cava, sangria, soft drinks)</td>
                <td>€30 / person + VAT</td>
                <td>€30 / person + VAT</td>
              </tr>
              <tr>
                <td>Extra Hour (up to 2 extra hours)</td>
                <td>€500 / hour + VAT</td>
                <td>€500 / hour + VAT</td>
              </tr>
              <tr>
                <td>Premium Tapas Upgrade (optional)</td>
                <td>€35 / person + VAT</td>
                <td>€35 / person + VAT</td>
              </tr>
            </tbody>
          </table>

          <h2>Example Cost Per Person by Group Size</h2>
          <p>
            Unlike small speedboats that max out at 8–10 passengers, chartering a traditional wooden boat for up to 35 guests brings the cost per person close to a shared ticket while giving you complete privacy:
          </p>
          <ul>
            <li><strong>10 guests (May/Oct):</strong> €135 boat share + €30 bar = €165/person (+ VAT)</li>
            <li><strong>20 guests (May/Oct):</strong> €67.50 boat share + €30 bar = €97.50/person (+ VAT)</li>
            <li><strong>30 guests (Jun–Sep):</strong> €55 boat share + €30 bar = €85/person (+ VAT)</li>
          </ul>

          <h2>What Is Included in Every Private Charter</h2>
          <ul>
            <li>Exclusive 4-hour use of Salvador Ibiza (licensed for up to 35 guests)</li>
            <li>Experienced local captain and professional crew</li>
            <li>Standard fuel for west coast or north coast routes</li>
            <li>15 paddleboards, kayaks and snorkeling gear</li>
            <li>Bluetooth sound system for your own playlist</li>
            <li>Light Spanish tapas and fresh fruit (with optional catering upgrades)</li>
          </ul>

          <div className="not-prose my-10 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 p-8 text-center text-white shadow-xl">
            <h3 className="text-2xl font-bold mb-2">Check Live Availability for Your Date</h3>
            <p className="text-blue-50 mb-6 max-w-xl mx-auto">
              Book directly with the operator in San Antonio port — rated 4.9/5 on Google across 1,600+ reviews.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/private-boat-trips" className="rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 hover:bg-blue-50">
                View Private Charter
              </Link>
              <Link href="/contact" className="rounded-xl border border-white/50 bg-white/10 px-6 py-3 font-semibold text-white hover:bg-white/20">
                Request Custom Quote
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
