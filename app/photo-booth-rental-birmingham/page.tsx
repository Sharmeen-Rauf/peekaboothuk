import { Metadata } from "next";
import BirminghamClient from "./BirminghamClient";

export const metadata: Metadata = {
  title: "Photo Booth Rental Birmingham | Premium Photo Booths in Birmingham",
  description: "Rent a premium photo booth rental Birmingham for weddings, birthdays & corporate events. Enjoy Open Air, 360 & Vogue Magazine booths. Book now!",
  keywords: ["photo booth rental birmingham", "photo booth birmingham", "photo booth hire birmingham", "360 photo booth birmingham", "wedding photo booth birmingham"],
  alternates: {
    canonical: "https://peekaboothuk.com/photo-booth-rental-birmingham",
  }
};

export default function BirminghamPage() {
  return <BirminghamClient />;
}
