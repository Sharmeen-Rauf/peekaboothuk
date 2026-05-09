import type { Metadata } from "next";
import ManchesterClient from "./ManchesterClient";

export const metadata: Metadata = {
  title: "Photo Booth Rental Manchester | #1 Photo Booth in Manchester",
  description: "Rent premium photo booths in Manchester for weddings, birthdays & corporate events. Open Air, 360 & Vogue Magazine booths with trained attendants. Book now!",
  alternates: {
    canonical: "https://peekaboothuk.com/photo-booth-rental-manchester",
  }
};

export default function ManchesterPage() {
  return <ManchesterClient />;
}
