import React from 'react';
import { ArrowUpRight, ArrowDownRight, Minus, Info } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer, YAxis } from 'recharts';

export type CardStatus = 'positive' | 'negative' | 'warning' | 'neutral';

export interface RemiScoreCardProps {
  friendlyLabel: string;
  systemName: string;
  value: string | number;
  trendDirection: 'up' | 'down' | 'neutral';
  trendValue?: string;
  sparklineData: number[];
  status: CardStatus;
  summaryText: string;
  tooltipText: string;
}

const statusConfig = {
  positive: {
    color: '#10b981', // emerald-500
    bgGlow: 'from-emerald-500/10 to-transparent',
    text: 'text-emerald-500',
    border: 'border-emerald-500/20',
    bg: 'bg-emerald-500/10',
  },
  negative: {
    color: '#f43f5e', // rose-500
    bgGlow: 'from-rose-500/10 to-transparent',
    text: 'text-rose-500',
    border: 'border-rose-500/20',
    bg: 'bg-rose-500/10',
  },
  warning: {
    color: '#f59e0b', // amber-500
    bgGlow: 'from-amber-500/10 to-transparent',
    text: 'text-amber-500',
    border: 'border-amber-500/20',
    bg: 'bg-amber-500/10',
  },
  neutral: {
    color: '#6366f1', // indigo-500
    bgGlow: 'from-indigo-500/10 to-transparent',
    text: 'text-indigo-500',
    border: 'border-indigo-500/20',
    bg: 'bg-indigo-500/10',
  },
};

export default function RemiScoreCard({
  friendlyLabel,
  systemName,
  value,
  trendDirection,
  trendValue,
  sparklineData,
  status,
  summaryText,
  tooltipText,
}: RemiScoreCardProps) {
  const config = statusConfig[status];
  
  // Format data for Recharts
  const chartData = sparklineData.map((val, i) => ({ index: i, value: val }));
  
  // Calculate min/max for the YAxis to make the sparkline dynamic
  const min = Math.min(...sparklineData);
  const max = Math.max(...sparklineData);
  const padding = (max - min) * 0.1;

  return (
    <div className="relative overflow-hidden rounded-xl bg-white dark:bg-[#111111] border border-slate-200 dark:border-white/10 p-4 flex flex-col gap-2 group transition-all duration-300 hover:border-slate-300 dark:hover:border-white/20 shadow-sm">
      {/* Subtle Glow Background */}
      <div className={`absolute top-0 left-0 w-full h-full bg-gradient-to-br ${config.bgGlow} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />
      
      {/* Header */}
      <div className="flex justify-between items-start relative z-10">
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-200 tracking-tight">{friendlyLabel}</h3>
            <div className="group/tooltip relative flex items-center justify-center">
              <Info className="w-3.5 h-3.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 cursor-help transition-colors" />
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-slate-800 text-white text-xs rounded-lg opacity-0 group-hover/tooltip:opacity-100 transition-opacity pointer-events-none z-50 shadow-xl">
                {tooltipText}
                <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-800" />
              </div>
            </div>
          </div>
          <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider">{systemName}</span>
        </div>
        {trendValue && (
          <div className={`flex items-center gap-0.5 text-[10px] font-bold px-1.5 py-0.5 rounded ${config.bg} ${config.text} border ${config.border}`}>
            {trendDirection === 'up' && <ArrowUpRight className="w-3 h-3" />}
            {trendDirection === 'down' && <ArrowDownRight className="w-3 h-3" />}
            {trendDirection === 'neutral' && <Minus className="w-3 h-3" />}
            {trendValue}
          </div>
        )}
      </div>

      {/* Value & Sparkline Row */}
      <div className="flex items-end justify-between gap-3 relative z-10 mt-1">
        <div className="text-3xl font-bold font-mono text-slate-900 dark:text-white tracking-tight leading-none">
          {value}
        </div>
        
        <div className="w-24 h-10">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <YAxis domain={[min - padding, max + padding]} hide />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke={config.color} 
                strokeWidth={2} 
                dot={false} 
                isAnimationActive={true}
                animationDuration={1500}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Footer / Summary */}
      <div className="relative z-10 mt-1 pt-2 border-t border-slate-100 dark:border-white/5">
        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug font-medium">
          {summaryText}
        </p>
      </div>
    </div>
  );
}
