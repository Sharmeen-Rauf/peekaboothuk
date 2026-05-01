import { Metadata } from "next";
import KarachiClient from "./KarachiClient";

export const metadata: Metadata = {
  title: "Photo Booth Rental Karachi | #1 Photo Booth Company in Karachi | Peek-A-Booth PK",
  description: "Pakistan's best photo booth rental in Karachi. Open Air, 360, Vogue Magazine & Digital booths for weddings, birthdays & corporate events. Book your Karachi photo booth today!",
  keywords: ["photo booth rental karachi", "photo booth karachi", "photo booth hire karachi", "360 photo booth karachi", "wedding photo booth karachi"],
  alternates: {
    canonical: "https://peekaboothpk.com/photo-booth-rental-karachi",
  }
};

export default function KarachiPage() {
  return <KarachiClient />;
}
