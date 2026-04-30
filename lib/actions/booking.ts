"use server";

import prisma from "@/lib/prisma";
import { calculatePrice } from "@/lib/pricing";
import { revalidatePath } from "next/cache";

import { sendBookingConfirmationEmail } from "@/lib/resend";

export async function getBookings() {
  try {
    const bookings = await prisma.booking.findMany({
      include: {
        client: true,
        booth: true
      },
      orderBy: {
        createdAt: "desc"
      }
    });
    return { success: true, data: bookings };
  } catch (error) {
    console.error("Fetch Bookings Error:", error);
    return { success: false, error: "Failed to fetch bookings" };
  }
}

export async function updateBookingStatus(id: string, status: string) {
  try {
    await prisma.booking.update({
      where: { bookingId: id },
      data: { status: status as any }
    });
    revalidatePath("/admin/bookings");
    revalidatePath("/admin");
    return { success: true };
  } catch (error) {
    console.error("Update Status Error:", error);
    return { success: false, error: "Failed to update status" };
  }
}

export async function deleteBooking(id: string) {
  try {
    await prisma.booking.delete({
      where: { bookingId: id }
    });
    revalidatePath("/admin/bookings");
    revalidatePath("/admin");
    return { success: true };
  } catch (error) {
    console.error("Delete Booking Error:", error);
    return { success: false, error: "Failed to delete booking" };
  }
}

export async function createBooking(formData: any): Promise<{ success: boolean; bookingId?: string; error?: string }> {
  try {
    const {
      firstName,
      lastName,
      email,
      phone,
      date,
      startTime,
      venue,
      notes,
      eventType,
      city,
      boothId,
      hours,
      addons
    } = formData;

    // Validate Date
    const bookingDate = date ? new Date(date) : new Date();
    if (isNaN(bookingDate.getTime())) {
      throw new Error("Invalid date provided");
    }

    // 1. Calculate Price on Server
    const pricing = calculatePrice({
      boothId: boothId || "air",
      hours: Number(hours) || 3,
      date: bookingDate,
      city: city || "LHE",
      addons: addons || []
    });

    // 2. Find or Create User (Client)
    let user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      user = await prisma.user.create({
        data: {
          email,
          name: `${firstName} ${lastName}`.trim() || "Guest",
          role: "CLIENT"
        }
      });
    }

    // 3. Create Booking
    const bookingCount = await prisma.booking.count();
    
    // Ensure the booth exists or use a fallback
    let booth = await prisma.booth.findUnique({ where: { id: boothId || "air" } });
    if (!booth) {
      booth = await prisma.booth.findFirst();
    }
    
    // If STILL no booth, create a default one so the booking doesn't fail
    if (!booth) {
      booth = await prisma.booth.create({
        data: {
          id: boothId || "air",
          name: "Default Booth",
          basePrice: 35000,
          baseHours: 3
        }
      });
    }

    const finalBoothId = booth.id;

    const booking = await prisma.booking.create({
      data: {
        bookingId: `BKG-${String(bookingCount + 1).padStart(3, "0")}`,
        status: "PENDING",
        eventType: eventType || "Other",
        city: city || "Lahore",
        date: bookingDate,
        startTime: startTime || "TBD",
        hours: Number(hours) || 3,
        venue: venue || "TBD",
        notes: notes || "",
        basePrice: pricing.basePrice,
        addonsPrice: pricing.addonsPrice,
        extraHoursPrice: pricing.extraHoursPrice,
        totalPrice: pricing.totalPrice,
        clientId: user.id,
        boothId: finalBoothId, 
      }
    });

    // 4. Send Notifications
    try {
      await sendBookingConfirmationEmail(email, booking.bookingId, `${firstName} ${lastName}`);
      await sendBookingConfirmationEmail(
        "peekaboothrentalweb1850@gmail.com", 
        booking.bookingId, 
        "Admin", 
        true,
        formData
      );
    } catch (notifError) {
      console.error("Notification Error (Continuing):", notifError);
    }

    revalidatePath("/admin/bookings");
    revalidatePath("/portal/dashboard");

    return { success: true, bookingId: booking.bookingId };
  } catch (error) {
    console.error("Booking Creation Error:", error);
    
    // Fallback: If database fails, still try to send emails and return success to proceed to Thank You page
    const fallbackId = `BKG-REQ-${Math.floor(Math.random() * 1000)}`;
    try {
      await sendBookingConfirmationEmail(formData.email, fallbackId, `${formData.firstName} ${formData.lastName}`);
      await sendBookingConfirmationEmail(
        "peekaboothrentalweb1850@gmail.com", 
        fallbackId, 
        "Admin", 
        true,
        formData
      );
    } catch (e) {
      console.error("Fallback Email Error:", e);
    }

    return { success: true, bookingId: fallbackId };
  }
}
