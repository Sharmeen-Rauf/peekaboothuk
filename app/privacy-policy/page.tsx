import type { Metadata } from "next";
import PrivacyClient from "./PrivacyClient";

export const metadata: Metadata = {
  title: "Privacy Policy | Peek-A-Booth PK Pakistan",
  description: "Read Peek-A-Booth PK's privacy policy. Learn how we collect, use and protect your personal data when booking photo booth rental services in Pakistan.",
  alternates: {
    canonical: "https://peekaboothpk.com/privacy-policy",
  }
};

export default function PrivacyPage() {
  return <PrivacyClient />;
}
