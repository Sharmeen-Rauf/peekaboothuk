"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, CheckCircle2, CheckSquare, MoreHorizontal, Trash2, RefreshCw, Phone, Mail } from "lucide-react";
import { getBookings, updateBookingStatus, deleteBooking } from "@/lib/actions/booking";
import { formatPKR } from "@/lib/bookingStore";
import Link from "next/link";

const columns: { id: string; title: string; icon: React.ElementType; color: string; bg: string }[] = [
  { id: "PENDING", title: "Pending Inquiry", icon: Clock, color: "text-yellow-400", bg: "bg-yellow-400/10" },
  { id: "CONFIRMED", title: "Confirmed", icon: CheckCircle2, color: "text-brand-neon", bg: "bg-brand-neon/10" },
  { id: "COMPLETED", title: "Completed", icon: CheckSquare, color: "text-emerald-400", bg: "bg-emerald-400/10" }
];

export default function BookingsBoard() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    const result = await getBookings();
    if (result.success) {
      setBookings(result.data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const handleStatus = async (id: string, status: string) => {
    const result = await updateBookingStatus(id, status);
    if (result.success) {
      load();
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Delete this booking?")) {
      const result = await deleteBooking(id);
      if (result.success) {
        load();
      }
    }
  };

  return (
    <div className="space-y-8 h-full flex flex-col">
      <div className="flex justify-between items-end flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Bookings Pipeline</h1>
          <p className="text-white/50">Real-time submissions from your database.</p>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={load} className="flex items-center gap-2 text-white/50 hover:text-white text-sm border border-white/10 px-3 py-2 rounded-lg hover:border-white/30 transition-colors">
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} /> Refresh
          </button>
          <Link href="/get-a-quote" target="_blank" className="bg-brand-neon text-white px-4 py-2 rounded-lg font-bold text-sm hover:bg-brand-glow transition-colors">
            + New Quote Form
          </Link>
        </div>
      </div>

      {!loading && bookings.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center py-24">
          <div className="text-6xl mb-4">📋</div>
          <h2 className="text-xl font-bold mb-2">No Bookings Found</h2>
          <p className="text-white/40 text-sm max-w-md">Try submitting a quote on the website to see it appear here.</p>
        </div>
      ) : (
        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6 overflow-hidden">
          {columns.map((col) => {
            const Icon = col.icon;
            const colBookings = bookings.filter(b => b.status === col.id);

            return (
              <div key={col.id} className="bg-[#0a0a0a] border border-white/5 rounded-2xl flex flex-col overflow-hidden">
                <div className="p-4 border-b border-white/5 flex items-center justify-between bg-black/20">
                  <div className="flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${col.bg}`}>
                      <Icon className={`w-4 h-4 ${col.color}`} />
                    </div>
                    <h2 className="font-bold text-sm">{col.title}</h2>
                  </div>
                  <span className="bg-white/10 text-white/70 text-xs px-2 py-1 rounded-full font-bold">{colBookings.length}</span>
                </div>

                <div className="p-3 flex-1 overflow-y-auto space-y-3">
                  {colBookings.length === 0 && (
                    <p className="text-white/20 text-xs text-center py-8">No bookings here</p>
                  )}
                  {colBookings.map((bkg, index) => (
                    <motion.div
                      key={bkg.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-[#111] border border-white/10 p-4 rounded-xl hover:border-white/20 transition-colors"
                    >
                      <div className="flex justify-between items-start mb-1">
                        <span className="text-[10px] font-bold tracking-wider text-white/40">{bkg.bookingId}</span>
                        <div className="flex items-center gap-1">
                          <button onClick={() => handleDelete(bkg.bookingId)} className="text-white/20 hover:text-red-400 p-1 transition-colors">
                            <Trash2 className="w-3 h-3" />
                          </button>
                          <button onClick={() => setExpandedId(expandedId === bkg.id ? null : bkg.id)} className="text-white/40 hover:text-white p-1">
                            <MoreHorizontal className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <h3 className="font-bold text-sm mb-1">{bkg.client?.name}</h3>
                      <div className="flex flex-wrap gap-1 text-xs text-white/60 mb-2">
                        <span className="bg-white/5 px-2 py-0.5 rounded">{bkg.eventType}</span>
                        <span className="bg-white/5 px-2 py-0.5 rounded">{bkg.city}</span>
                        <span className="bg-white/5 px-2 py-0.5 rounded">{new Date(bkg.date).toLocaleDateString()}</span>
                      </div>

                      <div className="text-brand-neon font-bold text-xs mb-3">{bkg.booth?.name} • {bkg.hours}hrs</div>

                      {expandedId === bkg.id && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="border-t border-white/5 pt-3 mt-2 space-y-2 text-xs text-white/60">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5"><Mail className="w-3 h-3 text-brand-neon" /> {bkg.client?.email}</div>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5"><Phone className="w-3 h-3 text-brand-neon" /> {bkg.client?.phone || "N/A"}</div>
                            {bkg.client?.phone && (
                              <a 
                                href={`https://wa.me/${bkg.client.phone.replace(/[^0-9]/g, '')}?text=Hi%20${encodeURIComponent(bkg.client?.name || 'there')},%20this%20is%20Peek-A-Booth%20PK%20regarding%20your%20booking%20request.`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-green-500/10 text-green-500 hover:bg-green-500 hover:text-white px-2 py-1 rounded transition-colors flex items-center gap-1 text-[10px] font-bold"
                              >
                                WhatsApp
                              </a>
                            )}
                          </div>
                          {bkg.venue && <div>📍 {bkg.venue}</div>}
                          {bkg.notes && <div className="text-white/40 italic">"{bkg.notes}"</div>}
                          <div className="font-bold text-white mt-2">PKR {formatPKR(bkg.totalPrice)}</div>
                        </motion.div>
                      )}

                      <div className="flex gap-1 mt-3">
                        {col.id !== "CONFIRMED" && (
                          <button onClick={() => handleStatus(bkg.bookingId, "CONFIRMED")}
                            className="flex-1 text-[10px] font-bold py-1.5 rounded-lg bg-brand-neon/10 text-brand-neon hover:bg-brand-neon hover:text-white transition-colors">
                            Confirm
                          </button>
                        )}
                        {col.id !== "COMPLETED" && (
                          <button onClick={() => handleStatus(bkg.bookingId, "COMPLETED")}
                            className="flex-1 text-[10px] font-bold py-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500 hover:text-white transition-colors">
                            Complete
                          </button>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
