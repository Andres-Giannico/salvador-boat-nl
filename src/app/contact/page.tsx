import ContactClientPage from './page.client';
import { staticPageMetadata } from '@/lib/page-copy/static-seo';

export const metadata = staticPageMetadata('contact', '/contact');

export default function ContactPage() {
  return <ContactClientPage />;
}
