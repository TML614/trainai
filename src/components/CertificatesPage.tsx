import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Award, Download, RefreshCw, FileText } from 'lucide-react';
import Layout from './Layout';
import CertificateCard from './CertificateCard';
import { fetchCertificates, downloadProgressCSV, downloadTeamCSV, type Certificate } from '../lib/api';
import { AppState } from '../App';

export default function CertificatesPage({
  onNavigate, role, theme, onToggleTheme, user,
}: {
  onNavigate: (view: AppState['view']) => void;
  role?: AppState['role'];
  theme?: AppState['theme'];
  onToggleTheme?: () => void;
  user?: { email: string; name: string; company: string } | null;
}) {
  const [certs, setCerts] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    if (!user?.email) { setLoading(false); return; }
    setLoading(true);
    const data = await fetchCertificates(user.email);
    setCerts(data);
    setLoading(false);
  };

  useEffect(() => { load(); }, [user?.email]);

  return (
    <Layout currentView="certificates" onNavigate={onNavigate} role={role} theme={theme} onToggleTheme={onToggleTheme}>
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-1">
              My Certificates
            </h1>
            <p className="text-slate-500 dark:text-slate-400">
              Completion certificates generated for each passed module — valid for state funding reimbursement.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
            {user?.email && (
              <button
                onClick={() => downloadProgressCSV(user.email)}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-sm font-medium"
              >
                <Download className="w-4 h-4" />
                Export Compliance Report (CSV)
              </button>
            )}
            {(role === 'company_admin' || role === 'internal_admin') && user?.company && (
              <button
                onClick={() => downloadTeamCSV(user.company)}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white transition-colors text-sm font-medium"
              >
                <FileText className="w-4 h-4" />
                Team Report (CSV)
              </button>
            )}
          </div>
        </div>

        {/* State funding note */}
        <div className="bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 rounded-2xl p-4 flex items-start gap-3">
          <div className="w-8 h-8 bg-emerald-100 dark:bg-emerald-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
            <Award className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div>
            <p className="text-sm font-semibold text-emerald-800 dark:text-emerald-300">State Funding Compliant</p>
            <p className="text-xs text-emerald-700 dark:text-emerald-400 mt-0.5">
              These certificates include unique IDs, completion dates, and module details — all required for Ohio TechCred and similar state workforce training reimbursement programs. Download the CSV to attach to your reimbursement application.
            </p>
          </div>
        </div>

        {/* Certificates grid */}
        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 h-48 animate-pulse" />
            ))}
          </div>
        ) : certs.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800"
          >
            <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">No certificates yet</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm max-w-xs mx-auto mb-6">
              Complete a training module and pass the quiz to earn your first certificate.
            </p>
            <button
              onClick={() => onNavigate('training')}
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium transition-colors text-sm"
            >
              Go to Training Library
            </button>
          </motion.div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {certs.map((cert, i) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <CertificateCard cert={cert} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
