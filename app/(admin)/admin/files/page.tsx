import { getAllFiles } from '@/app/actions/files';
import { 
  FolderOpen, Search, Filter, Image as ImageIcon, FileText, 
  Download, Trash2, ExternalLink, Calendar 
} from 'lucide-react';
import Link from 'next/link';
import { formatCurrency, formatDate } from '@/lib/utils';
import Image from 'next/image';

export const revalidate = 0;

export default async function AdminFilesPage() {
  const { data: files } = await getAllFiles();
  
  const allFiles = files || [];
  
  const images = allFiles.filter(f => f.file_type.startsWith('image/'));
  const documents = allFiles.filter(f => !f.file_type.startsWith('image/'));

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto pb-20">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-violet-50 border border-violet-100 text-violet-700 text-[10px] font-black uppercase tracking-widest mb-4">
            <FolderOpen className="w-3 h-3" /> Global Library
          </div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900">
            Files & Artwork
          </h1>
          <p className="mt-2 text-sm font-medium text-slate-500 max-w-xl">
            Manage all client uploads, design mockups, and event contracts in one centralized media manager.
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white/80 backdrop-blur-xl border border-slate-200/60 rounded-2xl p-4 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col sm:flex-row gap-4 items-center justify-between sticky top-24 z-30">
        <div className="relative w-full sm:max-w-md group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-violet-500 transition-colors" />
          <input
            type="text"
            placeholder="Search files by name or client..."
            className="w-full bg-slate-50 hover:bg-slate-100/50 focus:bg-white border border-slate-200/60 rounded-xl py-2.5 pl-11 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition-all"
          />
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <button className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-violet-600 text-white text-sm font-bold shadow-md hover:shadow-lg transition-all">All Files</button>
          <button className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-600 text-sm font-bold shadow-sm hover:bg-slate-50 transition-all">Images</button>
          <button className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-600 text-sm font-bold shadow-sm hover:bg-slate-50 transition-all">Documents</button>
        </div>
      </div>

      <div className="space-y-12">
        {/* Images Grid */}
        <div>
          <h2 className="text-sm font-black text-slate-400 uppercase tracking-widest flex items-center gap-2 mb-6">
            <ImageIcon className="w-4 h-4 text-violet-500" /> Image Assets
          </h2>
          
          {images.length === 0 ? (
            <div className="bg-white border border-slate-200/60 rounded-3xl p-12 text-center shadow-sm">
              <p className="text-slate-400 font-medium">No images uploaded yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
              {images.map(file => (
                <div key={file.id} className="group relative bg-white rounded-2xl border border-slate-200/60 overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.02)] hover:shadow-xl transition-all hover:-translate-y-1">
                  {/* Aspect Ratio Container for Image */}
                  <div className="aspect-square bg-slate-100 relative overflow-hidden flex items-center justify-center">
                    <img src={file.file_url} alt={file.file_name} className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500" />
                    
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 backdrop-blur-sm">
                      <a href={file.file_url} target="_blank" rel="noreferrer" className="w-10 h-10 bg-white/20 hover:bg-white/40 rounded-xl flex items-center justify-center text-white backdrop-blur-md transition-colors">
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                  
                  {/* File Info Footer */}
                  <div className="p-4 border-t border-slate-100 bg-white">
                    <p className="text-xs font-bold text-slate-900 truncate mb-1" title={file.file_name}>{file.file_name}</p>
                    <div className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-400">
                      <span className="truncate max-w-[80px]">{file.booking?.client?.name || 'Unknown'}</span>
                      <span>•</span>
                      <span>{(file.file_size / 1024 / 1024).toFixed(2)} MB</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Documents List */}
        <div>
          <h2 className="text-sm font-black text-slate-400 uppercase tracking-widest flex items-center gap-2 mb-6">
            <FileText className="w-4 h-4 text-violet-500" /> Documents & PDFs
          </h2>
          
          {documents.length === 0 ? (
            <div className="bg-white border border-slate-200/60 rounded-3xl p-12 text-center shadow-sm">
              <p className="text-slate-400 font-medium">No documents uploaded yet.</p>
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-slate-200/60 shadow-[0_4px_24px_rgba(0,0,0,0.02)] overflow-hidden">
              <div className="divide-y divide-slate-100">
                {documents.map(file => (
                  <div key={file.id} className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors group">
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-slate-900 truncate">{file.file_name}</p>
                        <div className="flex items-center gap-3 text-xs font-semibold text-slate-400 mt-0.5">
                          <span>{file.booking?.client?.name || 'Unknown Client'}</span>
                          <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {formatDate(file.created_at)}</span>
                          <span>{(file.file_size / 1024).toFixed(0)} KB</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <a href={file.file_url} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-200 hover:border-violet-200 hover:bg-violet-50 hover:text-violet-600 text-xs font-bold text-slate-600 rounded-lg transition-colors shadow-sm">
                        View <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
