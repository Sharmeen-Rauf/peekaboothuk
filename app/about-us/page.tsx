import type { Metadata } from "next";
import AboutClient from "./AboutClient";

export const metadata: Metadata = {
  title: "About Peek-A-Booth PK | Pakistan's Top Photo Booth Company",
  description: "Discover Peek-A-Booth PK — Pakistan's top photo booth rental company. Premium setups for weddings, events & parties in Karachi, Lahore, Islamabad & Multan.",
  alternates: {
    canonical: "https://peekaboothpk.com/about-us",
  }
};

export default function AboutUsPage() {
  return <AboutClient />;
}
