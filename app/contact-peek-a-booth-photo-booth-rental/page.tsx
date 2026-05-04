import type { Metadata } from "next";
import ContactClient from "../contact-us/ContactClient";

export const metadata: Metadata = {
  title: "Contact Peek-A-Booth PK | Photo Booth Rentals Pakistan",
  description: "Contact Peek-A-Booth PK for photo booth rentals in Pakistan. Serving Karachi, Lahore, Islamabad & Multan.",
  alternates: {
    canonical: "https://peekaboothpk.com/contact-peek-a-booth-photo-booth-rental",
  }
};

export default function LongContactPage() {
  return <ContactClient />;
}
