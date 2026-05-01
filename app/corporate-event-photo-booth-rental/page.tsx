import type { Metadata } from "next";
import BrandClient from "./BrandClient";

export const metadata: Metadata = {
  title: "Corporate Event Photo Booth Rental Pakistan | Peek-A-Booth PK",
  description: "Boost brand engagement with a corporate photo booth in Pakistan. Custom branded setups, 360 video booths & data capture for product launches.",
  alternates: {
    canonical: "https://peekaboothpk.com/corporate-event-photo-booth-rental",
  }
};

export default function BrandCorporatePage() {
  return <BrandClient />;
}

