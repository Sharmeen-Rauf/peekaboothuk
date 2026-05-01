import type { Metadata } from "next";
import BirthdayClient from "./BirthdayClient";

export const metadata: Metadata = {
  title: "Birthday Photo Booth Rental Pakistan | Parties & Celebration",
  description: "Birthday photo booth rental in Pakistan—make your party unforgettable with custom themes, props, instant prints & 360 booths in Karachi, Lahore & more.",
  alternates: {
    canonical: "https://peekaboothpk.com/birthday-photo-booth-rental",
  }
};

export default function BirthdayBoothPage() {
  return <BirthdayClient />;
}

