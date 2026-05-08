import { Briefcase, Plus, Search, Mail, Phone, Calendar, MoreHorizontal, Shield } from 'lucide-react';

export const revalidate = 0;

export default function AdminTeamPage() {
  // Mock Data for UI presentation
  const team = [
    { id: 1, name: "Sarah Jenkins", role: "Event Manager", email: "sarah@peekabooth.com", phone: "+1 (555) 123-4567", events: 12, status: "Active", avatar: "SJ" },
    { id: 2, name: "David Chen", role: "Lead Attendant", email: "david@peekabooth.com", phone: "+1 (555) 987-6543", events: 8, status: "Active", avatar: "DC" },
    { id: 3, name: "Michael Ross", role: "Attendant", email: "michael@peekabooth.com", phone: "+1 (555) 456-7890", events: 3, status: "On Leave", avatar: "MR" },
  ];

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto pb-20">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-50 border border-blue-100 text-blue-700 text-[10px] font-black uppercase tracking-widest mb-4">
            <Briefcase className="w-3 h-3" /> Staff Directory
          </div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900">
            Team Management
          </h1>
          <p className="mt-2 text-sm font-medium text-slate-500 max-w-xl">
            Manage your photo booth attendants, track their event assignments, and control system access permissions.
          </p>
        </div>
        <button className="bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold px-5 py-2.5 rounded-xl shadow-md transition-all hover:shadow-lg hover:-translate-y-0.5 flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add Team Member
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
        
        {/* Search Bar */}
        <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-4">
          <div className="relative w-full max-w-md group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-violet-500 transition-colors" />
            <input
              type="text"
              placeholder="Search team members..."
              className="w-full bg-white hover:bg-slate-50 focus:bg-white border border-slate-200/60 rounded-xl py-2.5 pl-11 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition-all shadow-sm"
            />
          </div>
        </div>

        {/* Table Header */}
        <div className="hidden lg:grid grid-cols-12 gap-4 px-6 py-4 text-[11px] font-black uppercase tracking-widest text-slate-400 border-b border-slate-100">
          <div className="col-span-4">Staff Member</div>
          <div className="col-span-3">Contact Info</div>
          <div className="col-span-2">System Role</div>
          <div className="col-span-2 text-center">Assigned Events</div>
          <div className="col-span-1 text-right">Actions</div>
        </div>

        {/* Team List */}
        <div className="divide-y divide-slate-100">
          {team.map((member) => (
            <div key={member.id} className="group bg-white hover:bg-slate-50 transition-colors p-5 lg:p-6 lg:grid lg:grid-cols-12 lg:gap-4 lg:items-center relative">
              
              {/* Member Info */}
              <div className="col-span-4 flex items-center gap-4 mb-4 lg:mb-0">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-violet-100 to-fuchsia-100 border border-violet-200 flex items-center justify-center font-black text-violet-700 shadow-sm shrink-0">
                  {member.avatar}
                </div>
                <div>
                  <p className="font-bold text-slate-900 flex items-center gap-2">
                    {member.name}
                    {member.status === 'Active' ? (
                       <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
                    ) : (
                       <span className="w-2 h-2 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]"></span>
                    )}
                  </p>
                  <p className="text-xs font-semibold text-slate-400 mt-0.5">{member.role}</p>
                </div>
              </div>

              {/* Contact Info */}
              <div className="col-span-3 mb-4 lg:mb-0 space-y-1.5">
                <p className="text-xs font-semibold text-slate-600 flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-slate-400" /> {member.email}
                </p>
                <p className="text-xs font-semibold text-slate-600 flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-slate-400" /> {member.phone}
                </p>
              </div>

              {/* Role */}
              <div className="col-span-2 mb-4 lg:mb-0">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest bg-slate-100 text-slate-600 border border-slate-200">
                  <Shield className="w-3 h-3" /> {member.role === 'Event Manager' ? 'Admin Access' : 'Limited Access'}
                </span>
              </div>

              {/* Assigned Events */}
              <div className="col-span-2 mb-4 lg:mb-0 lg:text-center">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-violet-50 text-violet-700 font-black text-sm">
                  <Calendar className="w-4 h-4" /> {member.events}
                </span>
              </div>

              {/* Actions */}
              <div className="col-span-1 flex justify-end">
                <button className="w-8 h-8 rounded-lg hover:bg-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-700 transition-colors">
                  <MoreHorizontal className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
