'use server';

import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { revalidatePath } from 'next/cache';
import type { ApiResponse } from '@/types/database';

export async function getNotifications() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from('notifications')
    .select('*')
    .order('created_at', { ascending: false });

  return { data, error: error?.message };
}

export async function markNotificationAsRead(id: string): Promise<ApiResponse<null>> {
  try {
    const supabase = await createClient();

    const { error } = await supabase
      .from('notifications')
      .update({ read: true })
      .eq('id', id);

    if (error) return { data: null, error: error.message };

    revalidatePath('/admin');
    revalidatePath('/portal');

    return { data: null, error: null };
  } catch {
    return { data: null, error: 'Failed to mark notification as read' };
  }
}

export async function markAllNotificationsAsRead(): Promise<ApiResponse<null>> {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return { data: null, error: 'Unauthenticated' };

    const { error } = await supabase
      .from('notifications')
      .update({ read: true })
      .eq('user_id', user.id);

    if (error) return { data: null, error: error.message };

    revalidatePath('/admin');
    revalidatePath('/portal');

    return { data: null, error: null };
  } catch {
    return { data: null, error: 'Failed to mark notifications as read' };
  }
}

export async function createNotification(
  userId: string,
  title: string,
  message: string,
  type: 'booking' | 'payment' | 'status' | 'file' | 'general',
  relatedId?: string
): Promise<ApiResponse<null>> {
  try {
    const admin = createAdminClient();

    const { error } = await admin.from('notifications').insert({
      user_id: userId,
      title,
      message,
      type,
      related_id: relatedId ?? null,
    });

    if (error) return { data: null, error: error.message };

    return { data: null, error: null };
  } catch {
    return { data: null, error: 'Failed to create notification' };
  }
}
