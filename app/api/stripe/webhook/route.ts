import { NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { createAdminClient } from '@/lib/supabase/admin';

export async function POST(request: Request) {
  const body = await request.text();
  const signature = request.headers.get('stripe-signature') || '';

  let event;
  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err: any) {
    return NextResponse.json({ error: `Webhook signature verification failed: ${err.message}` }, { status: 400 });
  }

  const admin = createAdminClient();

  // Handle successful transaction webhook!
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    const bookingId = session.metadata?.bookingId;
    const paymentId = session.metadata?.paymentId;

    if (bookingId && paymentId) {
      try {
        // 1. Load corresponding payments record to increment
        const { data: payment } = await admin
          .from('payments')
          .select('*')
          .eq('id', paymentId)
          .single();

        if (payment) {
          const totalInvoiced = payment.amount;
          const currentPaid = payment.paid || 0;
          const stripePaidAmount = session.amount_total ? session.amount_total / 100 : 0; // convert cents/paisa back

          const newPaidTotal = currentPaid + stripePaidAmount;
          const newStatus = newPaidTotal >= totalInvoiced ? 'paid' : 'partial';

          // 2. Update payment transactions logs
          await admin
            .from('payments')
            .update({
              paid: newPaidTotal,
              status: newStatus,
              method: 'stripe',
              stripe_payment_intent_id: typeof session.payment_intent === 'string' ? session.payment_intent : null,
              paid_at: new Date().toISOString(),
              notes: `Stripe checkout session successful. Session ID: ${session.id}`,
            })
            .eq('id', paymentId);

          // 3. Confirm booking automatically if fully paid
          if (newStatus === 'paid') {
            await admin
              .from('bookings')
              .update({ status: 'confirmed' })
              .eq('id', bookingId);
          }

          // 4. Register actions inside activity feed
          await admin.from('activity_log').insert({
            action: `Stripe online payment of PKR ${stripePaidAmount} processed successfully.`,
            entity_type: 'payment',
            entity_id: paymentId,
            metadata: { booking_id: bookingId, stripe_session_id: session.id },
          });
        }
      } catch (err: any) {
        return NextResponse.json({ error: `Database update failure: ${err.message}` }, { status: 500 });
      }
    }
  }

  return NextResponse.json({ received: true });
}
