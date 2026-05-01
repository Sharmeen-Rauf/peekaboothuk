import type { Metadata } from "next";
import WeddingsClient from "./WeddingsClient";

export const metadata: Metadata = {
  title: "Wedding Photo Booth Rental Pakistan | Shaadi, Mehndi & Barat",
  description: "Add magic with our wedding photo booth rental. Perfect for Mehndi, Baraat & Walima nights. Instant prints, custom overlays & sharing. Book now!",
  alternates: {
    canonical: "https://peekaboothpk.com/wedding-photo-booth-rental",
  }
};

export default function WeddingsPage() {
  return <WeddingsClient />;
}

