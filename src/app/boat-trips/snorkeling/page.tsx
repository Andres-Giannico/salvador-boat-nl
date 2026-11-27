import { staticPageMetadata } from "@/lib/page-copy/static-seo";
import { buildFaqPageSchema } from "@/lib/faq-schema";
import { snorkelingBoatTripFaqs } from "@/lib/topic-faqs";
import { buildProductSchema } from "@/lib/product-schema";
import SnorkelingBoatTripsClientPage from "./page.client";

export const metadata = staticPageMetadata("snorkeling", "/boat-trips/snorkeling");

const faqSchema = buildFaqPageSchema(snorkelingBoatTripFaqs);

export default async function SnorkelingBoatTripsPage() {
  const productSchema = await buildProductSchema({
    name: "Snorkeling Boat Trips Ibiza by Salvador",
    description:
      "Discover Ibiza's underwater world with professional snorkeling equipment and expert guidance. Perfect for all skill levels in crystal-clear Mediterranean waters.",
    path: "/boat-trips/snorkeling",
    price: "80",
    image: "/images/boat/parejasnorkeling.webp",
    duration: "PT3H",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <SnorkelingBoatTripsClientPage />
    </>
  );
}
