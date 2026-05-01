import type { Metadata } from "next";
import StudioClient from "./StudioClient";

export const metadata: Metadata = {
  title: "AI Photo Booth Studio | Smart Package Generator Pakistan",
  description: "Use Peek-A-Booth PK's AI Studio to design your perfect photo booth package. Generate custom setups, moodboards & 3D previews for your event in Pakistan.",
  alternates: {
    canonical: "https://peekaboothpk.com/ai-studio",
  }
};

export default function AIStudioPage() {
  return <StudioClient />;
}
