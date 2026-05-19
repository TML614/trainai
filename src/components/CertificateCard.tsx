import React from 'react';
import { Award, Download, Calendar, Hash } from 'lucide-react';
import { generateCertificatePDF } from '../lib/certificate';
import { Certificate } from '../lib/api';

export default function CertificateCard({ cert }: { cert: Certificate }) {
  const handleDownload = () => {
    generateCertificatePDF({
      recipientName: cert.user_name || cert.user_email,
      company: cert.company || '',
      videoTitle: cert.video_title,
      certificateId: cert.certificate_id,
      issuedAt: new Date(cert.issued_at).toLocaleDateString('en-US', {
        year: 'numeric', month: 'long', day: 'numeric',
      }),
    });
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden hover:border-indigo-100 dark:hover:border-indigo-500/30 transition-all group">
      {/* Top gradient bar */}
      <div className="h-1.5 bg-gradient-to-r from-indigo-500 to-violet-500" />

      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
            <Award className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          </div>
          <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-[10px] font-bold uppercase tracking-wider">
            Verified
          </span>
        </div>

        <h3 className="font-semibold text-slate-900 dark:text-white text-sm mb-1 leading-snug line-clamp-2">
          {cert.video_title}
        </h3>

        <div className="space-y-1.5 mb-4 mt-3">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <Calendar className="w-3.5 h-3.5" />
            {new Date(cert.issued_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <Hash className="w-3.5 h-3.5" />
            <span className="font-mono truncate">{cert.certificate_id}</span>
          </div>
        </div>

        <button
          onClick={handleDownload}
          className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 border border-slate-200 dark:border-slate-700 hover:border-indigo-200 dark:hover:border-indigo-500/30 text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 text-xs font-medium transition-all"
        >
          <Download className="w-3.5 h-3.5" />
          Download Certificate (PDF)
        </button>
      </div>
    </div>
  );
}
