import type { Metadata } from "next";
import LondonClient from "./LondonClient";

export const metadata: Metadata = {
  title: "Photo Booth Rental London | Premium Photo Booths in London",
  description: "Rent a premium photo booth rental London for weddings, birthdays & corporate events. Enjoy Open Air, 360 & Vogue Magazine booths. Book now!",
  alternates: {
    canonical: "https://peekaboothuk.com/photo-booth-rental-london",
  }
};

export default function LondonPage() {
  return <LondonClient />;
}
