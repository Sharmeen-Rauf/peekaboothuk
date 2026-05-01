import type { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact Peek-A-Booth PK | Photo Booth Rentals Pakistan",
  description: "Contact Peek-A-Booth PK for photo booth rentals in Pakistan. Call +92 326 0760786 or email us. Serving Karachi, Lahore, Islamabad & Multan.",
  alternates: {
    canonical: "https://peekaboothpk.com/contact-us",
  }
};

export default function ContactUsPage() {
  return <ContactClient />;
}
