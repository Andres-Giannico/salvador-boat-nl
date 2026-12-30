'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { FiPhone, FiMail, FiMapPin, FiClock, FiArrowRight } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { businessContact } from '@/config/site';
import { getContactCopy } from '@/lib/page-copy/marketing';
import { getClientSiteLocale, type SiteLocale } from '@/lib/site-locale';

const QUOTE_COPY: Record<
  SiteLocale,
  {
    title: string;
    subtitle: string;
    typeLabel: string;
    dateLabel: string;
    guestsLabel: string;
    notesLabel: string;
    notesPlaceholder: string;
    whatsappCta: string;
    emailCta: string;
    options: { value: string; label: string }[];
  }
> = {
  en: {
    title: 'Request a Quote for Private Events & Groups',
    subtitle: 'Tell us your date and group size to receive a fast custom proposal via WhatsApp or Email.',
    typeLabel: 'Event Type',
    dateLabel: 'Preferred Date',
    guestsLabel: 'Estimated Guests (up to 35)',
    notesLabel: 'Details / Special Requests',
    notesPlaceholder: 'Sunset or midday slot, catering upgrade, celebration type...',
    whatsappCta: 'Send via WhatsApp',
    emailCta: 'Send via Email',
    options: [
      { value: 'Private Boat Charter', label: 'Private Boat Charter (4h)' },
      { value: 'Corporate Event / Team Building', label: 'Corporate Event / Team Building' },
      { value: 'Wedding / Pre-Wedding Celebration', label: 'Wedding / Pre-Wedding' },
      { value: 'Group Trip / Birthday / Hen-Stag', label: 'Group Trip / Birthday / Hen-Stag' },
      { value: 'Shared Trip Question', label: 'Shared Day / Sunset Trip Question' },
    ],
  },
  es: {
    title: 'Pide presupuesto para eventos privados y grupos',
    subtitle: 'Indica fecha y nº de personas para recibir una propuesta rápida por WhatsApp o Email.',
    typeLabel: 'Tipo de evento',
    dateLabel: 'Fecha aproximada',
    guestsLabel: 'Nº de personas (hasta 35)',
    notesLabel: 'Detalles o extras',
    notesPlaceholder: 'Horario de día o atardecer, catering premium, tipo de celebración...',
    whatsappCta: 'Enviar por WhatsApp',
    emailCta: 'Enviar por Email',
    options: [
      { value: 'Charter Privado', label: 'Charter privado (4 h)' },
      { value: 'Evento de empresa / Team building', label: 'Evento de empresa / Team building' },
      { value: 'Boda / Celebración pre-boda', label: 'Boda / Pre-boda en barco' },
      { value: 'Grupo / Cumpleaños / Despedida', label: 'Grupo / Cumpleaños / Despedida' },
      { value: 'Consulta excursión compartida', label: 'Consulta excursión compartida' },
    ],
  },
  nl: {
    title: 'Vraag een offerte aan voor privé events & groepen',
    subtitle: 'Geef je datum en groepsgrootte door voor een snelle offerte via WhatsApp of e-mail.',
    typeLabel: 'Type evenement',
    dateLabel: 'Gewenste datum',
    guestsLabel: 'Aantal gasten (tot 35)',
    notesLabel: 'Details / wensen',
    notesPlaceholder: 'Middag of zonsondergang, catering, soort viering...',
    whatsappCta: 'Verstuur via WhatsApp',
    emailCta: 'Verstuur via e-mail',
    options: [
      { value: 'Privé bootcharter', label: 'Privé bootcharter (4 uur)' },
      { value: 'Zakelijk event / Team building', label: 'Zakelijk event / Team building' },
      { value: 'Bruiloft op zee', label: 'Bruiloft / Pre-wedding' },
      { value: 'Groepsuitje / Verjaardag', label: 'Groep / Verjaardag / Vrijgezellen' },
      { value: 'Vraag gedeelde tocht', label: 'Vraag over gedeelde tocht' },
    ],
  },
  fr: {
    title: 'Demander un devis pour événements privés & groupes',
    subtitle: 'Indiquez votre date et le nombre de personnes pour une réponse rapide via WhatsApp ou e-mail.',
    typeLabel: "Type d'événement",
    dateLabel: 'Date souhaitée',
    guestsLabel: "Nombre d'invités (jusqu'à 35)",
    notesLabel: 'Détails / demandes',
    notesPlaceholder: 'Créneau midi ou sunset, option traiteur, type de fête...',
    whatsappCta: 'Envoyer via WhatsApp',
    emailCta: 'Envoyer par e-mail',
    options: [
      { value: 'Charter privé', label: 'Charter privé (4 h)' },
      { value: 'Événement corporate', label: 'Événement corporate / Team building' },
      { value: 'Mariage en bateau', label: 'Mariage / Pré-mariage' },
      { value: 'Groupe / Anniversaire / EVJF-EVG', label: 'Groupe / Anniversaire / EVJF-EVG' },
      { value: 'Question excursion partagée', label: 'Question excursion partagée' },
    ],
  },
};

export default function ContactClientPage() {
  const locale = getClientSiteLocale();
  const copy = getContactCopy(locale);
  const q = QUOTE_COPY[locale];

  const [eventType, setEventType] = useState(q.options[0].value);
  const [date, setDate] = useState('');
  const [guests, setGuests] = useState('15');
  const [notes, setNotes] = useState('');

  const buildMessage = () => {
    const lines = [
      `Salvador Ibiza — ${eventType}`,
      date ? `Date: ${date}` : null,
      guests ? `Guests: ${guests}` : null,
      notes.trim() ? `Notes: ${notes.trim()}` : null,
    ].filter(Boolean);
    return lines.join('\n');
  };

  const handleQuoteWhatsApp = () => {
    const url = `https://wa.me/${businessContact.whatsappNumber}?text=${encodeURIComponent(buildMessage())}`;
    if (typeof window !== 'undefined') {
      if (Array.isArray((window as unknown as { dataLayer?: unknown[] }).dataLayer)) {
        (window as unknown as { dataLayer: Record<string, unknown>[] }).dataLayer.push({
          event: 'quote_request_whatsapp',
          event_type: eventType,
          guests,
          locale,
        });
      }
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  const handleQuoteEmail = () => {
    const subject = encodeURIComponent(`Quote Request: ${eventType} (${guests} guests)`);
    const body = encodeURIComponent(buildMessage());
    if (typeof window !== 'undefined') {
      window.location.href = `mailto:${businessContact.email}?subject=${subject}&body=${body}`;
    }
  };
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-white">
      {/* Breadcrumbs */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <Breadcrumbs />
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-32 md:pt-40 pb-20 overflow-hidden">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              {copy.title}
            </h1>
            <p className="text-lg text-gray-700 mb-8">
              {copy.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info & Map Section */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
              {/* Contact Info - Enhanced */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="bg-white rounded-2xl shadow-xl p-8 md:p-10 border border-gray-100"
              >
                <h2 className="text-3xl font-bold mb-8 text-gray-900">{copy.info}</h2>
                
                {/* Increased spacing */}
                <div className="space-y-8">
                  {/* Phone */}
                  <motion.div 
                    className="flex items-start space-x-5" // Start alignment for potentially long text
                    // Optional hover effect:
                    // whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                  >
                    {/* Larger icon background */}
                    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-4 rounded-full shadow-sm flex-shrink-0 mt-1">
                      <FiPhone className="w-7 h-7 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500 mb-1">{copy.phone}</p>
                      <a href="tel:+34871181393" className="block text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors">+34 871 181 393</a>
                      <a href="tel:+34681611598" className="block text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors">+34 681 611 598</a>
                    </div>
                  </motion.div>

                  {/* Email */}
                  <motion.div className="flex items-start space-x-5">
                    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-4 rounded-full shadow-sm flex-shrink-0 mt-1">
                      <FiMail className="w-7 h-7 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500 mb-1">{copy.email}</p>
                      <a href="mailto:info@salvadoribiza.com" className="text-lg font-semibold text-blue-600 hover:text-blue-700 hover:underline break-all">
                        info@salvadoribiza.com
                      </a>
                    </div>
                  </motion.div>

                  {/* Location */}
                  <motion.div className="flex items-start space-x-5">
                    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-4 rounded-full shadow-sm flex-shrink-0 mt-1">
                      <FiMapPin className="w-7 h-7 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500 mb-1">{copy.locationLabel}</p>
                      <p className="text-lg font-semibold text-gray-900">{copy.location}</p>
                      <a 
                        href="https://www.google.com/maps/dir//Boat+Trip+Salvador+Ibiza,+Avinguda+del+Doctor+Fleming,+07820+Sant+Antoni+de+Portmany,+Balearic+Islands/@38.9792996,1.3059022,17z"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-700 text-sm font-semibold inline-flex items-center mt-2 group"
                      >
                        {copy.directions}
                        <FiArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                      </a>
                    </div>
                  </motion.div>

                  {/* Hours */}
                  <motion.div className="flex items-start space-x-5">
                    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-4 rounded-full shadow-sm flex-shrink-0 mt-1">
                      <FiClock className="w-7 h-7 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500 mb-1">{copy.hoursLabel}</p>
                      <p className="text-lg font-semibold text-gray-900">{copy.hours}</p>
                      <p className="text-sm font-medium text-gray-500">{copy.hoursNote}</p>
                    </div>
                  </motion.div>
                </div>

                {/* Meeting Point Image */}
                <div className="mt-10 relative rounded-xl overflow-hidden shadow-lg">
                  <Image
                    src="/images/optimized/salvador-ibiza-meeting-point.webp"
                    alt="Salvador Ibiza Meeting Point"
                    width={600}
                    height={400}
                    className="w-full object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                    <p className="text-white text-sm">{copy.cabin}</p>
                  </div>
                </div>
              </motion.div>

              {/* Map - Added slightly more prominent shadow */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="rounded-2xl overflow-hidden shadow-2xl h-[600px] border border-gray-200"
              >
                <iframe
                  src="https://maps.google.com/maps?q=salvador%20boat%20ibiza&t=&z=13&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Private Event Quote Section */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl border border-blue-100 p-8 md:p-10"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">{q.title}</h2>
            <p className="text-gray-600 mb-8">{q.subtitle}</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5" htmlFor="quote-type">
                  {q.typeLabel}
                </label>
                <select
                  id="quote-type"
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="w-full rounded-lg border-gray-300 text-gray-900 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                >
                  {q.options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5" htmlFor="quote-date">
                  {q.dateLabel}
                </label>
                <input
                  id="quote-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-lg border-gray-300 text-gray-900 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5" htmlFor="quote-guests">
                  {q.guestsLabel}
                </label>
                <input
                  id="quote-guests"
                  type="number"
                  min={1}
                  max={35}
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full rounded-lg border-gray-300 text-gray-900 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
            </div>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-1.5" htmlFor="quote-notes">
                {q.notesLabel}
              </label>
              <textarea
                id="quote-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={q.notesPlaceholder}
                className="w-full rounded-lg border-gray-300 text-gray-900 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={handleQuoteWhatsApp}
                className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3.5 rounded-xl shadow transition-colors"
              >
                <FaWhatsapp className="w-5 h-5" />
                {q.whatsappCta}
              </button>
              <button
                type="button"
                onClick={handleQuoteEmail}
                className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3.5 rounded-xl shadow transition-colors"
              >
                <FiMail className="w-5 h-5" />
                {q.emailCta}
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Call to Action - Enhanced Button */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold mb-8 text-gray-900">
              {copy.cta}
            </h2>
            {/* Enhanced Button Style */}
            <Link href="/boat-trips">
              <motion.span 
                whileHover={{ scale: 1.05, boxShadow: "0px 8px 25px rgba(52, 152, 219, 0.4)" }} // Adjusted shadow color to match gradient
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-bold py-4 px-10 rounded-lg shadow-lg transition duration-300 transform hover:-translate-y-0.5"
              >
                {copy.ctaButton} <FiArrowRight className="ml-1 w-5 h-5"/>
              </motion.span>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
} 