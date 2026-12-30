import Link from 'next/link';
import Image from 'next/image';
import { getSiteLocale, type SiteLocale } from '@/lib/site-locale';

const COPY: Record<
  SiteLocale,
  { title: string; subtitle: string; home: string; trips: string; private: string; contact: string }
> = {
  en: {
    title: 'Page Not Found',
    subtitle: "Sorry, we couldn't find that page. Explore our boat trips or private charters below.",
    home: 'Back to Home',
    trips: 'Boat Trips',
    private: 'Private Charters',
    contact: 'Contact Us',
  },
  es: {
    title: 'Página no encontrada',
    subtitle: 'Lo sentimos, no encontramos esa página. Explora nuestras excursiones o charters privados.',
    home: 'Volver al inicio',
    trips: 'Excursiones',
    private: 'Charter privado',
    contact: 'Contacto',
  },
  nl: {
    title: 'Pagina niet gevonden',
    subtitle: 'Sorry, deze pagina bestaat niet. Bekijk hieronder onze boottochten of privé charters.',
    home: 'Naar home',
    trips: 'Boottochten',
    private: 'Privé charter',
    contact: 'Contact',
  },
  fr: {
    title: 'Page introuvable',
    subtitle: "Désolé, cette page n'existe pas. Découvrez nos excursions ou charters privés ci-dessous.",
    home: "Retour à l'accueil",
    trips: 'Excursions',
    private: 'Charter privé',
    contact: 'Contact',
  },
};

export default function NotFound() {
  const c = COPY[getSiteLocale()];

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center text-center px-4 py-16">
      <div className="relative w-36 h-36 mb-6">
        <Image
          src="/images/optimized/salvador-ibiza-boat-trips-logo.webp"
          alt="Salvador Ibiza Logo"
          fill
          className="object-contain"
        />
      </div>

      <h1 className="text-4xl font-display font-bold text-gray-900 mb-3">{c.title}</h1>
      <p className="text-lg text-gray-600 max-w-md mb-8">{c.subtitle}</p>

      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/" className="bg-blue-600 text-white hover:bg-blue-700 py-3 px-6 rounded-xl transition font-semibold">
          {c.home}
        </Link>
        <Link href="/boat-trips" className="border border-blue-600 text-blue-600 hover:bg-blue-50 py-3 px-6 rounded-xl transition font-semibold">
          {c.trips}
        </Link>
        <Link href="/private-boat-trips" className="border border-cyan-600 text-cyan-700 hover:bg-cyan-50 py-3 px-6 rounded-xl transition font-semibold">
          {c.private}
        </Link>
        <Link href="/contact" className="border border-gray-300 text-gray-700 hover:bg-gray-50 py-3 px-6 rounded-xl transition font-semibold">
          {c.contact}
        </Link>
      </div>
    </div>
  );
}
