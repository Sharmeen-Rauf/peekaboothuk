import type { Metadata } from "next";
import EventsClient from "./EventsClient";

export const metadata: Metadata = {
  title: "Photo Booth for Every Event in Pakistan | Peek-A-Booth PK",
  description: "Premium photo booth experiences for Pakistani events — weddings, mehndi nights, birthdays, corporate activations & parties. Book for your event now!",
  alternates: {
    canonical: "https://peekaboothpk.com/events",
  }
};

export default function EventsPage() {
  return <EventsClient />;
}
