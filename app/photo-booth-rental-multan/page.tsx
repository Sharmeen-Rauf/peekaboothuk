import type { Metadata } from "next";
import MultanClient from "./MultanClient";

export const metadata: Metadata = {
  title: "Photo Booth Rental Multan | Premium Photo Booth in Multan",
  description: "Premium photo booth rental Multan for weddings, birthdays & corporate events. Open Air, 360 & Vogue Magazine booths with professional attendants. Book now!",
  alternates: {
    canonical: "https://peekaboothpk.com/photo-booth-rental-multan",
  }
};

export default function MultanPage() {
  return <MultanClient />;
}
