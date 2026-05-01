import type { Metadata } from "next";
import GalleryClient from "./GalleryClient";

export const metadata: Metadata = {
  title: "Photo Booth Gallery | Real Events Across Pakistan",
  description:
    "Browse our photo booth gallery featuring real photos & 360 videos from weddings, birthdays & corporate events across all major cities in Pakistan.",
  alternates: {
    canonical: "https://peekaboothpk.com/gallery",
  }
};

export default function GalleryPage() {
  return <GalleryClient />;
}
