import type { Metadata } from "next";
import PhotoBoothsClient from "./PhotoBoothsClient";

export const metadata: Metadata = {
  title: "Photo Booths in Pakistan | All Booth Types | Peek-A-Booth PK",
  description:
    "Explore all photo booth types available in Pakistan - Open Air, 360, Vogue Magazine, and Digital booths. Premium setups, instant prints & digital sharing. Book yours today!",
};

export default function PhotoBoothsPage() {
  return <PhotoBoothsClient />;
}
