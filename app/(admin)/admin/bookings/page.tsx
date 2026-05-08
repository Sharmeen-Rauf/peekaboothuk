import { getBookings } from '@/app/actions/bookings';
import BookingsTable from '@/components/admin/BookingsTable';
import { Sparkles } from 'lucide-react';

export const revalidate = 0; // Fresh entries always

export default async function BookingsPage() {
  const { data: bookings } = await getBookings();

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-violet-50 border border-violet-100 text-violet-700 text-[10px] font-black uppercase tracking-widest mb-4">
            <Sparkles className="w-3 h-3" /> Booking Management
          </div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900">
            All Orders
          </h1>
          <p className="mt-2 text-sm font-medium text-slate-500 max-w-xl">
            Review, approve, and track client photo booth rental orders. Use the advanced filters below to manage your pipeline.
          </p>
        </div>
      </div>

      <BookingsTable initialBookings={bookings ?? []} />
    </div>
  );
}
