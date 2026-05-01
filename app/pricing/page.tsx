import type { Metadata } from "next";
import PricingClient from "./PricingClient";

export const metadata: Metadata = {
  title: "Photo Booth Rental Pricing Pakistan | Packages & Rates",
  description:
    "View transparent photo booth rental prices in Pakistan. Packages for Open Air, 360, Vogue & Digital booths. Starting from Rs 25,000 for weddings & events.",
  alternates: {
    canonical: "https://peekaboothpk.com/pricing",
  }
};

export default function PricingPage() {
  return <PricingClient />;
}
