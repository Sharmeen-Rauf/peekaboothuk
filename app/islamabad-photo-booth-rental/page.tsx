import type { Metadata } from "next";
import IslamabadClient from "./IslamabadClient";

export const metadata: Metadata = {
  title: "Photo Booth Rental Islamabad | Premium Photo Booth in Islamabad | Peek-A-Booth PK",
  description: "Premium photo booth rental in Islamabad for weddings, corporate events & parties. Open Air, 360, Vogue & Digital booths. Serving all sectors of Islamabad. Book today!",
  alternates: {
    canonical: "https://peekaboothpk.com/photo-booth-rental-islamabad",
  }
};

export default function IslamabadPage() {
  return <IslamabadClient />;
}
