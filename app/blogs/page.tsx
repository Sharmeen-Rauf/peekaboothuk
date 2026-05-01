import type { Metadata } from "next";
import BlogsClient from "./BlogsClient";

export const metadata: Metadata = {
  title: "Photo Booth Blog | Event Tips & Trends in Pakistan",
  description: "Explore photo booth tips, event ideas & Pakistani wedding trends on the Peek-A-Booth PK blog. Expert guides for weddings, birthdays & corporate events.",
  alternates: {
    canonical: "https://peekaboothpk.com/blogs",
  }
};

export default function BlogsPage() {
  return <BlogsClient />;
}
