'use client';

import { useState } from 'react';
import { addManualPayment } from '@/app/actions/payments';
import { toast } from 'react-hot-toast';
import { Loader2, DollarSign } from 'lucide-react';
import type { PaymentMethod } from '@/types/database';

export default function PaymentForm({ 
  bookingId, 
  onSuccess 
}: { 
  bookingId: string; 
  onSuccess: () => void; 
}) {
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState<PaymentMethod>('cash');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }

    setLoading(true);
    try {
      const { error } = await addManualPayment({
        booking_id: bookingId,
        amount_paid: parsedAmount,
        method,
        notes,
      });

      if (error) {
        toast.error(error);
        return;
      }

      toast.success('Payment added successfully!');
      setAmount('');
      setNotes('');
      onSuccess();
    } catch {
      toast.error('Failed to add manual payment');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-slate-100 bg-slate-50 p-5">
      <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
        Add Manual Payment
      </h3>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase">
            Amount (PKR)
          </label>
          <div className="relative mt-1">
            <span className="absolute left-3 top-2.5 text-xs text-slate-400 font-bold">Rs.</span>
            <input
              type="number"
              required
              min="1"
              placeholder="5000"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-4 text-sm text-slate-900 focus:border-violet-500 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase">
            Payment Method
          </label>
          <select
            value={method}
            onChange={(e) => setMethod(e.target.value as PaymentMethod)}
            className="w-full mt-1 rounded-lg border border-slate-200 bg-white py-2 px-3 text-sm text-slate-800 focus:border-violet-500 focus:outline-none"
          >
            <option value="cash">Cash</option>
            <option value="bank_transfer">Bank Transfer</option>
            <option value="other">Other</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-500 uppercase">
          Notes / References
        </label>
        <textarea
          rows={2}
          placeholder="Receipt # or bank confirmation details..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full mt-1 rounded-lg border border-slate-200 bg-white py-2 px-3 text-sm text-slate-900 placeholder-slate-400 focus:border-violet-500 focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="flex w-full justify-center items-center rounded-lg bg-violet-600 py-2 text-sm font-semibold text-white hover:bg-violet-700 disabled:bg-violet-400 transition-colors"
      >
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <>
            <DollarSign className="mr-2 h-4 w-4" />
            Record Payment
          </>
        )}
      </button>
    </form>
  );
}
