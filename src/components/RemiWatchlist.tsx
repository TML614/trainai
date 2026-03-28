import React from 'react';
import { Eye, TrendingUp, TrendingDown, Minus, Activity } from 'lucide-react';

const mockWatchlist = [
  {
    id: 1,
    name: 'Sarah Jenkins',
    role: 'Enterprise Sales',
    metric: 'Momentum',
    value: 42,
    trend: 'down',
    change: -15,
    status: 'critical'
  },
  {
    id: 2,
    name: 'Marcus Chen',
    role: 'Support Lead',
    metric: 'Engagement',
    value: 68,
    trend: 'down',
    change: -5,
    status: 'warning'
  },
  {
    id: 3,
    name: 'Sales Team',
    role: 'Department',
    metric: 'Yield',
    value: 92,
    trend: 'up',
    change: +12,
    status: 'positive'
  },
  {
    id: 4,
    name: 'Engineering Dept',
    role: 'Department',
    metric: 'Risk',
    value: 15,
    trend: 'flat',
    change: 0,
    status: 'neutral'
  }
];

export default function RemiWatchlist({ onWatchlistClick }: { onWatchlistClick?: (item: any) => void }) {
  return (
    <div className="bg-white dark:bg-[#111111] rounded-xl border border-slate-200 dark:border-white/10 shadow-sm flex flex-col h-full">
      <div className="p-3 border-b border-slate-100 dark:border-white/5 flex justify-between items-center bg-slate-50 dark:bg-[#161616]">
        <h3 className="text-xs font-semibold text-slate-900 dark:text-slate-200 flex items-center gap-2 uppercase tracking-wider">
          <Eye className="w-3.5 h-3.5 text-indigo-500" />
          Active Watchlist
        </h3>
        <button className="text-[10px] font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300">
          View All
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-2 custom-scrollbar">
        {mockWatchlist.map((item) => (
          <div 
            key={item.id}
            onClick={() => onWatchlistClick && onWatchlistClick(item)}
            className="p-3 rounded-lg border border-slate-100 dark:border-white/5 bg-white dark:bg-[#0a0a0a] hover:bg-slate-50 dark:hover:bg-[#161616] transition-colors group cursor-pointer flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center flex-shrink-0 border border-slate-200 dark:border-slate-700">
                <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                  {item.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                </span>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-slate-900 dark:text-slate-200">{item.name}</h4>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">{item.role}</p>
              </div>
            </div>

            <div className="text-right">
              <div className="flex items-center justify-end gap-1.5 mb-0.5">
                <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">{item.metric}</span>
                <span className={`text-xs font-bold ${
                  item.status === 'critical' ? 'text-rose-600 dark:text-rose-400' :
                  item.status === 'warning' ? 'text-amber-600 dark:text-amber-400' :
                  item.status === 'positive' ? 'text-emerald-600 dark:text-emerald-400' :
                  'text-slate-600 dark:text-slate-300'
                }`}>
                  {item.value}
                </span>
              </div>
              <div className={`flex items-center justify-end gap-1 text-[10px] font-mono ${
                item.trend === 'up' ? 'text-emerald-600 dark:text-emerald-400' :
                item.trend === 'down' ? 'text-rose-600 dark:text-rose-400' :
                'text-slate-500 dark:text-slate-400'
              }`}>
                {item.trend === 'up' && <TrendingUp className="w-3 h-3" />}
                {item.trend === 'down' && <TrendingDown className="w-3 h-3" />}
                {item.trend === 'flat' && <Minus className="w-3 h-3" />}
                {item.change > 0 ? '+' : ''}{item.change}%
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
