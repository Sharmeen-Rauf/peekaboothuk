import { Metadata } from "next";
import LocationsClient from "./LocationsClient";

export const metadata: Metadata = {
  title: "Photo Booth Rental Locations in the UK",
  description: "Find Peek-A-Booth UK photo booth rentals near you. We serve London, Birmingham, Manchester, Leeds & other major areas across the UK. Book your event today!",
  keywords: ["photo booth rental uk", "photo booth cities uk", "photo booth near me uk", "london photo booth", "birmingham photo booth", "manchester photo booth"],
};

export default function LocationsPage() {
  return <LocationsClient />;
}
