"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, CheckCircle2, Clock } from "lucide-react";
import { motion } from "framer-motion";

export default function CalendarClient({ bookings }: { bookings: any[] }) {
  const [currentDate, setCurrentDate] = useState(new Date());

  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();

  const prevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  const generateDays = () => {
    const days = [];
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(<div key={`empty-${i}`} className="p-2 min-h-[100px] border border-white/5 bg-transparent opacity-50"></div>);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, "0")}-${String(i).padStart(2, "0")}`;
      
      const dayBookings = bookings.filter(b => {
        const bDate = new Date(b.date);
        return bDate.toISOString().split("T")[0] === dateStr;
      });

      days.push(
        <div key={i} className="p-3 min-h-[120px] border border-white/10 bg-[#0a0a0a] hover:bg-white/5 transition-colors group relative">
          <span className="text-white/40 font-bold text-sm mb-2 block">{i}</span>
          <div className="space-y-1">
            {dayBookings.map((b, idx) => {
              const isConfirmed = b.status === "CONFIRMED" || b.status === "COMPLETED";
              return (
                <div key={b.id || idx} className={`text-[10px] p-1.5 rounded-md flex items-center gap-1 ${isConfirmed ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20'}`}>
                  {isConfirmed ? <CheckCircle2 className="w-3 h-3 shrink-0" /> : <Clock className="w-3 h-3 shrink-0" />}
                  <span className="truncate max-w-full">{b.client?.name || 'Client'} • {b.city}</span>
                </div>
              );
            })}
          </div>
        </div>
      );
    }
    return days;
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div className="flex justify-between items-end flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Schedule</h1>
          <p className="text-white/50">Manage and view your monthly fixed dates.</p>
        </div>
        <div className="flex items-center gap-4 bg-white/5 p-2 rounded-xl border border-white/10">
          <button onClick={prevMonth} className="p-2 hover:bg-white/10 rounded-lg transition-colors"><ChevronLeft className="w-5 h-5" /></button>
          <span className="font-bold text-lg min-w-[150px] text-center">{monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}</span>
          <button onClick={nextMonth} className="p-2 hover:bg-white/10 rounded-lg transition-colors"><ChevronRight className="w-5 h-5" /></button>
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 overflow-hidden bg-black/40">
        <div className="grid grid-cols-7 border-b border-white/10 bg-white/5">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="p-4 text-center text-xs font-bold tracking-widest uppercase text-white/50">
              {day}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7">
          {generateDays()}
        </div>
      </div>

      <div className="flex gap-6 text-xs text-white/60">
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-emerald-500/20 border border-emerald-500"></div> Fixed / Completed</div>
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500"></div> Pending Request</div>
      </div>
    </div>
  );
}
