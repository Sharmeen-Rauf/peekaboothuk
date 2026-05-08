import { FolderOpen, Construction } from 'lucide-react';

export default function FilesPlaceholder() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] bg-white rounded-3xl border border-slate-200/60 shadow-sm max-w-[1200px] mx-auto p-12 text-center">
      <div className="w-20 h-20 bg-violet-50 rounded-2xl flex items-center justify-center text-violet-500 mb-6">
        <FolderOpen className="w-10 h-10" />
      </div>
      <h1 className="text-2xl font-black text-slate-900 mb-2">Global File Library</h1>
      <p className="text-slate-500 max-w-md mx-auto mb-8">
        Manage all your global assets, photo booth templates, and event galleries in one place.
      </p>
      
      <div className="inline-flex items-center gap-2 bg-slate-100 text-slate-600 px-4 py-2 rounded-lg text-sm font-bold">
        <Construction className="w-4 h-4" /> This module is under construction
      </div>
    </div>
  );
}
