import { MessageSquare, Search, Inbox, Send, Phone, Star, Mail, Paperclip, MoreVertical } from 'lucide-react';

export const revalidate = 0;

export default function AdminMessagesPage() {
  // Mock Data for UI presentation
  const conversations = [
    { id: 1, name: "Jessica Smith", subject: "Wedding Package Inquiry", preview: "Hi! I wanted to know if the 360 Booth is available...", time: "10:24 AM", unread: true, platform: "Portal" },
    { id: 2, name: "Mark Johnson", subject: "Corporate Event - Nov 12", preview: "Yes, we have paid the invoice via Stripe.", time: "Yesterday", unread: false, platform: "Email" },
    { id: 3, name: "Sarah Connor", subject: "Template Changes", preview: "Can we make the background slightly darker pink?", time: "Tuesday", unread: false, platform: "SMS" },
  ];

  return (
    <div className="max-w-[1600px] mx-auto h-[calc(100vh-140px)] flex flex-col pb-6">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 shrink-0">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-pink-50 border border-pink-100 text-pink-700 text-[10px] font-black uppercase tracking-widest mb-4">
            <MessageSquare className="w-3 h-3" /> Conversations CRM
          </div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900">
            Inbox
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <button className="bg-white border border-slate-200 text-slate-700 text-sm font-bold px-4 py-2 rounded-xl hover:bg-slate-50 transition-all flex items-center gap-2">
            <Mail className="w-4 h-4" /> Connect Email
          </button>
          <button className="bg-slate-900 text-white text-sm font-bold px-4 py-2 rounded-xl hover:bg-slate-800 shadow-md transition-all flex items-center gap-2">
            <Send className="w-4 h-4" /> New Message
          </button>
        </div>
      </div>

      {/* Main Inbox UI Container */}
      <div className="bg-white rounded-3xl border border-slate-200/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden flex-1 flex min-h-0">
        
        {/* Left Sidebar - Conversation List */}
        <div className="w-1/3 border-r border-slate-100 flex flex-col bg-slate-50/30">
          <div className="p-4 border-b border-slate-100 bg-white">
            <div className="relative w-full group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-violet-500 transition-colors" />
              <input
                type="text"
                placeholder="Search messages..."
                className="w-full bg-slate-50 hover:bg-slate-100/50 focus:bg-white border border-slate-200/60 rounded-lg py-2 pl-9 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:ring-1 focus:ring-violet-500/20 outline-none transition-all"
              />
            </div>
            <div className="flex gap-4 mt-4 px-2">
              <button className="text-sm font-bold text-violet-600 border-b-2 border-violet-600 pb-2">Open</button>
              <button className="text-sm font-bold text-slate-400 hover:text-slate-600 pb-2">Archived</button>
              <button className="text-sm font-bold text-slate-400 hover:text-slate-600 pb-2 ml-auto flex items-center gap-1"><Star className="w-3.5 h-3.5" /> Starred</button>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto">
            {conversations.map((chat) => (
              <div key={chat.id} className={`p-4 border-b border-slate-100 cursor-pointer transition-colors ${chat.unread ? 'bg-white border-l-4 border-l-violet-500' : 'hover:bg-slate-50/80 border-l-4 border-l-transparent'}`}>
                <div className="flex justify-between items-start mb-1">
                  <h3 className={`text-sm ${chat.unread ? 'font-black text-slate-900' : 'font-bold text-slate-700'}`}>{chat.name}</h3>
                  <span className={`text-[10px] font-bold ${chat.unread ? 'text-violet-600' : 'text-slate-400'}`}>{chat.time}</span>
                </div>
                <p className="text-xs font-semibold text-slate-800 mb-1">{chat.subject}</p>
                <p className="text-xs text-slate-500 truncate">{chat.preview}</p>
                <div className="mt-3 flex items-center gap-2">
                  <span className="text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded bg-slate-100 text-slate-500">{chat.platform}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Area - Chat View */}
        <div className="flex-1 flex flex-col bg-white">
          {/* Chat Header */}
          <div className="h-16 border-b border-slate-100 flex items-center justify-between px-6 shrink-0">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-violet-100 to-pink-100 flex items-center justify-center font-black text-violet-700 text-sm border border-violet-200">
                JS
              </div>
              <div>
                <h2 className="text-sm font-black text-slate-900">Jessica Smith</h2>
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Online via Portal
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="w-9 h-9 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-400 transition-colors tooltip-trigger" title="Call Client"><Phone className="w-4 h-4" /></button>
              <button className="w-9 h-9 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-400 transition-colors tooltip-trigger" title="More Options"><MoreVertical className="w-4 h-4" /></button>
            </div>
          </div>

          {/* Chat Timeline (Mock) */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/30">
            <div className="text-center">
              <span className="text-[10px] font-bold uppercase tracking-widest bg-slate-100 text-slate-400 px-3 py-1 rounded-full">Today</span>
            </div>
            
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-violet-100 flex items-center justify-center font-black text-violet-700 text-xs shrink-0">JS</div>
              <div>
                <div className="bg-white border border-slate-200 shadow-sm rounded-2xl rounded-tl-none px-4 py-3 max-w-lg">
                  <p className="text-sm text-slate-700">Hi! I wanted to know if the 360 Booth is available for my wedding date next month? Also, do you provide custom props?</p>
                </div>
                <p className="text-[10px] font-bold text-slate-400 mt-1 ml-1">10:24 AM via Portal</p>
              </div>
            </div>
          </div>

          {/* Message Input */}
          <div className="p-4 bg-white border-t border-slate-100 shrink-0">
            <div className="bg-slate-50 border border-slate-200 rounded-xl focus-within:border-violet-500 focus-within:ring-1 focus-within:ring-violet-500/20 transition-all p-2 flex flex-col">
              <textarea 
                placeholder="Type your reply to Jessica..." 
                className="w-full bg-transparent resize-none outline-none text-sm text-slate-700 p-2 min-h-[80px]"
              ></textarea>
              <div className="flex justify-between items-center px-2 pb-1 pt-2">
                <div className="flex items-center gap-2">
                  <button className="text-slate-400 hover:text-slate-600 transition-colors"><Paperclip className="w-4 h-4" /></button>
                </div>
                <button className="bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold px-4 py-2 rounded-lg transition-colors flex items-center gap-2">
                  Send <Send className="w-3 h-3" />
                </button>
              </div>
            </div>
            <p className="text-center text-[9px] font-bold uppercase tracking-widest text-slate-400 mt-3">Messages are instantly synced to the Client Portal</p>
          </div>

        </div>

      </div>
    </div>
  );
}
