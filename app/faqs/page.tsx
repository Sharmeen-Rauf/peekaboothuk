import FaqsClient from "./FaqsClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQs | Photo Booth Rental Pakistan | Peek-A-Booth PK",
  description: "Got questions about photo booth rental in Pakistan? Find answers to all your questions about Peek-A-Booth PK's services, pricing, booking, and more. Read our FAQs today!",
  alternates: {
    canonical: "https://peekaboothpk.com/faqs/"
  }
};

export default function FaqsPage() {
  return <FaqsClient />;
}
