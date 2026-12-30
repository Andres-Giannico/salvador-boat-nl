import Link from 'next/link';
import Image from 'next/image';
import { FaInstagram, FaFacebookF, FaWhatsapp, FaTripadvisor, FaYoutube, FaTiktok } from 'react-icons/fa';
import { FiMail, FiMapPin, FiPhone, FiArrowRight } from 'react-icons/fi';
import { businessContact, formatRegisteredAddress } from '@/config/site';
import { getThingsToDoCopy } from '@/lib/seo-i18n';
import { getFooterCopy } from '@/lib/page-copy/footer';
import { getClientSiteLocale, type SiteLocale } from '@/lib/site-locale';

const KAYAK_IBIZA_GUIDE_URL = 'https://www.kayak.es/Ibiza.8085.guide';

const POPULAR_TRIP_LINKS: Record<SiteLocale, { heading: string; links: { href: string; label: string }[] }> = {
  en: {
    heading: 'Popular Experiences & Routes',
    links: [
      { href: '/boat-trips/day-trip', label: 'Day Boat Trip' },
      { href: '/boat-trips/sunset-trip', label: 'Sunset Boat Trip' },
      { href: '/boat-trips/family', label: 'Family Boat Trips' },
      { href: '/boat-trips/groups', label: 'Group Boat Trips' },
      { href: '/boat-trips/san-antonio', label: 'San Antonio Departures' },
      { href: '/boat-trips/snorkeling', label: 'Snorkeling Trips' },
      { href: '/boat-trips/paddle', label: 'Paddle Boarding (SUP)' },
      { href: '/hen-stag-boat-ibiza', label: 'Hen, Stag & Birthdays' },
      { href: '/routes', label: 'Routes & Coves' },
    ],
  },
  es: {
    heading: 'Experiencias y rutas populares',
    links: [
      { href: '/boat-trips/day-trip', label: 'Excursión de día' },
      { href: '/boat-trips/sunset-trip', label: 'Excursión atardecer' },
      { href: '/boat-trips/family', label: 'Barco para familias' },
      { href: '/boat-trips/groups', label: 'Barco para grupos' },
      { href: '/boat-trips/san-antonio', label: 'Salidas desde San Antonio' },
      { href: '/boat-trips/snorkeling', label: 'Snorkel en Ibiza' },
      { href: '/boat-trips/paddle', label: 'Paddle surf (SUP)' },
      { href: '/hen-stag-boat-ibiza', label: 'Despedidas y cumpleaños' },
      { href: '/routes', label: 'Rutas y calas' },
    ],
  },
  nl: {
    heading: 'Populaire ervaringen & routes',
    links: [
      { href: '/boat-trips/day-trip', label: 'Dagtocht' },
      { href: '/boat-trips/sunset-trip', label: 'Zonsondergang' },
      { href: '/boat-trips/family', label: 'Gezinsboottochten' },
      { href: '/boat-trips/groups', label: 'Groepsboottochten' },
      { href: '/boat-trips/san-antonio', label: 'Vanuit San Antonio' },
      { href: '/boat-trips/snorkeling', label: 'Snorkelen' },
      { href: '/boat-trips/paddle', label: 'Paddleboarding (SUP)' },
      { href: '/hen-stag-boat-ibiza', label: 'Vrijgezellen & verjaardag' },
      { href: '/routes', label: 'Routes & baaien' },
    ],
  },
  fr: {
    heading: 'Expériences et itinéraires populaires',
    links: [
      { href: '/boat-trips/day-trip', label: 'Excursion journée' },
      { href: '/boat-trips/sunset-trip', label: 'Coucher de soleil' },
      { href: '/boat-trips/family', label: 'Sorties famille' },
      { href: '/boat-trips/groups', label: 'Sorties de groupe' },
      { href: '/boat-trips/san-antonio', label: 'Départ San Antonio' },
      { href: '/boat-trips/snorkeling', label: 'Snorkeling' },
      { href: '/boat-trips/paddle', label: 'Paddle (SUP)' },
      { href: '/hen-stag-boat-ibiza', label: 'EVJF, EVG & anniversaires' },
      { href: '/routes', label: 'Itinéraires & criques' },
    ],
  },
};

const Footer = () => {
  const year = new Date().getFullYear();
  const locale = getClientSiteLocale();
  const f = getFooterCopy(locale);
  const popularTrips = POPULAR_TRIP_LINKS[locale];
  const thingsToDoLabel = getThingsToDoCopy(locale).footerLink;

  const [phone1, phone2] = businessContact.phones;
  const whatsappNumber = businessContact.whatsappNumber;

  const socialLinks = [
    { name: 'Instagram', href: businessContact.social.instagram, icon: FaInstagram },
    { name: 'Facebook', href: businessContact.social.facebook, icon: FaFacebookF },
    { name: 'TripAdvisor', href: businessContact.social.tripadvisor, icon: FaTripadvisor },
    { name: 'YouTube', href: businessContact.social.youtube, icon: FaYoutube },
    { name: 'TikTok', href: businessContact.social.tiktok, icon: FaTiktok },
  ];

  return (
    <footer className="relative">
      {/* Subtle wave separator */}
      <div className="absolute top-0 left-0 right-0 h-16 overflow-hidden">
        <svg className="absolute bottom-0 w-full h-24 text-white" viewBox="0 0 1440 74" preserveAspectRatio="none">
          <path
            d="M456.464 0.0433865C277.158 -1.70575 0 50.0141 0 50.0141V74H1440V50.0141C1440 50.0141 1320.4 31.1925 1243.09 27.0276C1099.33 19.2816 1019.08 53.1981 875.138 50.0141C710.527 46.3727 621.108 1.64949 456.464 0.0433865Z"
            fill="currentColor"
          ></path>
        </svg>
      </div>

      {/* Main Footer */}
      <div className="pt-20 pb-12 bg-gradient-to-b from-gray-50 to-gray-100">
        <div className="container mx-auto px-6 lg:px-8">
          {/* Top section with logo and socials */}
          <div className="flex flex-col md:flex-row justify-between items-center mb-12 pb-8 border-b border-gray-200">
            <Link href="/" className="mb-6 md:mb-0">
              <Image
                src="/images/optimized/salvador-ibiza-footer-logo-alt.webp"
                alt="Salvador Ibiza Footer Logo"
                width={60}
                height={18}
                loading="lazy"
              />
            </Link>
            <div className="flex items-center space-x-5">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="bg-white p-3 rounded-full shadow-sm hover:shadow-md transition duration-300 hover:transform hover:scale-110 text-gray-600 hover:text-blue-500"
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Main footer grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8">
            {/* About column */}
            <div className="lg:pr-8">
              <h3 className="text-lg font-bold mb-4 text-gray-800">{f.aboutTitle}</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                {f.aboutText}
              </p>
              <Link href="/about" className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium group">
                {f.aboutLink} <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Explore column */}
            <div>
              <h3 className="text-lg font-bold mb-4 text-gray-800">{f.explore}</h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/boat-trips" className="text-gray-600 hover:text-blue-600 transition duration-300">
                    ⟡ {f.boatTrips}
                  </Link>
                </li>
                <li>
                  <Link href="/private-boat-trips" className="text-gray-600 hover:text-blue-600 transition duration-300">
                    ⟡ {f.privateTrips}
                  </Link>
                </li>
                <li>
                  <Link href="/corporate-events" className="text-gray-600 hover:text-blue-600 transition duration-300">
                    ⟡ {f.corporate}
                  </Link>
                </li>
                <li>
                  <Link href="/weddings" className="text-gray-600 hover:text-blue-600 transition duration-300">
                    ⟡ {f.weddings}
                  </Link>
                </li>
                <li>
                  <Link href="/things-to-do-ibiza" className="text-gray-600 hover:text-blue-600 transition duration-300">
                    ⟡ {thingsToDoLabel}
                  </Link>
                </li>
                <li>
                  <Link href="/gallery" className="text-gray-600 hover:text-blue-600 transition duration-300">
                    ⟡ {f.gallery}
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="text-gray-600 hover:text-blue-600 transition duration-300">
                    ⟡ {f.faq}
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="text-gray-600 hover:text-blue-600 transition duration-300">
                    ⟡ {f.blog}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Legal/Company column - ADD Contact Link Here */}
            <div>
              <h3 className="text-lg font-bold mb-4 text-gray-800">{f.company}</h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/about" className="text-gray-600 hover:text-blue-600 transition duration-300">
                    ⟡ {f.aboutUs}
                  </Link>
                </li>
                <li>
                  <Link href="/partners" className="text-gray-600 hover:text-blue-600 transition duration-300">
                    ⟡ {f.partners}
                  </Link>
                </li>
                {/* Add Contact Us Link */}
                <li>
                  <Link href="/contact" className="text-gray-600 hover:text-blue-600 transition duration-300">
                    ⟡ {f.contact}
                  </Link>
                </li>
                <li>
                  <Link href="/privacy-policy" className="text-gray-600 hover:text-blue-600 transition duration-300">
                    ⟡ {f.privacy}
                  </Link>
                </li>
                <li>
                  <Link href="/terms-of-service" className="text-gray-600 hover:text-blue-600 transition duration-300">
                    ⟡ {f.terms}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact column */}
            <div>
              <h3 className="text-lg font-bold mb-4 text-gray-800">{f.contactTitle}</h3>
              <ul className="space-y-4">
                <li className="flex items-center text-gray-600">
                  <div className="bg-blue-50 p-2 rounded-full mr-3">
                    <FiMapPin className="w-4 h-4 text-blue-600" />
                  </div>
                  <span>{formatRegisteredAddress()}</span>
                </li>
                <li className="flex items-center text-gray-600">
                  <div className="bg-blue-50 p-2 rounded-full mr-3">
                    <FiPhone className="w-4 h-4 text-blue-600" />
                  </div>
                  <a href={`tel:${phone1.replace(/\s/g, '')}`} className="hover:text-blue-600 transition duration-300">
                    {phone1}
                  </a>
                </li>
                <li className="flex items-center text-gray-600">
                  <div className="bg-blue-50 p-2 rounded-full mr-3">
                    <FiPhone className="w-4 h-4 text-blue-600" />
                  </div>
                  <a href={`tel:${phone2.replace(/\s/g, '')}`} className="hover:text-blue-600 transition duration-300">
                    {phone2}
                  </a>
                </li>
                <li className="flex items-center text-gray-600">
                  <div className="bg-blue-50 p-2 rounded-full mr-3">
                    <FiMail className="w-4 h-4 text-blue-600" />
                  </div>
                  <a href={`mailto:${businessContact.email}`} className="hover:text-blue-600 transition duration-300">
                    {businessContact.email}
                  </a>
                </li>
                <li className="flex items-center text-gray-600">
                  <div className="bg-green-50 p-2 rounded-full mr-3">
                    <FaWhatsapp className="w-4 h-4 text-green-600" />
                  </div>
                  <a 
                    href={`https://wa.me/${whatsappNumber}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="hover:text-green-600 transition duration-300"
                  >
                    {f.whatsapp}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Popular Experiences & Routes internal linking row */}
          <div className="mt-10 pt-8 border-t border-gray-200">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-4 text-center md:text-left">
              {popularTrips.heading}
            </h3>
            <div className="flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-2">
              {popularTrips.links.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-gray-600 hover:text-blue-600 transition duration-300"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="py-4 bg-white border-t border-gray-100">
        <div className="container mx-auto px-6 lg:px-8">
          <p className="text-sm text-gray-500 text-center mb-3">
            {f.kayakBefore}{' '}
            <a
              href={KAYAK_IBIZA_GUIDE_URL}
              target="_blank"
              rel="noopener noreferrer nofollow sponsored"
              className="text-gray-600 hover:text-blue-600 underline underline-offset-2 transition duration-300"
            >
              {f.kayakLink}
            </a>
            .
          </p>
          <div className="flex flex-col md:flex-row justify-between items-center gap-3">
            <p className="text-sm text-gray-500 text-center md:text-left">
              &copy; {year} <span className="font-medium">Salvador Ibiza</span>. {f.rights}
            </p>
            <div className="flex space-x-8">
              <a href="#top" className="text-sm text-gray-500 hover:text-blue-600 transition duration-300">
                {f.backToTop}
              </a>
              <span className="text-sm text-gray-500">
                {f.madeWith}
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 