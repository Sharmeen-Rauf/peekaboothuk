import type { Metadata } from "next";
import LahoreClient from "./LahoreClient";

export const metadata: Metadata = {
  title: "Photo Booth Rental Lahore | #1 Photo Booth in Lahore",
  description: "Rent premium photo booths in Lahore for weddings, birthdays & corporate events. Open Air, 360 & Vogue Magazine booths with trained attendants. Book now!",
  alternates: {
    canonical: "https://peekaboothpk.com/photo-booth-rental-lahore",
  }
};

export default function LahorePage() {
  return <LahoreClient />;
}
