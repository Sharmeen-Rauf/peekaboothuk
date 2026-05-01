import { Metadata } from "next";
import LocationsClient from "./LocationsClient";

export const metadata: Metadata = {
  title: "Photo Booth Rental Locations in Pakistan | Peek-A-Booth PK",
  description: "Peek-A-Booth PK provides premium photo booth rentals across Pakistan. Find our services in Karachi, Lahore, Islamabad & Multan. Book your city's photo booth today!",
  keywords: ["photo booth rental pakistan", "photo booth cities pakistan", "photo booth near me pakistan", "karachi photo booth", "lahore photo booth"],
};

export default function LocationsPage() {
  return <LocationsClient />;
}
