'use server';

import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { revalidatePath } from 'next/cache';
import type { ApiResponse, FileType } from '@/types/database';

export async function uploadBookingFile(
  bookingId: string,
  fileUrl: string,
  fileName: string,
  fileSize: number,
  fileType: string,
  storagePath: string,
  type: FileType
): Promise<ApiResponse<null>> {
  try {
    const supabase = await createClient();
    const admin = createAdminClient();

    const { data: { user } } = await supabase.auth.getUser();

    const { error } = await admin.from('files').insert({
      booking_id: bookingId,
      uploaded_by: user?.id ?? null,
      file_url: fileUrl,
      file_name: fileName,
      file_size: fileSize,
      file_type: fileType,
      storage_path: storagePath,
      type,
    });

    if (error) return { data: null, error: error.message };

    // Activity log entry
    await admin.from('activity_log').insert({
      user_id: user?.id ?? null,
      action: `Uploaded ${type} file: ${fileName}`,
      entity_type: 'file',
      entity_id: bookingId,
    });

    revalidatePath(`/admin/bookings/${bookingId}`);
    revalidatePath(`/portal/bookings/${bookingId}`);

    return { data: null, error: null };
  } catch {
    return { data: null, error: 'Failed to upload booking file' };
  }
}

export async function deleteBookingFile(
  fileId: string,
  storagePath: string,
  bookingId: string
): Promise<ApiResponse<null>> {
  try {
    const supabase = await createClient();
    const admin = createAdminClient();

    const { data: { user } } = await supabase.auth.getUser();

    // 1. Delete from Supabase Storage
    const { error: storageError } = await supabase.storage
      .from('booking-files')
      .remove([storagePath]);

    if (storageError) {
      return { data: null, error: storageError.message };
    }

    // 2. Delete from database table
    const { error: dbError } = await admin
      .from('files')
      .delete()
      .eq('id', fileId);

    if (dbError) {
      return { data: null, error: dbError.message };
    }

    // Activity log entry
    await admin.from('activity_log').insert({
      user_id: user?.id ?? null,
      action: `Deleted file at path ${storagePath}`,
      entity_type: 'file',
      entity_id: bookingId,
    });

    revalidatePath(`/admin/bookings/${bookingId}`);
    revalidatePath(`/portal/bookings/${bookingId}`);

    return { data: null, error: null };
  } catch {
    return { data: null, error: 'Failed to delete file' };
  }
}

export async function getAllFiles(): Promise<ApiResponse<any[]>> {
  try {
    const admin = createAdminClient();
    
    // Join with bookings and users to get client context
    const { data, error } = await admin
      .from('files')
      .select('*, booking:bookings(id, short_id, event_type, client:users(name))')
      .order('created_at', { ascending: false });

    if (error) return { data: null, error: error.message };
    
    return { data, error: null };
  } catch {
    return { data: null, error: 'Failed to fetch files' };
  }
}
