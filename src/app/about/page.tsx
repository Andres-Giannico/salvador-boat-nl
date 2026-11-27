import AboutClientPage from './page.client';
import { staticPageMetadata } from '@/lib/page-copy/static-seo';

export const metadata = staticPageMetadata('about', '/about');

export default function AboutPage() {
  return <AboutClientPage />;
}
