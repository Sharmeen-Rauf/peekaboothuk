import type { Metadata } from "next";
import ThankYouClient from "./ThankYouClient";

export const metadata: Metadata = {
  title: "Thank You for Contacting Us | Peek-A-Booth PK",
  description: "Thank you for reaching out to Peek-A-Booth PK! We’re excited to help make your event unforgettable with our premium photo booth across Pakistan.",
  alternates: {
    canonical: "https://peekaboothpk.com/thankyou",
  }
};

export default function ThankYouPage() {
  return <ThankYouClient />;
}
