'use server';

import { createAdminClient } from '@/lib/supabase/admin';
import { revalidatePath } from 'next/cache';
import type { ApiResponse, PaymentMethod } from '@/types/database';

export interface AddPaymentInput {
  booking_id: string;
  amount_paid: number;
  method: PaymentMethod;
  notes?: string;
}

export async function addManualPayment(
  input: AddPaymentInput
): Promise<ApiResponse<null>> {
  try {
    const admin = createAdminClient();

    // Get existing payment record
    const { data: existing } = await admin
      .from('payments')
      .select('*')
      .eq('booking_id', input.booking_id)
      .single();

    if (!existing) {
      return { data: null, error: 'Payment record not found for this booking' };
    }

    const newPaid = (existing.paid ?? 0) + input.amount_paid;
    const newStatus = newPaid >= existing.amount ? 'paid' : 'partial';

    const { error } = await admin
      .from('payments')
      .update({
        paid: newPaid,
        status: newStatus,
        method: input.method,
        notes: input.notes ?? null,
        paid_at: new Date().toISOString(),
      })
      .eq('booking_id', input.booking_id);

    if (error) return { data: null, error: error.message };

    // Update booking status if fully paid
    if (newStatus === 'paid') {
      await admin
        .from('bookings')
        .update({ status: 'confirmed' })
        .eq('id', input.booking_id);
    }

    await admin.from('activity_log').insert({
      action: `Manual payment of PKR ${input.amount_paid} added via ${input.method}`,
      entity_type: 'payment',
      entity_id: existing.id,
      metadata: { booking_id: input.booking_id },
    });

    revalidatePath(`/admin/bookings/${input.booking_id}`);
    revalidatePath('/admin/payments');

    return { data: null, error: null };
  } catch {
    return { data: null, error: 'Failed to add payment' };
  }
}

export async function getPayments(bookingId?: string) {
  const admin = createAdminClient();

  let query = admin
    .from('payments')
    .select(`
      *,
      booking:bookings(id, event_type, event_date, client:clients(name, email))
    `)
    .order('created_at', { ascending: false });

  if (bookingId) {
    query = query.eq('booking_id', bookingId);
  }

  const { data, error } = await query;
  return { data, error: error?.message };
}
