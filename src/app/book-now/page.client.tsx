'use client';

import Link from 'next/link';
import TurbnbWidget from '@/components/booking/TurbnbWidget';
import { FiInfo, FiUsers, FiSun, FiMoon, FiBriefcase, FiHeart, FiArrowRight } from 'react-icons/fi';
import { GiSailboat } from 'react-icons/gi';
import { motion } from 'framer-motion';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { SHARED_MIXED_DEPOSIT_OBSERVATION } from '@/lib/booking-deposit-policy';
import { getBookNowCopy } from '@/lib/page-copy/marketing';
import { getClientSiteLocale, type SiteLocale } from '@/lib/site-locale';

const PRIVATE_BANNER_COPY: Record<
  SiteLocale,
  {
    badge: string;
    title: string;
    body: string;
    privateCta: string;
    corporateCta: string;
    weddingsCta: string;
  }
> = {
  en: {
    badge: 'Up to 35 guests · Exclusive boat',
    title: 'Looking for a private charter or event?',
    body: 'Book the entire Salvador wooden boat for your group, birthday, corporate team building or wedding in Ibiza — from €1,350 + open bar.',
    privateCta: 'Private Charter',
    corporateCta: 'Corporate Events',
    weddingsCta: 'Boat Weddings',
  },
  es: {
    badge: 'Hasta 35 personas · Barco exclusivo',
    title: '¿Buscas un charter privado o evento?',
    body: 'Reserva todo el barco Salvador para tu grupo, cumpleaños, evento de empresa o boda en Ibiza — desde 1.350 € + barra libre.',
    privateCta: 'Charter privado',
    corporateCta: 'Eventos de empresa',
    weddingsCta: 'Bodas en barco',
  },
  nl: {
    badge: 'Tot 35 gasten · Exclusieve boot',
    title: 'Op zoek naar een privé charter of event?',
    body: 'Boek de hele Salvador-boot voor je groep, verjaardag, bedrijfsuitje of bruiloft op Ibiza — vanaf €1.350 + open bar.',
    privateCta: 'Privé charter',
    corporateCta: 'Zakelijke events',
    weddingsCta: 'Bruiloften',
  },
  fr: {
    badge: "Jusqu'à 35 invités · Bateau exclusif",
    title: 'Vous cherchez un charter privé ou un événement ?',
    body: 'Réservez tout le bateau Salvador pour votre groupe, anniversaire, team building ou mariage à Ibiza — dès 1 350 € + open bar.',
    privateCta: 'Charter privé',
    corporateCta: 'Événements corporate',
    weddingsCta: 'Mariages en bateau',
  },
};

const WIDGET_LABELS: Record<
  SiteLocale,
  {
    quantity: string;
    bookNow: string;
    confirmReservationAndPay: string;
    selectExperienceLabel: string;
    addonsLabel: string;
    childrenAge: string;
    infantAge: string;
  }
> = {
  en: {
    quantity: 'Guests',
    bookNow: 'RESERVE NOW',
    confirmReservationAndPay: 'CONFIRM & PAY',
    selectExperienceLabel: 'Experience Type',
    addonsLabel: 'Add-ons',
    childrenAge: '6 to 12 Years',
    infantAge: '0 to 5 Years',
  },
  es: {
    quantity: 'Personas',
    bookNow: 'RESERVAR AHORA',
    confirmReservationAndPay: 'CONFIRMAR Y PAGAR',
    selectExperienceLabel: 'Tipo de experiencia',
    addonsLabel: 'Extras',
    childrenAge: '6 a 12 años',
    infantAge: '0 a 5 años',
  },
  nl: {
    quantity: 'Gasten',
    bookNow: 'NU BOEKEN',
    confirmReservationAndPay: 'BEVESTIGEN & BETALEN',
    selectExperienceLabel: 'Ervaringstype',
    addonsLabel: "Extra's",
    childrenAge: '6 t/m 12 jaar',
    infantAge: '0 t/m 5 jaar',
  },
  fr: {
    quantity: 'Invités',
    bookNow: 'RÉSERVER',
    confirmReservationAndPay: 'CONFIRMER & PAYER',
    selectExperienceLabel: "Type d'expérience",
    addonsLabel: 'Options',
    childrenAge: '6 à 12 ans',
    infantAge: '0 à 5 ans',
  },
};

export default function BookNowClientPage() {
  const locale = getClientSiteLocale();
  const copy = getBookNowCopy(locale);
  const privateBanner = PRIVATE_BANNER_COPY[locale];
  const widgetLabels = WIDGET_LABELS[locale];
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-100 via-white to-orange-100/50 py-28 pb-24 md:py-36 md:pb-32">
      {/* Breadcrumbs */}
      <div className="bg-gray-50 border-b border-gray-200 fixed top-20 md:top-24 left-0 w-full z-10">
        <div className="container mx-auto px-4 py-4">
          <Breadcrumbs />
        </div>
      </div>

      <div className="container mx-auto px-2 sm:px-4">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-12 md:mb-16"
        >
          {copy.title} <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">{copy.accent}</span>
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10 lg:gap-12">
          {/* Day Trip Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300 border border-gray-100 flex flex-col"
          >
            <div className="border-t-4 border-cyan-500"></div>
            <div className="p-4 md:p-8 flex flex-col">
              <div className="flex items-center gap-4 mb-5">
                <span className="bg-cyan-100 p-2 rounded-full inline-block"><FiSun className="w-7 h-7 text-cyan-600" /></span>
                <h2 className="text-2xl md:text-3xl font-semibold text-gray-800">{copy.dayTitle}</h2>
              </div>
              <div className="prose prose-sm sm:prose-base text-gray-600 mb-4">
                <p>
                  {copy.dayBody}
                </p>
              </div>
              <Link 
                href="/boat-trips/day-trip" 
                className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors mb-6 mt-4 self-start"
              >
                <FiInfo className="w-4 h-4" />
                <span>{copy.dayMore}</span>
              </Link>

              <div className="mt-auto -mx-1 sm:mx-0 bg-gradient-to-br from-gray-100 to-cyan-50/50 rounded-lg p-0 sm:p-3 md:p-4 sm:border sm:border-gray-200 sm:shadow-inner">
                <h3 className="text-lg font-semibold text-center text-gray-700 mb-2 sm:mb-3 px-2 pt-3 sm:pt-0">{copy.dayBook}</h3>
                <TurbnbWidget
                  id="turbnb-booking-day"
                  companyId={2}
                  productId={2}
                  billingTermIds={[20]}
                  channelId={11}
                  className="min-h-[400px]"
                  customProperties={{
                    displayBillingTerm: true,
                    showQuantity: true,
                    ...widgetLabels,
                    titleVariant: "Modern",
                    depositObservation: SHARED_MIXED_DEPOSIT_OBSERVATION,
                  }}
                />
              </div>
            </div>
          </motion.div>

          {/* Sunset Trip Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300 border border-gray-100 flex flex-col"
          >
            <div className="border-t-4 border-orange-500"></div>
            <div className="p-4 md:p-8 flex flex-col">
              <div className="flex items-center gap-4 mb-5">
                <span className="bg-orange-100 p-2 rounded-full inline-block"><FiMoon className="w-7 h-7 text-orange-600" /></span>
                <h2 className="text-2xl md:text-3xl font-semibold text-gray-800">{copy.sunsetTitle}</h2>
              </div>
              <div className="prose prose-sm sm:prose-base text-gray-600 mb-4">
                <p>
                  {copy.sunsetBody}
                </p>
              </div>
              <Link 
                href="/boat-trips/sunset-trip" 
                className="inline-flex items-center gap-2 text-sm font-medium text-orange-600 hover:text-orange-800 transition-colors mb-6 mt-4 self-start"
              >
                <FiInfo className="w-4 h-4" />
                <span>{copy.sunsetMore}</span>
              </Link>

              <div className="mt-auto -mx-1 sm:mx-0 bg-gradient-to-br from-gray-100 to-orange-50/50 rounded-lg p-0 sm:p-3 md:p-4 sm:border sm:border-gray-200 sm:shadow-inner">
                <h3 className="text-lg font-semibold text-center text-gray-700 mb-2 sm:mb-3 px-2 pt-3 sm:pt-0">{copy.sunsetBook}</h3>
                <TurbnbWidget
                  id="turbnb-booking-sunset"
                  companyId={2}
                  productId={2}
                  billingTermIds={[21]}
                  channelId={11}
                  className="min-h-[400px]"
                  customProperties={{
                    displayBillingTerm: true,
                    showQuantity: true,
                    ...widgetLabels,
                    titleVariant: "Modern",
                    depositObservation: SHARED_MIXED_DEPOSIT_OBSERVATION,
                  }}
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Private Charter & Events CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-12 md:mt-16 rounded-2xl bg-gradient-to-r from-slate-900 via-blue-900 to-cyan-900 text-white p-8 md:p-10 shadow-2xl"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider bg-white/15 px-3 py-1 rounded-full mb-3">
                <FiUsers className="w-3.5 h-3.5" />
                {privateBanner.badge}
              </span>
              <h2 className="text-2xl md:text-3xl font-bold mb-2">{privateBanner.title}</h2>
              <p className="text-blue-100 text-sm md:text-base">{privateBanner.body}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/private-boat-trips"
                className="inline-flex items-center gap-2 bg-white text-blue-900 hover:bg-blue-50 font-semibold px-5 py-3 rounded-xl shadow transition-colors"
              >
                <GiSailboat className="w-5 h-5" />
                {privateBanner.privateCta}
                <FiArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/corporate-events"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold px-5 py-3 rounded-xl transition-colors"
              >
                <FiBriefcase className="w-4 h-4" />
                {privateBanner.corporateCta}
              </Link>
              <Link
                href="/weddings"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold px-5 py-3 rounded-xl transition-colors"
              >
                <FiHeart className="w-4 h-4" />
                {privateBanner.weddingsCta}
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
} 