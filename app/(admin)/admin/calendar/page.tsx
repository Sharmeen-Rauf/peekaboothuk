import { getBookings } from '@/app/actions/bookings';
import CalendarClient from '@/components/admin/CalendarClient';

export const revalidate = 0;

export default async function AdminCalendarPage() {
  const { data: bookings } = await getBookings();

  return (
    <div className="max-w-[1600px] mx-auto pb-20">
      <CalendarClient bookings={bookings ?? []} />
    </div>
  );
}
