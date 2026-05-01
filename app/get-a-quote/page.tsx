import type { Metadata } from "next";
import QuoteClient from "./QuoteClient";

export const metadata: Metadata = {
  title: "Get a Free Photo Booth Quote in Pakistan | Peek-A-Booth PK",
  description: "Get a free photo booth rental quote in Pakistan. Share your event details and receive a custom package within 24 hours. Available in all major cities.",
  alternates: {
    canonical: "https://peekaboothpk.com/get-a-quote",
  }
};

export default function GetAQuotePage() {
  return <QuoteClient />;
}
