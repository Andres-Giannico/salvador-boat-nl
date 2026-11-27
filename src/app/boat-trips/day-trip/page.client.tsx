"use client";

import Image from 'next/image';
import Link from 'next/link';
import { FiClock, FiUsers, FiMapPin, FiDollarSign, FiMusic, FiCompass, FiInfo, FiCamera, FiSun, FiAnchor } from 'react-icons/fi';
import { GiWaterSplash, GiPartyPopper } from 'react-icons/gi';
import { motion } from 'framer-motion';
import Breadcrumbs from '@/components/ui/Breadcrumbs';

// Importamos nuestros componentes reutilizables
import TripGallery from '@/components/trips/TripGallery';
import TripHighlights from '@/components/trips/TripHighlights';
import ReviewsSection from '@/components/trips/ReviewsSection';
import FAQ from '@/components/trips/FAQ';
import TurbnbWidget from '@/components/booking/TurbnbWidget';
import { getDayTripSidebarSchedule } from '@/lib/trip-schedule-copy';
import { getDayTripHeroCopy, getDayTripFaqs } from '@/lib/seo-i18n';
import { getDayTripUi } from '@/lib/page-copy/trip-ui';
import { getSharedBookingUi } from '@/lib/page-copy/shared-booking';
import { getClientSiteLocale } from '@/lib/site-locale';

// Galería de imágenes para el viaje - Ampliada con fotos aéreas
const images = [
  { src: "/images/boat/chicaspasandolomuybien.webp", alt: "Friends having fun on Salvador Ibiza boat deck" },
  { src: "/images/boat/parejaensup.webp", alt: "Couple paddleboarding near Salvador Ibiza" },
  { src: "/images/optimized/salvador-ibiza-cala-comte-guests-paddleboarding.webp", alt: "Salvador Ibiza in Cala Comte with guests enjoying paddleboarding and kayaking" },
  { src: "/images/boat/chicasensupencueva.webp", alt: "Exploring caves on paddleboards" },
  { src: "/images/boat/gente-en-suo.webp", alt: "Group paddleboarding in clear water" },
  { src: "/images/boat/familiaensup.webp", alt: "Family enjoying paddleboarding together" },
  { src: "/images/optimized/salvador-ibiza-cala-comte-drone-sup-kayaks.webp", alt: "Aerial drone view of Salvador Ibiza anchored in Cala Comte with paddleboards and kayaks" },
  { src: "/images/boat/parejasnorkeling.webp", alt: "Couple snorkeling in the turquoise sea" },
  { src: "/images/optimized/salvador-ibiza-cala-comte-clear-water-shadows.webp", alt: "Drone view of Salvador Ibiza in Cala Comte showing turquoise water and paddleboard shadows" },
  { src: "/images/boat/chicasenproamuyfelicdes.webp", alt: "Happy friends on the bow of the boat" },
  { src: "/images/boat/doschicasfelicesenproa.webp", alt: "Two friends enjoying the sun on the boat" },
  { src: "/images/boat/chicosdisfrutandoenproa.webp", alt: "Group enjoying the views from the front of the boat" },
  { src: "/images/boat/chicaensupparada.webp", alt: "Woman standing on a paddleboard" },
  { src: "/images/boat/4chicasparadasentablaxxl.webp", alt: "Four friends posing on a large paddleboard" },
  { src: "/images/boat/dos-chica-disfrutand.webp", alt: "Friends laughing and enjoying the boat trip" },
];

const highlightIcons = [
  <FiCompass key="routes" className="w-6 h-6 text-blue-600" />,
  <GiWaterSplash key="water" className="w-6 h-6 text-cyan-600" />,
  <GiPartyPopper key="service" className="w-6 h-6 text-orange-500" />,
  <FiMusic key="comfort" className="w-6 h-6 text-purple-600" />,
];

// Preguntas frecuentes — locale-aware via seo-i18n

// Assuming a list/section displaying features exists
const featuresList = [
  "Complete snorkeling equipment",
  "Fresh fruit & snacks included"
];

// Interface for props received from the server component - REMOVED props
interface DayTripClientPageProps {
  // initialReviews: GoogleReview[]; // Removed
  // error: string | null; // Removed
}

export default function DayTripClientPage({}: DayTripClientPageProps) {
  const locale = getClientSiteLocale();
  const heroCopy = getDayTripHeroCopy(locale);
  const tripFAQs = getDayTripFaqs(locale);
  const scheduleCopy = getDayTripSidebarSchedule(locale);
  const ui = getDayTripUi(locale);
  const booking = getSharedBookingUi(locale);
  const tripHighlights = ui.highlights.map((item, index) => ({
    icon: highlightIcons[index],
    title: item.title,
    description: item.description,
  }));

  return (
    <div className="bg-gray-50">
      {/* Breadcrumbs */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <Breadcrumbs />
        </div>
      </div>

      {/* Hero Section - Full height with parallax effect */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/optimized/salvador-ibiza-cala-comte-guests-paddleboarding.webp"
            alt="Salvador Ibiza day trip with guests paddleboarding in Cala Comte"
            fill
            priority
            className="object-cover object-center"
            style={{ objectPosition: "50% 30%" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
        </div>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative z-10 container mx-auto px-4 text-white text-center pt-20"
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 drop-shadow-md">
            {heroCopy.h1Main} <span className="text-blue-400">{heroCopy.h1Accent}</span>
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto mb-8 drop-shadow-sm">
            {heroCopy.subtitle}
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <div className="flex items-center bg-black/30 backdrop-blur-sm px-4 py-2 rounded-full">
              <FiClock className="mr-2 text-blue-400" />
              <span>{ui.hoursBadge}</span>
            </div>
            <div className="flex items-center bg-black/30 backdrop-blur-sm px-4 py-2 rounded-full">
              <FiMapPin className="mr-2 text-blue-400" />
              <span>{ui.placeBadge}</span>
            </div>
            <div className="flex items-center bg-black/30 backdrop-blur-sm px-4 py-2 rounded-full">
              <FiDollarSign className="mr-2 text-blue-400" />
              <span>{ui.inclusiveBadge}</span>
            </div>
          </div>
          <Link href="#booking-widget">
            <motion.span 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg shadow-lg transition duration-300"
            >
              {ui.viewAvailability}
            </motion.span>
          </Link>
        </motion.div>
      </section>

      {/* Main content container */}
      <div className="container mx-auto px-4 py-12 md:py-20">
        {/* Trip overview grid - 2 columns on desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-20">
          {/* Main content column */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">{ui.overviewTitle}</h2>
              <div className="prose prose-lg text-gray-600 mb-8 max-w-none">
                 <p>{ui.p1}</p>
                <h3 className="text-2xl font-bold text-gray-800 mt-8 mb-4">{ui.hCoast}</h3>
                <p>{ui.pCoast}</p>
                <h3 className="text-2xl font-bold text-gray-800 mt-8 mb-4">{ui.hInclusive}</h3>
                <p>{ui.pInclusive}</p>
              </div>
            </motion.div>

            {/* Trip Gallery */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-16"
            >
              <TripGallery 
                images={images}
                title={ui.galleryTitle} 
              />
            </motion.div>
          </div>

          {/* Sidebar with booking info - sticky */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
              <div className="bg-blue-600 text-white p-6">
                <h3 className="text-2xl font-bold mb-2">{ui.sidebarTitle}</h3>
                <p className="opacity-90">{ui.sidebarSubtitle}</p>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-start">
                  <FiClock className="mt-1 mr-3 text-blue-600 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-800">{ui.durationLabel}</h4>
                    <p className="text-gray-600">{scheduleCopy.durationMain}</p>
                    <p className="text-sm text-gray-600 mt-1">{scheduleCopy.durationEstimate}</p>
                    <p className="text-xs text-gray-500 mt-1.5">{scheduleCopy.durationNote}</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <FiMapPin className="mt-1 mr-3 text-blue-600 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-800">{ui.departureLabel}</h4>
                    <p className="text-gray-600">{ui.departureValue}</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <FiUsers className="mt-1 mr-3 text-blue-600 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-800">{ui.capacityLabel}</h4>
                    <p className="text-gray-600">{ui.capacityValue}</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <GiPartyPopper className="mt-1 mr-3 text-blue-600 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-800">{ui.seasonLabel}</h4>
                    <p className="text-gray-600">{ui.seasonValue}</p>
                  </div>
                </div>
                <div className="border-t border-gray-100 pt-4 mt-6">
                  <div className="flex justify-between items-end mb-4">
                    <div>
                      <span className="block text-sm text-gray-500">{ui.priceLabel}</span>
                      <span className="text-3xl font-bold text-gray-900">€80</span>
                    </div>
                    <div className="text-right">
                      <span className="block text-sm text-gray-500">{ui.childrenPriceLabel}</span>
                      <span className="text-xl font-semibold text-gray-700">€45</span>
                    </div>
                  </div>
                  <Link href="#booking-widget" className="block w-full">
                    <span className="block w-full text-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg shadow transition duration-300">
                      {ui.bookThis}
                    </span>
                  </Link>
                  <p className="text-center text-sm text-gray-500 mt-3">
                    {ui.limited}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Highlights Section */}
        <div className="mb-20">
          <TripHighlights items={tripHighlights} title={ui.highlightsTitle} />
        </div>

       
        {/* FAQs Section */}
        <div className="mb-20">
          <FAQ items={tripFAQs} title={ui.faqTitle} />
        </div>

        {/* Direct Booking Section */}
        <div className="my-20" id="booking-widget">
          <div className="max-w-5xl mx-auto">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-8"
            >
              {ui.reservePrefix} <span className="text-blue-600">{ui.reserveAccent}</span>
            </motion.h2>
            
            {/* Booking Trust Badges */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="mb-8 bg-white rounded-xl shadow-sm p-6 border border-gray-100"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">{booking.guaranteesTitle}</h3>
                  <ul className="space-y-3 text-gray-600">
                    {[
                      booking.quickReservation,
                      booking.instantConfirmation,
                      booking.cancellation,
                      booking.allInclusive,
                      booking.expertGuides,
                    ].map((item, index) => (
                        <motion.li
                          key={index}
                          className="flex items-start"
                        >
                          <span className="flex-shrink-0 h-5 w-5 text-green-500 mr-2">✓</span>
                          <span className="text-gray-700">{item}</span>
                        </motion.li>
                    ))}
                    <motion.li className="flex items-start">
                      <span className="flex-shrink-0 h-5 w-5 text-green-500 mr-2">✓</span>
                      <span className="text-gray-700">
                        <strong className="font-semibold">{booking.partialPaymentStrong}</strong>
                        <span className="text-sm text-gray-500 ml-1">{booking.partialPaymentRest}</span>
                      </span>
                    </motion.li>
                  </ul>
                </div>
                <div className="p-6 border-t border-gray-200 md:border-t-0 md:border-l">
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">{booking.paymentMethodsTitle}</h3>
                  <div className="bg-gray-100 p-4 rounded-lg text-sm text-gray-700">
                    <p className="font-medium mb-1">{booking.securePayment}</p>
                    <p>{booking.stripeProcessed}</p>
                    <div className="mt-3 flex justify-center">
                      <Image src="/images/cards.webp" alt={booking.cardsAlt} width={280} height={40} className="object-contain" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              id="booking-widget"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white rounded-xl shadow-lg p-3 sm:p-6 md:p-8 border border-gray-100"
            >
              {/* Age Information */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <h4 className="font-semibold text-gray-800 mb-2">{booking.ageTitle}</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center">
                    <span className="w-3 h-3 bg-blue-500 rounded-full mr-2"></span>
                    <span><strong>{booking.adults}</strong> €80</span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-3 h-3 bg-green-500 rounded-full mr-2"></span>
                    <span><strong>{booking.children}</strong> €45</span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></span>
                    <span><strong>{booking.infants}</strong> {booking.freeLabel}</span>
                  </div>
                </div>
              </div>

              {/* Turbnb Booking Widget */}
              <TurbnbWidget 
                id="turbnb-booking-2"
                companyId={2}
                productId={2}
                billingTermIds={[20]}
                channelId={11}
                customProperties={{
                  displayBillingTerm: true,
                  showQuantity: true,
                  quantity: booking.guestsLabel,
                  titleVariant: "Modern",
                  bookNow: ui.bookNow,
                  confirmReservationAndPay: booking.confirmPay,
                  selectExperienceLabel: ui.experienceLabel,
                  addonsLabel: booking.addons,
                  childrenAge: booking.childrenAge,
                  infantAge: booking.infantAge,
                  depositObservation: booking.depositObservation,
                }}
              />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="mt-6 p-5 bg-gradient-to-r from-yellow-50 to-orange-50 border-l-4 border-yellow-500 rounded-lg shadow-sm"
            >
              <div className="flex">
                <div className="flex-shrink-0">
                  <FiInfo className="h-6 w-6 text-yellow-600" aria-hidden="true" />
                </div>
                <div className="ml-3">
                  <p className="text-sm md:text-base text-yellow-800">
                    <span className="font-medium">{ui.crossLead}</span>{' '}
                    <Link href={ui.crossHref} className="font-bold underline text-yellow-900 hover:text-yellow-600 transition-colors">
                      {ui.crossLink}
                    </Link>{' '}{ui.crossRest}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
   {/* Reviews Section */}
   <div className="mb-20">
          <ReviewsSection />
        </div>

        {/* CTA Banner */}
        <div className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl overflow-hidden shadow-xl my-12">
          <div className="relative px-6 py-16 md:p-12 text-white text-center md:text-left md:flex items-center justify-between">
            <div className="md:max-w-xl mb-8 md:mb-0">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">{ui.ctaTitle}</h2>
              <p className="text-blue-100 text-lg">
                {ui.ctaText}
              </p>
            </div>
            <Link href="#booking-widget">
              <span className="inline-block bg-white text-blue-600 hover:bg-blue-50 font-bold py-3 px-8 rounded-lg shadow-md transition duration-300 transform hover:scale-105">
                {ui.ctaButton}
              </span>
            </Link>
          </div>
        </div>
      </div>
      
      {/* Related Boat Trips Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              {ui.relatedTitle} <span className="text-blue-600">{ui.relatedAccent}</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {ui.relatedIntro}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Link
                href="/boat-trips/sunset-trip"
                className="block bg-gradient-to-br from-orange-500 to-pink-600 text-white p-6 rounded-xl hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <div className="flex items-center mb-4">
                  <FiSun className="w-6 h-6 mr-3" />
                  <h3 className="text-xl font-bold">{ui.cards[0].title}</h3>
                </div>
                <p className="mb-4 opacity-90">{ui.cards[0].text}</p>
                <span className="text-sm font-semibold bg-white/20 px-3 py-1 rounded-full">{ui.cards[0].badge}</span>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Link
                href="/private-boat-trips"
                className="block bg-gradient-to-br from-purple-500 to-indigo-600 text-white p-6 rounded-xl hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <div className="flex items-center mb-4">
                  <FiAnchor className="w-6 h-6 mr-3" />
                  <h3 className="text-xl font-bold">{ui.cards[1].title}</h3>
                </div>
                <p className="mb-4 opacity-90">{ui.cards[1].text}</p>
                <span className="text-sm font-semibold bg-white/20 px-3 py-1 rounded-full">{ui.cards[1].badge}</span>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Link
                href="/boat-trips/family"
                className="block bg-gradient-to-br from-green-500 to-teal-600 text-white p-6 rounded-xl hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <div className="flex items-center mb-4">
                  <FiUsers className="w-6 h-6 mr-3" />
                  <h3 className="text-xl font-bold">{ui.cards[2].title}</h3>
                </div>
                <p className="mb-4 opacity-90">{ui.cards[2].text}</p>
                <span className="text-sm font-semibold bg-white/20 px-3 py-1 rounded-full">{ui.cards[2].badge}</span>
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mt-12"
          >
            <Link
              href="/boat-trips"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg shadow-lg transition duration-300"
            >
              {ui.viewAll}
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
} 