import type { Metadata } from "next";
import IslamabadClient from "./IslamabadClient";

export const metadata: Metadata = {
  title: "Photo Booth Rental Islamabad | Premium Photo Booth in Islamabad",
  description: "Rent a premium photo booth rental Islamabad for weddings, birthdays & corporate events. Enjoy Open Air, 360 & Vogue Magazine booths. Book now!",
  alternates: {
    canonical: "https://peekaboothpk.com/photo-booth-rental-islamabad",
  }
};

export default function IslamabadPage() {
  return <IslamabadClient />;
}
