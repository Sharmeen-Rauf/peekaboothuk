import FaqsClient from "./FaqsClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Photo Booth FAQs | Common Questions | Peek-A-Booth PK",
  description: "Find answers to common photo booth rental questions in Pakistan. Learn about pricing, setup, what's included & how to book Peek-A-Booth PK for your event.",
  alternates: {
    canonical: "https://peekaboothpk.com/faqs"
  }
};

export default function FaqsPage() {
  return <FaqsClient />;
}
