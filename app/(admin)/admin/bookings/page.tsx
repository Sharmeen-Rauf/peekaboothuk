import { getBookings } from '@/app/actions/bookings';
import BookingsTable from '@/components/admin/BookingsTable';

export const revalidate = 0; // Fresh entries always

export default async function BookingsPage() {
  const { data: bookings } = await getBookings();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
          Booking Orders
        </h1>
        <p className="mt-1.5 text-sm text-slate-500">
          Review, approve, and track client photo booth rental orders.
        </p>
      </div>

      <BookingsTable initialBookings={bookings ?? []} />
    </div>
  );
}
