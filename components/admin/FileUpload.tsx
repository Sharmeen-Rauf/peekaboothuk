'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { uploadBookingFile } from '@/app/actions/files';
import { toast } from 'react-hot-toast';
import { UploadCloud, Loader2, Paperclip } from 'lucide-react';
import type { FileType } from '@/types/database';

export default function FileUpload({ 
  bookingId, 
  onSuccess 
}: { 
  bookingId: string; 
  onSuccess: () => void; 
}) {
  const [loading, setLoading] = useState(false);
  const [fileType, setFileType] = useState<FileType>('contract');
  const supabase = createClient();

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;
      const storagePath = `bookings/${bookingId}/${fileName}`;

      // 1. Upload to Supabase Storage Bucket ('booking-files')
      const { error: uploadError } = await supabase.storage
        .from('booking-files')
        .upload(storagePath, file);

      if (uploadError) {
        toast.error(`Storage error: ${uploadError.message}`);
        return;
      }

      // 2. Generate Public/Signed URL
      const { data: { publicUrl } } = supabase.storage
        .from('booking-files')
        .getPublicUrl(storagePath);

      // 3. Register file inside the database
      const { error: dbError } = await uploadBookingFile(
        bookingId,
        publicUrl,
        file.name,
        file.size,
        file.type,
        storagePath,
        fileType
      );

      if (dbError) {
        toast.error(dbError);
        return;
      }

      toast.success('File uploaded successfully!');
      onSuccess();
    } catch {
      toast.error('An unexpected error occurred during upload');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4 rounded-xl border border-slate-100 bg-slate-50 p-5">
      <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
        Upload Contracts or Photos
      </h3>

      <div className="flex gap-4 items-center">
        <label className="text-xs font-semibold text-slate-500 uppercase">
          Category:
        </label>
        <div className="flex gap-2">
          {(['contract', 'image', 'invoice', 'other'] as FileType[]).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setFileType(type)}
              className={`rounded px-2.5 py-1 text-xs font-semibold border capitalize transition-all ${
                fileType === type
                  ? 'bg-violet-600 border-violet-600 text-white'
                  : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <label className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-white hover:bg-slate-50/50 cursor-pointer p-6 transition-all">
        {loading ? (
          <div className="text-center space-y-2">
            <Loader2 className="mx-auto h-8 w-8 animate-spin text-violet-600" />
            <p className="text-sm font-medium text-slate-600">Uploading to server...</p>
          </div>
        ) : (
          <div className="text-center space-y-2">
            <UploadCloud className="mx-auto h-10 w-10 text-slate-400" />
            <p className="text-sm font-semibold text-slate-700">Click to select files</p>
            <p className="text-xs text-slate-500">PDF, JPG, PNG, DOCX up to 10MB</p>
          </div>
        )}
        <input
          type="file"
          disabled={loading}
          onChange={handleUpload}
          className="hidden"
          accept=".pdf,.png,.jpg,.jpeg,.doc,.docx"
        />
      </label>
    </div>
  );
}
