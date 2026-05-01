import { Metadata } from "next";
import LocationsClient from "./LocationsClient";

export const metadata: Metadata = {
  title: "Photo Booth Rental Locations in Pakistan",
  description: "Find Peek-A-Booth PK photo booth rentals near you. We serve Karachi, Lahore, Islamabad, Multan & other major cities across Pakistan. Book your event today!",
  keywords: ["photo booth rental pakistan", "photo booth cities pakistan", "photo booth near me pakistan", "karachi photo booth", "lahore photo booth"],
};

export default function LocationsPage() {
  return <LocationsClient />;
}
