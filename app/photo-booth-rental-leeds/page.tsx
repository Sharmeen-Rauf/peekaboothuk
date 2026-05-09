import type { Metadata } from "next";
import LeedsClient from "./LeedsClient";

export const metadata: Metadata = {
  title: "Photo Booth Rental Leeds | Premium Photo Booths in Leeds",
  description: "Rent a premium photo booth rental Leeds for weddings, birthdays & corporate events. Enjoy Open Air, 360 & Vogue Magazine booths. Book now!",
  alternates: {
    canonical: "https://peekaboothuk.com/photo-booth-rental-leeds",
  }
};

export default function LeedsPage() {
  return <LeedsClient />;
}
