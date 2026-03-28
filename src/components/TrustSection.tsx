import React from 'react';
import { motion } from 'motion/react';
import { Search, MonitorPlay, FileText, DollarSign, TrendingUp } from 'lucide-react';

export default function TrustSection() {
  return (
    <div className="py-16 bg-slate-900 text-white rounded-3xl overflow-hidden relative">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=2000')] opacity-10 object-cover mix-blend-overlay" />
      <div className="relative max-w-5xl mx-auto px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold mb-4">We Handle Everything. You See the Results.</h2>
        <p className="text-slate-400 max-w-2xl mx-auto mb-12">From identifying the perfect AI workflows to securing your state funding, we manage the entire process so you can focus on running your business.</p>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 text-left">
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400">
              <Search className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-sm">1. Identify Workflows</h3>
            <p className="text-xs text-slate-400">We analyze your operations to find the highest-ROI AI opportunities.</p>
          </div>
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
              <MonitorPlay className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-sm">2. Deliver Training</h3>
            <p className="text-xs text-slate-400">Live, expert-led sessions tailored to your team's skill level.</p>
          </div>
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
              <FileText className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-sm">3. Guide Compliance</h3>
            <p className="text-xs text-slate-400">We provide the exact documentation needed for state approval.</p>
          </div>
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-full bg-violet-500/20 flex items-center justify-center text-violet-400">
              <DollarSign className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-sm">4. Support Reimbursement</h3>
            <p className="text-xs text-slate-400">We ensure your invoices and certificates meet state requirements.</p>
          </div>
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-400">
              <TrendingUp className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-sm">5. Track Results</h3>
            <p className="text-xs text-slate-400">Monitor hours saved and ROI directly from your dashboard.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
