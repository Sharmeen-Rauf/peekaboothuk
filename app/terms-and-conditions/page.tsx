import type { Metadata } from "next";
import TermsClient from "./TermsClient";

export const metadata: Metadata = {
  title: "Terms & Conditions | Peek-A-Booth PK Pakistan",
  description: "Review the terms and conditions for booking photo booth rentals with Peek-A-Booth PK in Pakistan. Understand our booking, payment & cancellation policies.",
  alternates: {
    canonical: "https://peekaboothpk.com/terms-and-conditions",
  }
};

export default function TermsPage() {
  return <TermsClient />;
}
