import { Settings, CreditCard, Mail, Globe, Shield, Save, Bell, Camera } from 'lucide-react';

export const revalidate = 0;

export default function AdminSettingsPage() {
  return (
    <div className="max-w-[1200px] mx-auto pb-20 space-y-8">
      
      {/* Page Header */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200 text-slate-700 text-[10px] font-black uppercase tracking-widest mb-4">
          <Settings className="w-3 h-3" /> System Configuration
        </div>
        <h1 className="text-3xl font-black tracking-tight text-slate-900">
          Platform Settings
        </h1>
        <p className="mt-2 text-sm font-medium text-slate-500">
          Manage your business profile, API keys, Stripe integrations, and notification preferences.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Settings Navigation */}
        <div className="md:col-span-3 space-y-1">
          <button className="w-full flex items-center gap-3 px-4 py-3 bg-violet-50 text-violet-700 rounded-xl font-bold text-sm transition-colors border border-violet-100">
            <Globe className="w-4 h-4" /> General Profile
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-bold text-sm transition-colors">
            <CreditCard className="w-4 h-4" /> Billing & Payments
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-bold text-sm transition-colors">
            <Mail className="w-4 h-4" /> Email Integrations
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-bold text-sm transition-colors">
            <Bell className="w-4 h-4" /> Notifications
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-bold text-sm transition-colors mt-4 border-t border-slate-100 pt-5">
            <Shield className="w-4 h-4 text-rose-500" /> Danger Zone
          </button>
        </div>

        {/* Settings Content Area */}
        <div className="md:col-span-9 space-y-6">
          
          {/* General Profile Section */}
          <div className="bg-white rounded-3xl border border-slate-200/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
            <div className="p-6 border-b border-slate-100 bg-slate-50/30">
              <h2 className="text-lg font-black text-slate-900">Company Profile</h2>
              <p className="text-xs text-slate-500 font-medium mt-1">This information will be displayed on the client portal and invoices.</p>
            </div>
            
            <div className="p-6 md:p-8 space-y-8">
              
              {/* Logo Upload */}
              <div className="flex items-center gap-6">
                <div className="w-24 h-24 rounded-2xl bg-slate-100 border-2 border-dashed border-slate-300 flex items-center justify-center text-slate-400">
                  <Camera className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 mb-1">Company Logo</h3>
                  <p className="text-xs text-slate-500 mb-3">Recommended size 512x512px. Max 2MB.</p>
                  <button className="bg-white border border-slate-200 hover:border-violet-300 text-slate-700 hover:text-violet-600 text-xs font-bold px-4 py-2 rounded-lg transition-colors shadow-sm">
                    Upload Logo
                  </button>
                </div>
              </div>

              {/* Form Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-500">Business Name</label>
                  <input type="text" defaultValue="Peek-A-Booth USA" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 focus:bg-white focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-500">Support Email</label>
                  <input type="email" defaultValue="hello@peekaboothusa.com" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 focus:bg-white focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition-all" />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-500">Business Address</label>
                  <input type="text" defaultValue="123 Photo Booth Ave, New York, NY 10001" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 focus:bg-white focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition-all" />
                </div>
              </div>
            </div>
          </div>

          {/* API Keys Mock Section */}
          <div className="bg-white rounded-3xl border border-slate-200/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
            <div className="p-6 border-b border-slate-100 bg-slate-50/30 flex justify-between items-center">
              <div>
                <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">API Integrations</h2>
              </div>
              <span className="bg-emerald-50 text-emerald-600 px-3 py-1 rounded-lg text-xs font-bold border border-emerald-100">Live Mode</span>
            </div>
            
            <div className="p-6 md:p-8 space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-slate-500 flex items-center justify-between">
                  <span>Stripe Publishable Key</span>
                  <span className="text-[10px] text-emerald-500">Connected</span>
                </label>
                <div className="flex relative group">
                  <input type="password" value="pk_live_xxxxxxxxxxxxxxxxxxxxxx" readOnly className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-mono text-slate-500 outline-none" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-slate-500 flex items-center justify-between">
                  <span>Resend Email API Key</span>
                  <span className="text-[10px] text-emerald-500">Connected</span>
                </label>
                <div className="flex relative group">
                  <input type="password" value="re_xxxxxxxxxxxxxxxxxxxxxx" readOnly className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-mono text-slate-500 outline-none" />
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <button className="bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold px-6 py-3 rounded-xl shadow-lg shadow-slate-900/20 transition-all hover:-translate-y-0.5 flex items-center gap-2">
              <Save className="w-4 h-4" /> Save Changes
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
