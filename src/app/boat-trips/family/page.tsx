import { staticPageMetadata } from "@/lib/page-copy/static-seo";
import { buildFaqPageSchema } from "@/lib/faq-schema";
import { familyBoatTripFaqs } from "@/lib/topic-faqs";
import FamilyBoatTripsClientPage from "./page.client";

export const metadata = staticPageMetadata("family", "/boat-trips/family");

const faqSchema = buildFaqPageSchema(familyBoatTripFaqs);

export default function FamilyBoatTripsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <FamilyBoatTripsClientPage />
    </>
  );
}
