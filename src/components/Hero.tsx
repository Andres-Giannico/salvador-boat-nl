'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { businessContact } from '@/config/site';
import { getHeroCopy } from '@/lib/seo-i18n';
import { getClientSiteLocale, type SiteLocale } from '@/lib/site-locale';
import { cn } from '@/lib/utils';

const LONG_HERO_LOCALES: SiteLocale[] = ['es', 'fr'];

const fadeIn = (delay = 0) => ({
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      delay: delay,
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
});

const tripadvisorBadges = [
  {
    src: '/images/optimized/tripadvisor-salvador-ibiza-2023.webp',
    alt: "Tripadvisor Traveller's Choice Best of the Best 2023",
  },
  {
    src: '/images/optimized/tripadvisor-salvador-ibiza-2024.webp',
    alt: "Tripadvisor Traveller's Choice 2024",
  },
  {
    src: '/images/optimized/tripadvisor-salvador-ibiza-2025.webp',
    alt: "Tripadvisor Traveller's Choice Awards 2025",
  },
];

export default function Hero() {
  const handleScrollDown = () => {
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
  };

  const locale = getClientSiteLocale();
  const copy = getHeroCopy(locale);
  const isLongHeroCopy = LONG_HERO_LOCALES.includes(locale);

  return (
    <div className="relative min-h-[100dvh] flex flex-col items-center justify-center text-center overflow-x-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/optimized/salvador-ibiza-cala-comte-paddleboard-flower.webp"
          alt="Aerial view of Salvador Ibiza in Cala Comte with paddleboards in crystal-clear turquoise water"
          fill
          priority
          className="object-cover object-center brightness-[0.65] z-0"
          quality={80}
          placeholder="blur"
          blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkcGqsBwACSgCoMcABJgAAAABJRU5ErkJggg=="
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60 z-10"></div>
      </div>

      <div className="relative z-20 flex flex-col items-center justify-center w-full px-4 max-w-screen-xl mx-auto pt-20 pb-10 md:pt-24 md:pb-16">
        <motion.div
          variants={fadeIn(0.1)}
          initial="hidden"
          animate="visible"
          className="mb-6 md:mb-10"
        >
          <p className="px-6 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white text-sm tracking-widest font-light border border-white/10">
            SALVADOR BOAT EXPERIENCE
          </p>
        </motion.div>

        <motion.div
          variants={fadeIn(0.2)}
          initial="hidden"
          animate="visible"
          className="max-w-5xl mb-5 md:mb-6"
        >
          <h1
            className={cn(
              'font-display font-bold text-white mb-4 md:mb-6 leading-[1.1] tracking-tight text-balance',
              isLongHeroCopy
                ? 'text-3xl sm:text-5xl md:text-6xl lg:text-7xl'
                : 'text-4xl sm:text-6xl md:text-7xl lg:text-8xl',
            )}
          >
            {copy.h1Line1}
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/80">
              {copy.h1Line2}
            </span>
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl text-white/80 font-light max-w-3xl mx-auto tracking-wide">
            {copy.subtitle}
          </p>
        </motion.div>

        <motion.div
          variants={fadeIn(0.3)}
          initial="hidden"
          animate="visible"
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-6 md:mb-8 w-full max-w-lg sm:max-w-none px-2"
        >
          <Link
            href="/boat-trips/day-trip"
            className="min-h-[48px] inline-flex items-center justify-center px-6 py-3 sm:px-8 sm:py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-full font-semibold hover:from-blue-700 hover:to-cyan-600 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            {copy.dayTripCta}
          </Link>
          <Link
            href="/boat-trips/sunset-trip"
            className="min-h-[48px] inline-flex items-center justify-center px-6 py-3 sm:px-8 sm:py-4 bg-white/10 backdrop-blur-md text-white rounded-full font-semibold border-2 border-white/30 hover:bg-white/20 transition-all duration-300"
          >
            {copy.sunsetCta}
          </Link>
        </motion.div>

        <motion.div
          variants={fadeIn(0.35)}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-3 md:gap-5 mb-4 md:mb-8"
        >
          <p className="text-white/90 font-light text-sm md:text-base md:hidden">
            <span className="font-medium">4.9</span> · Google &amp; TripAdvisor
          </p>

          <div className="hidden md:flex flex-wrap justify-center items-center gap-4 md:gap-8">
            <div className="flex items-center gap-2">
              <span
                className="flex"
                role="img"
                aria-label="4.9 out of 5 stars on Google"
              >
                {Array(5)
                  .fill('★')
                  .map((star, i) => (
                    <span key={i} className="text-yellow-400 text-lg md:text-xl">
                      {star}
                    </span>
                  ))}
              </span>
              <div className="text-white/90 font-light text-sm md:text-base">
                <span className="font-medium">4.9</span> on Google
              </div>
            </div>

            <span className="text-white/20">|</span>

            <div className="flex items-center gap-2">
              <span
                className="flex"
                role="img"
                aria-label="4.9 out of 5 stars on TripAdvisor"
              >
                {Array(5)
                  .fill('★')
                  .map((star, i) => (
                    <span key={i} className="text-[#00AA6C] text-lg md:text-xl">
                      {star}
                    </span>
                  ))}
              </span>
              <div className="text-white/90 font-light text-sm md:text-base">
                <span className="font-medium">4.9</span> on Tripadvisor
              </div>
            </div>
          </div>

          <div className="hidden md:flex flex-wrap justify-center items-center gap-3 md:gap-4">
            {tripadvisorBadges.map((badge) => (
              <motion.a
                key={badge.src}
                href={businessContact.social.tripadvisor}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={badge.alt}
                whileHover={{ scale: 1.05 }}
                className="relative bg-white/10 backdrop-blur-sm rounded-lg p-2 md:p-3 hover:bg-white/15 transition-all duration-300 w-[100px] h-[115px] md:w-[120px] md:h-[138px]"
              >
                <Image
                  src={badge.src}
                  alt={badge.alt}
                  fill
                  className="object-contain p-1"
                />
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.div
          variants={fadeIn(0.4)}
          initial="hidden"
          animate="visible"
          className="hidden md:flex flex-row justify-center gap-x-8 mb-8 md:mb-12 text-white/90"
        >
          <span className="font-light tracking-wider text-sm md:text-base">LUXURY BOAT TRIPS</span>
          <span className="text-white/40">|</span>
          <span className="font-light tracking-wider text-sm md:text-base">CRYSTAL CLEAR WATERS</span>
          <span className="text-white/40">|</span>
          <span className="font-light tracking-wider text-sm md:text-base">UNFORGETTABLE MOMENTS</span>
        </motion.div>

      </div>

      <motion.div
        variants={fadeIn(0.5)}
        initial="hidden"
        animate="visible"
        className="hidden md:block absolute bottom-8 md:bottom-12 left-1/2 z-20 -translate-x-1/2"
      >
        <button
          type="button"
          onClick={handleScrollDown}
          aria-label="Scroll to content"
          className="flex flex-col items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-lg px-2"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
            className="flex flex-col items-center"
          >
            <span className="text-white/40 text-xs md:text-sm tracking-widest font-light mb-2 md:mb-3">
              SCROLL
            </span>
            <div className="w-px h-6 md:h-8 bg-gradient-to-b from-white/40 to-transparent"></div>
          </motion.div>
        </button>
      </motion.div>
    </div>
  );
}
