import { getServices } from '@/app/actions/services';
import BookingFormClient from './BookingFormClient';
import { Sparkles } from 'lucide-react';

export const revalidate = 0; // Disable caching

export default async function PublicBookingPage() {
  const { data: services, error } = await getServices();

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl space-y-8">
        {/* Header Title */}
        <div className="flex flex-col items-center justify-center text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-600 text-white shadow-lg shadow-violet-200">
            <Sparkles className="h-6 w-6 animate-pulse" />
          </div>
          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Book Your Photo Booth
          </h1>
          <p className="mt-3 max-w-xl text-sm text-slate-500 sm:text-base">
            Select your event details, pick a premium setup, and confirm your reservation in minutes.
          </p>
        </div>

        {/* Dynamic client component wizard */}
        <BookingFormClient initialServices={services ?? []} />
      </div>
    </div>
  );
}
