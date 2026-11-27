import BookNowClientPage from './page.client';
import { staticPageMetadata } from '@/lib/page-copy/static-seo';

export const metadata = staticPageMetadata('book-now', '/book-now');

export default function BookNowPage() {
  return <BookNowClientPage />;
} 