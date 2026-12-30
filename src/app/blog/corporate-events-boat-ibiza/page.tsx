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
  title: 'Corporate Events & Team Building on a Boat in Ibiza: Complete Guide',
  description:
    'Plan an unforgettable corporate boat event, incentive trip or executive retreat in Ibiza for up to 35 guests. Open bar, tapas, paddleboards and custom routes from San Antonio.',
  keywords:
    'corporate boat event ibiza, team building ibiza boat, company offsite ibiza charter, incentive trip ibiza boat',
  path: '/blog/corporate-events-boat-ibiza',
  ogImage: '/images/optimized/salvador-ibiza-boat-aerial-view.webp',
  locale,
});

const blogSchema = buildBlogPostingSchema({
  title: 'Corporate Events & Team Building on a Boat in Ibiza: Complete Guide',
  description:
    'Plan an unforgettable corporate boat event, incentive trip or executive retreat in Ibiza for up to 35 guests.',
  path: '/blog/corporate-events-boat-ibiza',
  datePublished: '2026-12-29',
  image: '/images/optimized/salvador-ibiza-boat-aerial-view.webp',
});

const faqSchema = buildFaqPageSchema([
  {
    question: 'What group sizes work best for a corporate boat event on Salvador Ibiza?',
    answer:
      'Salvador Ibiza comfortably hosts corporate teams and client groups from 10 up to 35 guests plus crew, with shaded seating and open deck space.',
  },
  {
    question: 'Can we customize food, drinks and schedule for our company?',
    answer:
      'Yes. Standard open bar and light tapas are included, and you can upgrade to premium tapas, extra charter hours, or an onboard photographer.',
  },
]);

export default function CorporateEventsGuidePage() {
  return (
    <>
      <Script
        id="blog-corporate-guide-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      <Script
        id="blog-corporate-guide-faq-schema"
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
            src="/images/optimized/salvador-ibiza-boat-aerial-view.webp"
            alt="Corporate team building boat charter in Ibiza aboard Salvador"
            fill
            className="object-cover"
            priority
          />
        </div>

        <header className="mb-8">
          <time className="text-sm text-gray-500">December 29, 2026</time>
          <h1 className="mt-2 text-4xl font-bold text-gray-900">
            Corporate Events &amp; Team Building on a Boat in Ibiza
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            Trade conference rooms for turquoise coves. Here is how companies organize smooth, high-impact offsites, client hospitality cruises and incentive days from San Antonio port.
          </p>
        </header>

        <div className="prose prose-lg max-w-none">
          <h2>Why a Traditional Wooden Boat Beats a Party Boat for Companies</h2>
          <p>
            Corporate groups need space to actually talk, relax and connect — not loud nightclub speakers or cramped decks. Salvador Ibiza offers an authentic Mediterranean wooden vessel with shaded lounge areas, an onboard bathroom, Bluetooth audio for your own playlist, and a calm, professional crew.
          </p>

          <h2>Sample 4-Hour Corporate Agenda</h2>
          <ol>
            <li><strong>00:00 — Boarding at Puerto de San Antonio:</strong> Welcome cava/soft drinks and captain&apos;s briefing.</li>
            <li><strong>00:30 — Coastal Cruise:</strong> Scenic navigation past west coast cliffs or north coast caves.</li>
            <li><strong>01:15 — Anchor &amp; Team Activities:</strong> Paddleboard races, kayaking, snorkeling and swimming in crystal-clear water.</li>
            <li><strong>02:30 — Tapas &amp; Open Bar Networking:</strong> Spanish tapas, fresh fruit, wine, beer, sangria and cava on deck.</li>
            <li><strong>03:30 — Golden Hour Return:</strong> Unwind with music before docking back in San Antonio.</li>
          </ol>

          <h2>Easy Planning &amp; Flexible Upgrades</h2>
          <ul>
            <li>Capacity up to <strong>35 guests</strong> plus crew</li>
            <li>Add up to <strong>2 extra hours</strong> (€500/hour + VAT)</li>
            <li>Optional <strong>premium tapas menu</strong> (€35pp + VAT) and spirits bottles (€55 + VAT)</li>
            <li>Optional <strong>onboard photographer</strong> for company social channels and recaps</li>
            <li>Full invoice with 21% VAT for corporate accounting</li>
          </ul>

          <div className="not-prose my-10 rounded-2xl bg-gradient-to-r from-teal-700 to-cyan-600 p-8 text-center text-white shadow-xl">
            <h3 className="text-2xl font-bold mb-2">Planning a Company Offsite or Client Event?</h3>
            <p className="text-teal-50 mb-6 max-w-xl mx-auto">
              Tell us your preferred date and team size to get a fast tailored quote.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/corporate-events" className="rounded-xl bg-white px-6 py-3 font-semibold text-teal-800 hover:bg-teal-50">
                Corporate Events Page
              </Link>
              <Link href="/contact" className="rounded-xl border border-white/50 bg-white/10 px-6 py-3 font-semibold text-white hover:bg-white/20">
                Request Event Quote
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
