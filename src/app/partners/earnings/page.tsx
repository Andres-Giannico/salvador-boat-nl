import React from 'react';
import { pageMetadata } from '@/lib/page-meta';
import { getSiteLocale } from '@/lib/site-locale';

export const metadata = pageMetadata({
  title: 'Partner Earnings',
  description: 'Information about our partner earnings program.',
  path: '/partners/earnings',
  locale: getSiteLocale(),
  robots: { index: false, follow: true },
});

export default function PartnerEarningsPage() {
  return (
    <div className="container mx-auto py-20 px-4">
      <h1 className="text-4xl font-bold mb-8 text-center">Partner Earnings</h1>
      <p className="text-center mb-16 text-lg text-gray-600">
        Coming soon - Information about our partner earnings program.
      </p>
    </div>
  );
}
