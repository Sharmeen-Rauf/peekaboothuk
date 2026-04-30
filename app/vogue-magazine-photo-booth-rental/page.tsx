import type { Metadata } from "next";
import MagazineClient from "./MagazineClient";
import { FAQSchema, BreadcrumbSchema } from "@/components/seo/Schema";

export const metadata: Metadata = {
  title: "Vogue Magazine Photo Booth Rental in Karachi & Lahore | Peek-A-Booth PK",
  description:
    "Hire Pakistan's most glamorous Vogue Magazine Photo Booth for your wedding, event, or brand activation in Karachi, Lahore, Islamabad & Multan. Custom covers, instant prints & red carpet vibes.",
  alternates: {
    canonical: "https://peekaboothpk.com/vogue-magazine-photo-booth-rental",
  }
};

const faqs = [
  { q: "What is the difference between a Vogue Magazine Booth and a Mirror Photo Booth?", a: "The Vogue Magazine Booth refers to the magazine-cover aesthetic and format, while a magic mirror or selfie mirror photo booth refers to the interactive, touch-screen mirror design. Our Vogue Magazine Booth combines both — offering an interactive experience with a glamorous magazine-cover output." },
  { q: "Can the magazine cover design be fully customised?", a: "Yes! We fully customise every magazine cover with your event name, date, personalised headings, colour scheme, and branding. For corporate events, we incorporate your company logo and brand identity." },
  { q: "What size are the printed magazine covers?", a: "Our prints are produced in a striking large format — perfect for display or as a framed keepsake. Contact us for specific size options." },
  { q: "Is the magazine photo booth available near me?", a: "We serve Karachi, Lahore, Islamabad, and Multan. Fill out our quote form to check availability for your city and event date." },
];

const breadcrumbs = [
  { name: "Home", item: "https://peekaboothpk.com" },
  { name: "Photo Booth Rentals", item: "https://peekaboothpk.com/events" },
  { name: "Vogue Magazine Photo Booth", item: "https://peekaboothpk.com/vogue-magazine-photo-booth-rental" }
];

export default function MagazinePage() {
  return (
    <>
      <BreadcrumbSchema items={breadcrumbs} />
      <FAQSchema faqs={faqs} />
      <MagazineClient />
    </>
  );
}
