"use server";

import prisma from "@/lib/prisma";

export async function getBookedDates(boothId?: string): Promise<{ success: boolean; data: string[] }> {
  try {
    const whereClause: any = {
      status: {
        in: ["CONFIRMED", "COMPLETED"]
      }
    };

    if (boothId) {
      whereClause.boothId = boothId;
    }

    const bookings = await prisma.booking.findMany({
      where: whereClause,
      select: {
        date: true,
      }
    });

    // Map to YYYY-MM-DD string array
    const bookedDates = bookings.map(b => b.date.toISOString().split("T")[0]);
    
    // Deduplicate
    return { success: true, data: Array.from(new Set(bookedDates)) };
  } catch (error) {
    console.error("Availability Check Error:", error);
    return { success: false, data: [] };
  }
}
