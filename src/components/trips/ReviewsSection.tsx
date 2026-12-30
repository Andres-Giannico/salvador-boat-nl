'use client';

import { motion } from 'framer-motion';
import Script from 'next/script';
import { useEffect, useState } from 'react';
import { getFooterCopy } from '@/lib/page-copy/footer';
import { getClientSiteLocale } from '@/lib/site-locale';
import { getStaticReviews } from '@/components/trips/StaticReviews';

export default function ReviewsSection() {
  const [widgetError, setWidgetError] = useState(false);
  const reviews = getFooterCopy(getClientSiteLocale());

  useEffect(() => {
    // Listen for widget initialization errors
    const handleError = (event: ErrorEvent) => {
      if (event.message?.includes('APP_VIEWS_LIMIT_REACHED') || 
          event.message?.includes('elfsight') ||
          event.message?.includes('68ea438f-5a97-4759-b772-c1f3e0906ec3')) {
        setWidgetError(true);
        console.warn('Elfsight widget limit reached. Widget will not be displayed.');
      }
    };

    window.addEventListener('error', handleError);
    
    // Also listen for unhandled promise rejections
    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      if (event.reason?.message?.includes('APP_VIEWS_LIMIT_REACHED') ||
          event.reason?.message?.includes('elfsight')) {
        setWidgetError(true);
        event.preventDefault(); // Prevent the error from showing in console
        console.warn('Elfsight widget limit reached. Widget will not be displayed.');
      }
    };

    window.addEventListener('unhandledrejection', handleUnhandledRejection);

    return () => {
      window.removeEventListener('error', handleError);
      window.removeEventListener('unhandledrejection', handleUnhandledRejection);
    };
  }, []);

  if (widgetError) {
    const fallbackReviews = getStaticReviews().slice(0, 3);
    return (
      <section className="py-12 md:py-20 bg-gradient-to-b from-white via-blue-50/30 to-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-3">
            {reviews.reviewsTitle}
          </h2>
          <p className="text-center text-sm text-gray-500 mb-10">
            ★★★★★ 4.9 / 5 · Google &amp; Tripadvisor
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {fallbackReviews.map((review) => (
              <div
                key={review.id}
                className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="text-yellow-400 text-lg mb-3" aria-label="5 out of 5 stars">
                    {'★'.repeat(review.rating)}
                  </div>
                  <p className="text-gray-700 text-sm leading-relaxed mb-4">
                    &ldquo;{review.comment}&rdquo;
                  </p>
                </div>
                <div className="flex items-center justify-between text-xs text-gray-500 pt-3 border-t border-gray-100">
                  <span className="font-semibold text-gray-800">{review.name}</span>
                  <span>{review.trip}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 md:py-20 bg-gradient-to-b from-white via-blue-50/30 to-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-2">{reviews.reviewsTitle}</h2>
        <p className="text-center text-sm text-gray-500 mb-6">{reviews.reviewsNote}</p>
        <Script 
          src="https://static.elfsight.com/platform/platform.js" 
          strategy="lazyOnload"
          onError={() => {
            console.warn('Failed to load Elfsight platform script');
            setWidgetError(true);
          }}
        />
        <div 
          className="elfsight-app-68ea438f-5a97-4759-b772-c1f3e0906ec3 mt-[-2rem] md:mt-[-3rem]"
          data-elfsight-app-lazy
        ></div>
      </div>
    </section>
  );
} 