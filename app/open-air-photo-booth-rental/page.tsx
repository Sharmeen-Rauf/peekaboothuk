import type { Metadata } from "next";
import OpenAirMainClient from "./OpenAirMainClient";
import { FAQSchema, BreadcrumbSchema } from "@/components/seo/Schema";

export const metadata: Metadata = {
  title: "Open Air Photo Booth Rental in Pakistan | Peek-A-Booth PK",
  description: "Rent an open air photo booth rental in Pakistan. Custom backdrops, instant prints & WhatsApp sharing. Available across all major cities. Book now!",
  alternates: {
    canonical: "https://peekaboothpk.com/open-air-photo-booth-rental",
  }
};

const faqs = [
  { q: "What is an Open Air Photo Booth?", a: "Unlike traditional enclosed booths with curtains, an Open Air Photo Booth consists of a freestanding camera tower and a separate backdrop. This allows more people to fit into a single photo and provides a highly engaging, social experience for other guests watching." },
  { q: "Do you provide props and backdrops?", a: "Yes, every Open Air package includes a premium shimmery backdrop and a wide selection of fun, high-quality party props tailored to your event type (wedding, birthday, etc.)." },
  { q: "Are prints included?", a: "Yes, our packages include instant, high-quality 2x6 or 4x6 prints for your guests to take home as keepsakes." },
];

const breadcrumbs = [
  { name: "Home", item: "https://peekaboothpk.com" },
  { name: "Photo Booth Rentals", item: "https://peekaboothpk.com/events" },
  { name: "Open Air Photo Booth", item: "https://peekaboothpk.com/open-air-photo-booth-rental" }
];

export default function OpenAirPage() {
  return (
    <>
      <BreadcrumbSchema items={breadcrumbs} />
      <FAQSchema faqs={faqs} />
      <OpenAirMainClient />
    </>
  );
}
