'use server';

import { createAdminClient } from '@/lib/supabase/admin';
import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import type { BookingStatus, ApiResponse } from '@/types/database';
import { sendOrderConfirmationEmail } from '@/lib/email';

export interface CreateBookingInput {
  client_name: string;
  client_email: string;
  client_phone: string;
  event_type: string;
  event_date: string;
  event_time?: string;
  venue?: string;
  hours: number;
  notes?: string;
  service_ids: string[];
}

export async function createBooking(
  input: CreateBookingInput
): Promise<ApiResponse<{ booking_id: string; short_id?: string; checkout_url?: string }>> {
  try {
    const supabase = await createClient();
    const admin = createAdminClient();

    const { data: { user } } = await supabase.auth.getUser();

    // Upsert client
    let { data: client, error: clientError } = await admin
      .from('clients')
      .upsert(
        {
          name: input.client_name,
          email: input.client_email,
          phone: input.client_phone,
          user_id: user?.id ?? null,
        },
        { onConflict: 'email' }
      )
      .select()
      .single();

    if (clientError || !client) {
      return { data: null, error: clientError?.message || 'Failed to create client' };
    }

    // Fetch selected services
    const { data: services } = await admin
      .from('services')
      .select('id, price')
      .in('id', input.service_ids);

    const totalAmount = services?.reduce((sum, s) => sum + s.price, 0) ?? 0;

    const shortId = 'ORD-' + Math.random().toString(36).substring(2, 8).toUpperCase();

    // Create booking
    const { data: booking, error: bookingError } = await admin
      .from('bookings')
      .insert({
        client_id: client.id,
        user_id: user?.id ?? null,
        event_type: input.event_type,
        event_date: input.event_date,
        event_time: input.event_time ?? null,
        venue: input.venue ?? null,
        hours: input.hours,
        notes: input.notes ?? null,
        status: 'pending',
        short_id: shortId,
      })
      .select()
      .single();

    if (bookingError || !booking) {
      return { data: null, error: bookingError?.message || 'Failed to create booking' };
    }

    // Create booking_services
    if (services && services.length > 0) {
      await admin.from('booking_services').insert(
        services.map((s) => ({
          booking_id: booking.id,
          service_id: s.id,
          quantity: 1,
          unit_price: s.price,
        }))
      );
    }

    // Create payment record
    await admin.from('payments').insert({
      booking_id: booking.id,
      amount: totalAmount,
      paid: 0,
      status: 'pending',
      method: 'stripe',
    });

    revalidatePath('/admin/bookings');
    revalidatePath('/portal/bookings');

    return { data: { booking_id: booking.id, short_id: shortId }, error: null };
  } catch (err) {
    return { data: null, error: 'An unexpected error occurred' };
  }
}

export async function getBookings(filters?: {
  status?: BookingStatus;
  clientId?: string;
  dateFrom?: string;
  dateTo?: string;
}) {
  const supabase = await createClient();

  let query = supabase
    .from('bookings')
    .select(`
      *,
      client:clients(*),
      payments(*),
      booking_services(*, service:services(*))
    `)
    .order('event_date', { ascending: false });

  if (filters?.status) {
    query = query.eq('status', filters.status);
  }
  if (filters?.clientId) {
    query = query.eq('client_id', filters.clientId);
  }
  if (filters?.dateFrom) {
    query = query.gte('event_date', filters.dateFrom);
  }
  if (filters?.dateTo) {
    query = query.lte('event_date', filters.dateTo);
  }

  const { data, error } = await query;
  return { data, error: error?.message };
}

export async function getBookingById(id: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from('bookings')
    .select(`
      *,
      client:clients(*),
      payments(*),
      booking_services(*, service:services(*)),
      files(*)
    `)
    .eq('id', id)
    .single();

  return { data, error: error?.message };
}

export async function updateBookingStatus(
  bookingId: string,
  status: BookingStatus
): Promise<ApiResponse<null>> {
  try {
    const admin = createAdminClient();

    const { error } = await admin
      .from('bookings')
      .update({ status })
      .eq('id', bookingId);

    if (error) return { data: null, error: error.message };

    // Send email if confirmed
    if (status === 'confirmed') {
      const { data: bookingData } = await admin
        .from('bookings')
        .select(`
          short_id,
          client:clients(email, name)
        `)
        .eq('id', bookingId)
        .single();
      
      if (bookingData && bookingData.client && bookingData.short_id) {
        // Suppress errors so it doesn't break status update if email fails
        await sendOrderConfirmationEmail(
          (bookingData.client as any).email,
          (bookingData.client as any).name,
          bookingData.short_id
        ).catch(console.error);
      }
    }

    // Log activity
    await admin.from('activity_log').insert({
      action: `Booking status updated to ${status}`,
      entity_type: 'booking',
      entity_id: bookingId,
    });

    revalidatePath('/admin/bookings');
    revalidatePath(`/admin/bookings/${bookingId}`);
    revalidatePath('/portal/bookings');

    return { data: null, error: null };
  } catch (err) {
    return { data: null, error: 'Failed to update status' };
  }
}

export async function updateAdminNotes(
  bookingId: string,
  notes: string
): Promise<ApiResponse<null>> {
  try {
    const admin = createAdminClient();
    const { error } = await admin
      .from('bookings')
      .update({ admin_notes: notes })
      .eq('id', bookingId);
    
    if (error) return { data: null, error: error.message };
    revalidatePath(`/admin/bookings/${bookingId}`);
    return { data: null, error: null };
  } catch {
    return { data: null, error: 'Failed to update admin notes' };
  }
}

export async function updateAttendant(
  bookingId: string,
  attendant: string
): Promise<ApiResponse<null>> {
  try {
    const admin = createAdminClient();
    const { error } = await admin
      .from('bookings')
      .update({ attendant_name: attendant })
      .eq('id', bookingId);
    
    if (error) return { data: null, error: error.message };
    revalidatePath(`/admin/bookings/${bookingId}`);
    revalidatePath(`/portal/bookings/${bookingId}`);
    return { data: null, error: null };
  } catch {
    return { data: null, error: 'Failed to update attendant' };
  }
}

export async function getDashboardStats() {
  const admin = createAdminClient();

  const [bookingsResult, paymentsResult, clientsResult] = await Promise.all([
    admin.from('bookings').select('status'),
    admin.from('payments').select('amount, paid, status'),
    admin.from('clients').select('id, created_at'),
  ]);

  const bookings = bookingsResult.data ?? [];
  const payments = paymentsResult.data ?? [];
  const clients = clientsResult.data ?? [];

  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  return {
    totalBookings: bookings.length,
    confirmedBookings: bookings.filter((b) => b.status === 'confirmed').length,
    pendingBookings: bookings.filter((b) => b.status === 'pending').length,
    completedBookings: bookings.filter((b) => b.status === 'completed').length,
    totalRevenue: payments.reduce((sum, p) => sum + (p.paid ?? 0), 0),
    pendingPayments: payments
      .filter((p) => p.status !== 'paid')
      .reduce((sum, p) => sum + (p.amount - p.paid), 0),
    newClients: clients.filter(
      (c) => new Date(c.created_at) > thirtyDaysAgo
    ).length,
    totalClients: clients.length,
  };
}
