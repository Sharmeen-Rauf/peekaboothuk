import type { Metadata } from "next";
import ThankYouClient from "./ThankYouClient";

export const metadata: Metadata = {
  title: "Thank You for Contacting Us | Peek-A-Booth PK",
  description: "Thank you for reaching out to Peek-A-Booth PK! We’re excited to help make your event unforgettable with our premium photo booth across Pakistan.",
  alternates: {
    canonical: "https://peekaboothpk.com/thankyou",
  }
};

import { Suspense } from "react";

export default function ThankYouPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black" />}>
      <ThankYouClient />
    </Suspense>
  );
}
