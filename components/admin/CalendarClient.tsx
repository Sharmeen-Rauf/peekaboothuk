'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, MapPin, Clock } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';
import Link from 'next/link';
import type { Booking } from '@/types/database';

interface CalendarClientProps {
  bookings: Booking[];
}

export default function CalendarClient({ bookings }: CalendarClientProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [direction, setDirection] = useState(0); // 1 for next, -1 for prev

  const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

  const handlePrevMonth = () => {
    setDirection(-1);
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setDirection(1);
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 100 : -100,
      opacity: 0
    })
  };

  // Generate grid cells (including empty padding for start of month)
  const days = [];
  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  // Helper to find bookings for a specific day
  const getBookingsForDay = (day: number) => {
    const targetDateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return bookings.filter(b => b.event_date.startsWith(targetDateStr));
  };

  const getEventStyle = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-emerald-500 text-white shadow-emerald-500/20';
      case 'unpaid': return 'bg-rose-500 text-white shadow-rose-500/20';
      case 'pending': return 'bg-amber-400 text-white shadow-amber-500/20';
      case 'completed': return 'bg-blue-500 text-white shadow-blue-500/20';
      default: return 'bg-slate-800 text-white shadow-slate-500/20';
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Calendar Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white/80 backdrop-blur-xl p-6 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-200/60">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-tr from-violet-600 to-fuchsia-600 rounded-2xl flex items-center justify-center shadow-lg shadow-violet-500/30">
            <CalendarIcon className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-black tracking-tight text-slate-900">
              {monthNames[month]} {year}
            </h1>
            <p className="text-sm font-semibold text-slate-500 mt-0.5">Manage your team schedule</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={handlePrevMonth}
            className="w-10 h-10 flex items-center justify-center rounded-xl border border-slate-200 bg-white hover:bg-slate-50 transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-slate-600" />
          </button>
          <button 
            onClick={() => { setDirection(0); setCurrentDate(new Date()); }}
            className="px-4 py-2 text-sm font-bold bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-colors"
          >
            Today
          </button>
          <button 
            onClick={handleNextMonth}
            className="w-10 h-10 flex items-center justify-center rounded-xl border border-slate-200 bg-white hover:bg-slate-50 transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-slate-600" />
          </button>
        </div>
      </div>

      {/* Calendar Grid Container */}
      <div className="bg-white rounded-3xl border border-slate-200/60 shadow-[0_4px_24px_rgba(0,0,0,0.02)] overflow-hidden">
        
        {/* Days of Week Header */}
        <div className="grid grid-cols-7 border-b border-slate-100 bg-slate-50/50">
          {daysOfWeek.map((day) => (
            <div key={day} className="py-4 text-center text-[10px] font-black uppercase tracking-widest text-slate-400">
              {day}
            </div>
          ))}
        </div>

        {/* Animated Calendar Grid */}
        <div className="relative overflow-hidden min-h-[600px] bg-slate-50/20">
          <AnimatePresence mode="popLayout" initial={false} custom={direction}>
            <motion.div
              key={`${year}-${month}`}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="grid grid-cols-7 absolute inset-0 auto-rows-[minmax(120px,1fr)]"
            >
              {days.map((day, index) => {
                const dayBookings = day ? getBookingsForDay(day) : [];
                const isToday = day === new Date().getDate() && month === new Date().getMonth() && year === new Date().getFullYear();

                return (
                  <div 
                    key={index} 
                    className={`border-r border-b border-slate-100 p-2 min-h-[120px] transition-colors ${day ? 'hover:bg-slate-50/80 cursor-default' : 'bg-slate-50/50'}`}
                  >
                    {day && (
                      <div className="h-full flex flex-col">
                        <div className="flex justify-between items-center mb-2">
                          <span className={`w-7 h-7 flex items-center justify-center rounded-full text-xs font-black ${isToday ? 'bg-violet-600 text-white shadow-md shadow-violet-500/30' : 'text-slate-700'}`}>
                            {day}
                          </span>
                          {dayBookings.length > 0 && (
                            <span className="text-[10px] font-bold text-slate-400">{dayBookings.length} Events</span>
                          )}
                        </div>

                        <div className="flex-1 overflow-y-auto space-y-1.5 scrollbar-hide">
                          {dayBookings.map((b) => (
                            <Link 
                              key={b.id} 
                              href={`/admin/bookings/${b.id}`}
                              className={`block px-2 py-1.5 rounded-lg text-xs font-bold truncate transition-transform hover:-translate-y-0.5 shadow-sm ${getEventStyle(b.status)}`}
                            >
                              <div className="flex items-center gap-1.5 mb-0.5">
                                <span className="truncate">{b.client?.name}</span>
                              </div>
                              <div className="font-medium text-[9px] opacity-80 truncate flex items-center gap-1">
                                <Clock className="w-2.5 h-2.5 shrink-0" /> {b.event_time || 'TBD'}
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
        
      </div>
    </div>
  );
}
