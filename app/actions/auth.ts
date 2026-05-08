'use server';

import { createAdminClient } from '@/lib/supabase/admin';
import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import type { ApiResponse } from '@/types/database';

export async function clientPortalLogin(
  email: string,
  orderId: string
): Promise<ApiResponse<{ success: boolean; redirectUrl: string }>> {
  try {
    const supabase = await createClient();
    const admin = createAdminClient();

    // 1. Verify if a booking exists with this short_id and client email
    const { data: booking, error: bookingError } = await admin
      .from('bookings')
      .select(`
        id,
        short_id,
        client:clients!inner(email, user_id)
      `)
      .eq('short_id', orderId.toUpperCase())
      .single();

    // We do a manual email check to be safe due to inner join quirks sometimes
    const clientEmail = (booking?.client as any)?.email;

    if (bookingError || !booking || !clientEmail || clientEmail.toLowerCase() !== email.toLowerCase()) {
      return { data: null, error: 'Invalid Email or Order ID' };
    }

    let userId = (booking.client as any).user_id;

    // 2. If client has no user_id, create a Supabase Auth User for them
    if (!userId) {
      // Generate a highly secure random password they will never need to know
      const secureRandomPassword = 'PAB-' + Math.random().toString(36).substring(2) + Math.random().toString(36).substring(2) + '!';
      
      const { data: newUser, error: createError } = await admin.auth.admin.createUser({
        email: email,
        password: secureRandomPassword,
        email_confirm: true, // Auto-confirm for clients
      });

      if (createError) {
        return { data: null, error: 'Failed to initialize client account' };
      }

      userId = newUser.user.id;

      // Update users table role
      await admin.from('users').insert({
        id: userId,
        role: 'client',
        full_name: 'Client',
      });

      // Link client record
      await admin.from('clients')
        .update({ user_id: userId })
        .eq('email', email);
    }

    // 3. To log them in programmatically without their password,
    // we reset their password to a new temporary one via Admin API,
    // and then sign them in with it.
    const tempPassword = 'PAB-' + Math.random().toString(36).substring(2, 15) + 'X!';
    
    const { error: updateError } = await admin.auth.admin.updateUserById(userId, {
      password: tempPassword
    });

    if (updateError) {
      return { data: null, error: 'Failed to generate session token' };
    }

    // 4. Sign in with the temporary password
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: email,
      password: tempPassword,
    });

    if (signInError) {
      return { data: null, error: 'Failed to authenticate session' };
    }

    revalidatePath('/portal');
    
    // Redirect directly to their booking details
    return { data: { success: true, redirectUrl: `/portal/bookings/${booking.id}` }, error: null };

  } catch (err) {
    console.error("Portal Login Error:", err);
    return { data: null, error: 'An unexpected error occurred' };
  }
}
