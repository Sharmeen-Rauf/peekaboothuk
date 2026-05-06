import { createClient } from '@/lib/supabase/server';
import BookingCard from '@/components/portal/BookingCard';
import StatsCard from '@/components/admin/StatsCard';
import { 
  Calendar, 
  Wallet, 
  DollarSign, 
  AlertCircle 
} from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

export const revalidate = 0; // Fresh entries always

export default async function PortalDashboard() {
  const supabase = await createClient();

  // Pull logged-in client bookings with pricing parameters
  const { data: bookings } = await supabase
    .from('bookings')
    .select(`
      *,
      payments(*),
      booking_services(*, service:services(*))
    `)
    .order('event_date', { ascending: true });

  const clientBookings = bookings ?? [];
  const upcomingBookings = clientBookings.filter((b) => b.status !== 'cancelled' && b.status !== 'completed');

  // Compute stats totals
  const totalInvoiced = clientBookings.reduce((sum, b) => {
    const payment = b.payments?.[0];
    return sum + (payment?.amount ?? 0);
  }, 0);

  const totalPaid = clientBookings.reduce((sum, b) => {
    const payment = b.payments?.[0];
    return sum + (payment?.paid ?? 0);
  }, 0);

  const remainingBalance = totalInvoiced - totalPaid;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
          Welcome back!
        </h1>
        <p className="mt-1.5 text-sm text-slate-500">
          Track upcoming photo booths, download service contracts, and process invoices.
        </p>
      </div>

      {/* Overview totals card row */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        <StatsCard
          title="Upcoming Setups"
          value={upcomingBookings.length}
          icon={Calendar}
          description="Pending photo booth events"
        />
        <StatsCard
          title="Total Paid"
          value={formatCurrency(totalPaid)}
          icon={DollarSign}
          description="Total amounts transferred"
        />
        <StatsCard
          title="Remaining Due"
          value={formatCurrency(remainingBalance)}
          icon={Wallet}
          description="Outstanding balances"
        />
      </div>

      {/* Booking list */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900 tracking-tight">
          My Active Bookings
        </h2>

        {clientBookings.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-200 bg-white p-12 text-center text-slate-400">
            <AlertCircle className="mx-auto h-10 w-10 text-slate-300" />
            <h3 className="mt-4 font-bold text-slate-700">No active bookings</h3>
            <p className="mt-1 text-sm text-slate-500">You do not have any active photo booth reservations on file.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {clientBookings.map((booking) => (
              <BookingCard key={booking.id} booking={booking} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
