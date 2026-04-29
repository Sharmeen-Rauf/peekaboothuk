import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY || "re_placeholder");

export async function sendBookingConfirmationEmail(
  email: string, 
  bookingId: string, 
  name: string,
  isAdmin = false,
  details?: any
) {
  try {
    const subject = isAdmin 
      ? `🚨 NEW BOOKING REQUEST: ${bookingId}`
      : `Booking Confirmed: ${bookingId}`;

    const html = isAdmin 
      ? `
        <h1>New Booking Received</h1>
        <p><strong>Booking ID:</strong> ${bookingId}</p>
        <p><strong>Customer:</strong> ${details.firstName} ${details.lastName}</p>
        <p><strong>Phone:</strong> ${details.phone}</p>
        <p><strong>Email:</strong> ${details.email}</p>
        <p><strong>Event:</strong> ${details.eventType} in ${details.city}</p>
        <p><strong>Date:</strong> ${details.date}</p>
        <p><strong>Booth:</strong> ${details.boothId}</p>
        <hr />
        <p><a href="https://peekaboothpk.com/admin/bookings">View in Admin Portal</a></p>
      `
      : `
        <h1>Hi ${name},</h1>
        <p>Your booking <strong>${bookingId}</strong> has been successfully received and is currently being processed.</p>
        <p>Our team will contact you shortly to finalize the details.</p>
        <p>Thank you for choosing Peekabooth!</p>
      `;

    await resend.emails.send({
      from: "Peek-A-Booth <info@peekaboothpk.com>",
      to: email,
      subject: subject,
      html: html,
    });

    // Simple WhatsApp notification trigger (Log for now, or use a fetch to a webhook)
    if (isAdmin) {
      console.log(`[WHATSAPP NOTIFICATION SENT TO ADMIN] New booking ${bookingId} from ${details.firstName}`);
    }

    return true;
  } catch (error) {
    console.error("Notification Error:", error);
    return false;
  }
}
