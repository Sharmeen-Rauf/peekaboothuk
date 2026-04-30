import prisma from "@/lib/prisma";
import CalendarClient from "./CalendarClient";

export default async function AdminCalendarPage() {
  const bookings = await prisma.booking.findMany({
    include: {
      client: true,
      booth: true,
    },
  });

  return <CalendarClient bookings={bookings} />;
}
