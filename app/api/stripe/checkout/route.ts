import { NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { createAdminClient } from '@/lib/supabase/admin';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const bookingId = formData.get('bookingId') as string;

    if (!bookingId) {
      return NextResponse.json({ error: 'Missing booking ID' }, { status: 400 });
    }

    const admin = createAdminClient();

    // 1. Fetch booking & corresponding payments remaining balance
    const { data: booking, error: bookingError } = await admin
      .from('bookings')
      .select(`
        *,
        client:clients(name, email),
        payments(*)
      `)
      .eq('id', bookingId)
      .single();

    if (bookingError || !booking) {
      return NextResponse.json({ error: 'Booking reservation not found' }, { status: 404 });
    }

    const payment = booking.payments?.[0];
    if (!payment || payment.remaining <= 0) {
      return NextResponse.json({ error: 'No outstanding balance due for this invoice' }, { status: 400 });
    }

    // Prepare domain URL for redirects
    const origin = request.headers.get('origin') || 'http://localhost:3000';

    // 2. Initialize Stripe Checkout Session for remaining balance due (convert to subunit cents)
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      customer_email: booking.client?.email,
      line_items: [
        {
          price_data: {
            currency: 'pkr',
            product_data: {
              name: `${booking.event_type} Photo Booth Rental`,
              description: `Invoice balance payment. Reference: ${booking.id}`,
            },
            unit_amount: Math.round(payment.remaining * 100), // convert to paisa
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${origin}/portal/bookings/${booking.id}?status=success`,
      cancel_url: `${origin}/portal/bookings/${booking.id}?status=cancel`,
      metadata: {
        bookingId: booking.id,
        paymentId: payment.id,
      },
    });

    if (!session.url) {
      return NextResponse.json({ error: 'Stripe session generation failed' }, { status: 500 });
    }

    // Redirect user to secure Stripe Checkout page!
    return NextResponse.redirect(session.url, { status: 303 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Internal Stripe redirect error' }, { status: 500 });
  }
}
