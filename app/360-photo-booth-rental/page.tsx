import type { Metadata } from "next";
import ThreeSixtyClient from "./ThreeSixtyClient";
import { FAQSchema, BreadcrumbSchema } from "@/components/seo/Schema";

export const metadata: Metadata = {
  title: "360 Photo Booth Rental Pakistan | Viral Slow-Motion Video",
  description: "Book Pakistan's top 360 photo booth rental for weddings & events. Slow-motion video, branded overlays & instant sharing across all major cities.",
  alternates: {
    canonical: "https://peekaboothpk.com/360-photo-booth-rental",
  }
};

const faqs = [
  { q: "How much space is needed for a 360 Video Booth?", a: "We require a minimum space of 10x10 feet to ensure the rotating arm has enough clearance and guests can safely get on and off the platform." },
  { q: "How many people can fit on the 360 platform?", a: "Our premium 360 platform is large and sturdy enough to safely hold up to 4-5 adults at the same time." },
  { q: "Do guests get the videos instantly?", a: "Yes! We set up a sharing station where guests can instantly download their slow-motion videos via QR code, AirDrop, Email, or WhatsApp." },
  { q: "Can we add our own music and logo to the videos?", a: "Absolutely. All our 360 packages include custom video overlays (like your wedding monogram or corporate logo) and a licensed song of your choice." },
];

const breadcrumbs = [
  { name: "Lahore", item: "https://peekaboothpk.com/photo-booth-rental-lahore" },
  { name: "Islamabad", item: "https://peekaboothpk.com/photo-booth-rental-islamabad" },
  { name: "360 Video Booth", item: "https://peekaboothpk.com/360-photo-booth-rental" }
];

export default function BoothPage360() {
  return (
    <>
      <BreadcrumbSchema items={breadcrumbs} />
      <FAQSchema faqs={faqs} />
      <ThreeSixtyClient />
    </>
  );
}
