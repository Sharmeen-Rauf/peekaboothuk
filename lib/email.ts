import { Resend } from 'resend';

// Initialize Resend with API key from environment variables.
// If RESEND_API_KEY is not set, we will mock the email sending.
const resendApiKey = process.env.RESEND_API_KEY;
const resend = resendApiKey ? new Resend(resendApiKey) : null;

interface EmailPayload {
  to: string;
  subject: string;
  html: string;
}

export async function sendEmail({ to, subject, html }: EmailPayload) {
  if (!resend) {
    console.log("---------------------------------------------------------");
    console.log("Mock Email Sent (No RESEND_API_KEY found in .env)");
    console.log(`To: ${to}`);
    console.log(`Subject: ${subject}`);
    console.log("---------------------------------------------------------");
    return { success: true, mocked: true };
  }

  try {
    const { data, error } = await resend.emails.send({
      from: 'Peek-A-Booth <hello@peekaboothpk.com>', // Update this verified domain later
      to: [to],
      subject: subject,
      html: html,
    });

    if (error) {
      console.error("Resend API Error:", error);
      return { success: false, error: error.message };
    }

    return { success: true, data };
  } catch (err: any) {
    console.error("Email Sending Failed:", err);
    return { success: false, error: err.message };
  }
}

export async function sendOrderConfirmationEmail(clientEmail: string, clientName: string, orderId: string) {
  const portalLink = `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/portal/login`;
  
  const htmlContent = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
      <h2 style="color: #d11275; text-align: center;">Booking Confirmed! 🎉</h2>
      <p>Hi ${clientName},</p>
      <p>Great news! Your booking with Peek-A-Booth has been officially confirmed by our team.</p>
      
      <div style="background-color: #f9f9f9; padding: 15px; border-radius: 8px; margin: 20px 0; text-align: center;">
        <p style="margin: 0; color: #666; font-size: 14px;">Your Order ID</p>
        <h1 style="margin: 5px 0 0 0; color: #111; font-size: 28px; letter-spacing: 2px;">${orderId}</h1>
      </div>

      <p>You can now log into your personalized Client Dashboard to view your invoice, sign your contract, and manage your event details.</p>
      
      <div style="text-align: center; margin: 30px 0;">
        <a href="${portalLink}" style="background-color: #d11275; color: white; padding: 14px 28px; text-decoration: none; border-radius: 5px; font-weight: bold; font-size: 16px;">
          Access Client Portal
        </a>
      </div>

      <p style="color: #666; font-size: 14px;">
        <strong>How to log in:</strong> Simply use your email address (<strong>${clientEmail}</strong>) and your Order ID (<strong>${orderId}</strong>). No password required!
      </p>

      <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;" />
      <p style="color: #999; font-size: 12px; text-align: center;">
        Peek-A-Booth PK | Making Memories Unforgettable<br/>
        <a href="https://peekaboothpk.com" style="color: #d11275;">peekaboothpk.com</a>
      </p>
    </div>
  `;

  return sendEmail({
    to: clientEmail,
    subject: `Your Peek-A-Booth Booking is Confirmed! (Order ${orderId})`,
    html: htmlContent
  });
}
