import React from 'react';
import { AlertCircle, CheckCircle2, Info, AlertTriangle, ArrowRight, Clock } from 'lucide-react';
import { MOCK_RECOMMENDATIONS, CoachingRecommendation } from '../lib/remiModels';

const severityConfig = {
  critical: {
    icon: AlertCircle,
    color: 'text-rose-500',
    bg: 'bg-rose-500/10',
    border: 'border-rose-500/20',
    badgeBg: 'bg-rose-500',
    badgeText: 'text-white',
  },
  high: {
    icon: AlertTriangle,
    color: 'text-amber-500',
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/20',
    badgeBg: 'bg-amber-500',
    badgeText: 'text-white',
  },
  medium: {
    icon: Info,
    color: 'text-indigo-400',
    bg: 'bg-indigo-500/10',
    border: 'border-indigo-500/20',
    badgeBg: 'bg-indigo-500',
    badgeText: 'text-white',
  },
  low: {
    icon: CheckCircle2,
    color: 'text-emerald-500',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
    badgeBg: 'bg-emerald-500',
    badgeText: 'text-white',
  },
};

// Helper to map trigger severity to our UI config
const getSeverityConfig = (triggerId: string) => {
  if (triggerId.includes('risk') || triggerId.includes('drop')) return severityConfig.critical;
  if (triggerId.includes('stall') || triggerId.includes('low')) return severityConfig.high;
  if (triggerId.includes('plateau')) return severityConfig.medium;
  return severityConfig.low;
};

const getSeverityLabel = (triggerId: string) => {
  if (triggerId.includes('risk') || triggerId.includes('drop')) return 'Critical';
  if (triggerId.includes('stall') || triggerId.includes('low')) return 'High';
  if (triggerId.includes('plateau')) return 'Medium';
  return 'Low';
};

// Helper to format timestamp
const formatTimeAgo = (timestamp: string) => {
  const date = new Date(timestamp);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  return `${diffDays}d ago`;
};

// Mock mapping from profile_id to name for display
const profileNames: Record<string, string> = {
  'prof_1': 'Sarah Jenkins',
  'prof_2': 'Marcus Chen',
  'prof_3': 'Sales Team',
  'prof_4': 'Engineering Dept'
};

export default function RemiAlertsPanel({ onAlertClick }: { onAlertClick?: (target: string) => void }) {
  return (
    <div className="bg-white dark:bg-[#111111] rounded-xl border border-slate-200 dark:border-white/10 flex flex-col h-full overflow-hidden shadow-sm">
      {/* Header */}
      <div className="p-3 border-b border-slate-100 dark:border-white/5 flex items-center justify-between bg-slate-50 dark:bg-[#161616]">
        <div className="flex items-center gap-2">
          <div className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
          </div>
          <h3 className="text-xs font-semibold text-slate-900 dark:text-slate-200 uppercase tracking-wider">REMi Live Alerts</h3>
        </div>
        <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 bg-slate-200 dark:bg-white/10 px-1.5 py-0.5 rounded">
          {MOCK_RECOMMENDATIONS.length} ACTIVE
        </span>
      </div>

      {/* Alerts List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2 custom-scrollbar">
        {MOCK_RECOMMENDATIONS.map((alert) => {
          const config = getSeverityConfig(alert.trigger_id);
          const severityLabel = getSeverityLabel(alert.trigger_id);
          const Icon = config.icon;
          const targetName = profileNames[alert.profile_id] || alert.profile_id;

          return (
            <div 
              key={alert.id} 
              className={`relative p-3 rounded-lg border ${config.border} bg-white dark:bg-[#0a0a0a] hover:bg-slate-50 dark:hover:bg-[#161616] transition-colors group cursor-pointer`}
              onClick={() => onAlertClick && onAlertClick(targetName)}
            >
              <div className="flex items-start gap-3">
                {/* Icon */}
                <div className={`mt-0.5 p-1.5 rounded-md ${config.bg}`}>
                  <Icon className={`w-3.5 h-3.5 ${config.color}`} />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div className="flex items-center gap-2">
                      <span className={`text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-sm ${config.badgeBg} ${config.badgeText}`}>
                        {severityLabel}
                      </span>
                      <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 truncate">
                        {targetName}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-[9px] text-slate-400 whitespace-nowrap shrink-0">
                      <Clock className="w-2.5 h-2.5" />
                      {formatTimeAgo(alert.timestamp)}
                    </div>
                  </div>

                  <h4 className="text-xs font-semibold text-slate-900 dark:text-slate-200 leading-tight mb-1">
                    {alert.title}
                  </h4>

                  <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed mb-2 line-clamp-2">
                    {alert.description}
                  </p>

                  {/* Action Button */}
                  <div className="flex items-center gap-1 text-[10px] font-medium text-indigo-600 dark:text-indigo-400 group-hover:text-indigo-700 dark:group-hover:text-indigo-300 transition-colors">
                    Review Recommendation
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.2);
        }
      `}</style>
    </div>
  );
}
