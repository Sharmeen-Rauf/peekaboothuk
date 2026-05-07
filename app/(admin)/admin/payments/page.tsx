import { getPayments } from '@/app/actions/payments';
import { 
  CreditCard, 
  DollarSign, 
  Calendar, 
  CheckCircle,
  AlertCircle 
} from 'lucide-react';
import { cn, formatCurrency, formatDate, getStatusColor } from '@/lib/utils';

export const revalidate = 0; // Fresh entries always

export default async function AdminPaymentsPage() {
  const { data: payments, error } = await getPayments();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
          Financial Ledger
        </h1>
        <p className="mt-1.5 text-sm text-slate-500">
          Monitor transactional history, Stripe processing logs, and unpaid balances.
        </p>
      </div>

      {/* Transaction Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <th className="px-6 py-3.5">Client</th>
                <th className="px-6 py-3.5">Linked Booking</th>
                <th className="px-6 py-3.5">Method</th>
                <th className="px-6 py-3.5">Invoiced Amount</th>
                <th className="px-6 py-3.5">Amount Paid</th>
                <th className="px-6 py-3.5">Outstanding Balance</th>
                <th className="px-6 py-3.5">Status</th>
                <th className="px-6 py-3.5 text-right">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
              {payments?.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-400">
                    No transactions captured.
                  </td>
                </tr>
              ) : (
                payments?.map((payment) => {
                  const booking = payment.booking;
                  const client = booking?.client;

                  return (
                    <tr key={payment.id} className="hover:bg-slate-50/50 transition-colors">
                      {/* Client */}
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-semibold text-slate-900">{client?.name ?? 'N/A'}</p>
                          <p className="text-xs text-slate-500">{client?.email ?? 'N/A'}</p>
                        </div>
                      </td>

                      {/* Linked Booking */}
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-semibold text-slate-900 capitalize">{booking?.event_type ?? 'N/A'}</p>
                          <p className="text-xs text-slate-500">Event Date: {booking ? formatDate(booking.event_date) : 'N/A'}</p>
                        </div>
                      </td>

                      {/* Method */}
                      <td className="px-6 py-4">
                        <span className="rounded-md border border-slate-200 px-2.5 py-1 text-xs font-semibold uppercase text-slate-600 bg-white">
                          {payment.method.replace('_', ' ')}
                        </span>
                      </td>

                      {/* Total invoice */}
                      <td className="px-6 py-4">
                        <span className="font-semibold text-slate-900">
                          {formatCurrency(payment.amount)}
                        </span>
                      </td>

                      {/* Paid */}
                      <td className="px-6 py-4">
                        <span className="font-semibold text-emerald-600">
                          {formatCurrency(payment.paid)}
                        </span>
                      </td>

                      {/* Balance */}
                      <td className="px-6 py-4">
                        <span className={cn("font-bold", payment.remaining > 0 ? "text-violet-700" : "text-slate-400")}>
                          {formatCurrency(payment.remaining)}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="px-6 py-4">
                        <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold border capitalize", getStatusColor(payment.status))}>
                          {payment.status}
                        </span>
                      </td>

                      {/* Date */}
                      <td className="px-6 py-4 text-right">
                        <div className="space-y-0.5">
                          <p className="font-medium text-slate-900">{formatDate(payment.created_at)}</p>
                          {payment.paid_at && (
                            <p className="text-[10px] text-slate-400">Cleared: {formatDate(payment.paid_at)}</p>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
