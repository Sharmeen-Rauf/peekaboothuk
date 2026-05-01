import type { Metadata } from "next";
import DigitalClient from "./DigitalClient";

export const metadata: Metadata = {
  title: "Digital Photo Booth Rental Pakistan | GIFs & Boomerangs",
  description: "Book a digital photo booth rental in Pakistan. GIFs, boomerangs, instant sharing for birthdays, weddings & corporate events. Available in major cities. ",
  alternates: {
    canonical: "https://peekaboothpk.com/digital-photo-booth-rental",
  }
};

export default function DigitalBoothPage() {
  return <DigitalClient />;
}

