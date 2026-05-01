import type { Metadata } from "next";
import LahoreClient from "./LahoreClient";

export const metadata: Metadata = {
  title: "Photo Booth Rental Lahore | #1 Photo Booth in Lahore | Peek-A-Booth PK",
  description: "Premium photo booth rental in Lahore for weddings, birthdays & corporate events. Open Air, 360, Vogue Magazine & Digital booths. Book your Lahore photo booth rental today!",
};

export default function LahorePage() {
  return <LahoreClient />;
}
