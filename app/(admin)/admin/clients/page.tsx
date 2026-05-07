import { getClients } from '@/app/actions/clients';
import { Mail, Phone, Calendar, Users, Building, AlertCircle } from 'lucide-react';
import { formatDate } from '@/lib/utils';

export const revalidate = 0; // Fresh entries always

export default async function AdminClientsPage() {
  const { data: clients, error } = await getClients();

  return (
    <div className="space-y-8">
      {/* Page Title */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            Client Directory
          </h1>
          <p className="mt-1.5 text-sm text-slate-500">
            Access, inspect, and analyze customer profiles.
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 shadow-sm text-sm font-semibold text-slate-700">
          <Users className="h-5 w-5 text-violet-600" />
          <span>Total Clients: {clients?.length ?? 0}</span>
        </div>
      </div>

      {/* Grid listing */}
      {clients?.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-200 bg-white p-12 text-center text-slate-400">
          <AlertCircle className="mx-auto h-10 w-10 text-slate-300" />
          <h3 className="mt-4 font-bold text-slate-700">No Clients Registered</h3>
          <p className="mt-1 text-sm text-slate-500">Client entries are auto-generated when bookings are created.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {clients?.map((client) => {
            const bookingsCount = client.bookings?.length ?? 0;
            return (
              <div key={client.id} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:shadow-md">
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-50 font-bold text-violet-700 text-lg">
                    {client.name[0].toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-slate-900 truncate" title={client.name}>{client.name}</h3>
                    {client.company && (
                      <p className="flex items-center gap-1 mt-0.5 text-xs text-slate-500">
                        <Building className="h-3 w-3 shrink-0" />
                        <span className="truncate">{client.company}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-5 space-y-2.5 text-sm text-slate-600 border-t border-slate-100 pt-5">
                  <div className="flex items-center gap-2 min-w-0">
                    <Mail className="h-4 w-4 text-slate-400 shrink-0" />
                    <span className="truncate" title={client.email}>{client.email}</span>
                  </div>
                  {client.phone && (
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-slate-400 shrink-0" />
                      <span>{client.phone}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-slate-400 shrink-0" />
                    <span>Joined: {formatDate(client.created_at)}</span>
                  </div>
                </div>

                <div className="mt-5 flex justify-between items-center bg-slate-50 rounded-lg p-3 text-xs border border-slate-100">
                  <span className="font-semibold text-slate-500">Total Bookings:</span>
                  <span className="font-bold text-slate-800 bg-white border border-slate-200 rounded px-2.5 py-0.5">
                    {bookingsCount}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
