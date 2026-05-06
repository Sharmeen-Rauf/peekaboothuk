'use server';

import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { revalidatePath } from 'next/cache';
import type { ApiResponse } from '@/types/database';

export async function getClients() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from('clients')
    .select(`
      *,
      bookings:bookings(id, status, event_date)
    `)
    .order('name', { ascending: true });

  return { data, error: error?.message };
}

export async function updateClientProfile(
  clientId: string,
  data: {
    name: string;
    phone?: string;
    company?: string;
    notes?: string;
  }
): Promise<ApiResponse<null>> {
  try {
    const admin = createAdminClient();

    const { error } = await admin
      .from('clients')
      .update({
        name: data.name,
        phone: data.phone ?? null,
        company: data.company ?? null,
        notes: data.notes ?? null,
      })
      .eq('id', clientId);

    if (error) return { data: null, error: error.message };

    revalidatePath('/admin/clients');

    return { data: null, error: null };
  } catch {
    return { data: null, error: 'Failed to update client profile' };
  }
}
