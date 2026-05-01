import type { Metadata } from "next";
import PartyClient from "./PartyClient";

export const metadata: Metadata = {
  title: "Party Photo Booth Rental Pakistan | Private Parties & Events",
  description: "Elevate every event with Pakistan's best party photo booth rental. Custom props, boomerangs, GIFs & instant sharing for Eid gatherings, farewell parties & more.",
  alternates: {
    canonical: "https://peekaboothpk.com/party-photo-booth-rental",
  }
};

export default function PartyBoothPage() {
  return <PartyClient />;
}

