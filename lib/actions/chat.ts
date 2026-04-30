"use server";

import { getBookings } from "./booking"; // Optional: could show stats if admin, but this is for public

const KNOWLEDGE_BASE = {
  booths: [
    { name: "Open Air Photo Booth", price: "Starting from PKR 35,000", features: "Studio quality, instant prints, sleek concept." },
    { name: "360 Video Booth", price: "Starting from PKR 45,000", features: "Viral slow-motion video, 360-degree rotation." },
    { name: "Vogue Magazine Box", price: "Starting from PKR 75,000", features: "Premium celebrity experience, life-size magazine cover." },
    { name: "Digital Photo Booth", price: "Starting from PKR 25,000", features: "Social media focused, GIFs, Boomerangs, instant digital delivery." }
  ],
  locations: ["Karachi", "Lahore", "Islamabad", "Multan"],
  faqs: [
    { q: "How to book?", a: "You can book by filling the 'Get a Quote' form on our website or messaging us on WhatsApp at +92 326 0760786." },
    { q: "Setup time?", a: "We arrive 60-90 minutes before the event for setup. We handle everything!" },
    { q: "Is there an attendant?", a: "Yes, every rental includes a professional attendant to help your guests." },
    { q: "Do guests get prints?", a: "Yes, Open Air and Vogue booths include instant prints. Digital booth is for instant digital sharing." },
    { q: "Payment methods?", a: "We accept Bank Transfer, Easypaisa, JazzCash, and Cash." }
  ],
  contact: {
    whatsapp: "+92 326 0760786",
    email: "info@peekaboothpk.com",
    office: "Serving Karachi, Lahore, Islamabad & Multan"
  }
};

export async function getChatResponse(message: string) {
  const input = message.toLowerCase();

  // 1. Check for specific keywords
  if (input.includes("price") || input.includes("cost") || input.includes("rate") || input.includes("how much")) {
    return "Our pricing starts from PKR 25,000 for the Digital Booth up to PKR 75,000 for the Vogue Box. Prices vary by city and duration. You can get an instant custom quote on our 'Get a Quote' page!";
  }

  if (input.includes("booth") || input.includes("types") || input.includes("offer")) {
    return "We offer 4 premium booths: Open Air (Prints), 360 Video (Slow-mo), Vogue Box (Magazine Style), and Digital (GIFs/Social). Which one would you like to know more about?";
  }

  if (input.includes("city") || input.includes("where") || input.includes("location") || input.includes("karachi") || input.includes("lahore") || input.includes("islamabad") || input.includes("multan")) {
    return "We are based in Karachi, Lahore, Islamabad, and Multan. We can also travel to other cities upon request!";
  }

  if (input.includes("book") || input.includes("reserve") || input.includes("hire")) {
    return "Booking is easy! Just go to our 'Get a Quote' page, pick your date and booth, and we will send you a custom proposal within minutes.";
  }

  if (input.includes("whatsapp") || input.includes("contact") || input.includes("call") || input.includes("number")) {
    return "You can reach us on WhatsApp at +92 326 0760786 or email us at info@peekaboothpk.com. We are available 24/7 for inquiries!";
  }

  if (input.includes("print") || input.includes("photo")) {
    return "Our Open Air and Vogue booths provide high-quality instant physical prints. All booths provide digital galleries as well!";
  }

  // 2. Fallback to a smart default
  return "I'm Peekabooth AI. I can help with pricing, booking, and booth details. For example, try asking 'How much is a 360 booth?' or 'What cities do you serve?'. You can also chat with our team on WhatsApp for complex requests!";
}
