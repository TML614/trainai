import React from 'react';
import { Target, ArrowRight, Zap, Users, AlertTriangle, TrendingUp, CheckCircle2, Video, BookOpen, UserCog } from 'lucide-react';
import { MOCK_RECOMMENDATIONS, CoachingRecommendation } from '../lib/remiModels';

// Mock mapping from profile_id to name for display
const profileNames: Record<string, string> = {
  'prof_1': 'Sarah Jenkins',
  'prof_2': 'Marcus Chen',
  'prof_3': 'Sales Team',
  'prof_4': 'Engineering Dept'
};

const getRecommendationIcon = (type: CoachingRecommendation['recommendation_type']) => {
  switch (type) {
    case 'training': return BookOpen;
    case 'workflow': return Zap;
    case 'manager_action': return UserCog;
    case 'video_coaching': return Video;
    default: return Target;
  }
};

const getRecommendationColor = (type: CoachingRecommendation['recommendation_type']) => {
  switch (type) {
    case 'training': return 'bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400';
    case 'workflow': return 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400';
    case 'manager_action': return 'bg-amber-100 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400';
    case 'video_coaching': return 'bg-rose-100 dark:bg-rose-500/20 text-rose-600 dark:text-rose-400';
    default: return 'bg-slate-100 dark:bg-slate-500/20 text-slate-600 dark:text-slate-400';
  }
};

const getRecommendationLabel = (type: CoachingRecommendation['recommendation_type']) => {
  switch (type) {
    case 'training': return 'Training';
    case 'workflow': return 'Workflow';
    case 'manager_action': return 'Manager Action';
    case 'video_coaching': return 'Video Coaching';
    default: return 'Action';
  }
};

export default function RemiRecommendedActions() {
  return (
    <div className="bg-white dark:bg-[#111111] rounded-xl border border-slate-200 dark:border-white/10 shadow-sm flex flex-col h-full">
      <div className="p-3 border-b border-slate-100 dark:border-white/5 flex justify-between items-center bg-slate-50 dark:bg-[#161616]">
        <h3 className="text-xs font-semibold text-slate-900 dark:text-slate-200 flex items-center gap-2 uppercase tracking-wider">
          <Target className="w-3.5 h-3.5 text-amber-500" />
          Recommended Actions
        </h3>
        <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 bg-slate-200 dark:bg-white/10 px-1.5 py-0.5 rounded">
          {MOCK_RECOMMENDATIONS.length} PENDING
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-2 custom-scrollbar">
        {MOCK_RECOMMENDATIONS.map((rec) => {
          const Icon = getRecommendationIcon(rec.recommendation_type);
          const colorClass = getRecommendationColor(rec.recommendation_type);
          const label = getRecommendationLabel(rec.recommendation_type);
          const targetName = profileNames[rec.profile_id] || rec.profile_id;

          return (
            <div 
              key={rec.id} 
              className="p-3 rounded-lg border border-slate-100 dark:border-white/5 bg-white dark:bg-[#0a0a0a] hover:bg-slate-50 dark:hover:bg-[#161616] transition-colors group cursor-pointer"
            >
              <div className="flex items-start gap-3">
                <div className={`w-7 h-7 rounded-md flex items-center justify-center flex-shrink-0 mt-0.5 ${colorClass}`}>
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h4 className="text-xs font-semibold text-slate-900 dark:text-slate-200 truncate">{rec.title}</h4>
                    <span className={`text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-sm whitespace-nowrap ${colorClass}`}>
                      {label}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 mb-2 line-clamp-2 leading-relaxed">{rec.description}</p>
                  <div className="flex items-center justify-between mt-auto">
                    <span className="text-[9px] font-mono text-slate-500 dark:text-slate-500 flex items-center gap-1">
                      <Users className="w-2.5 h-2.5" /> {targetName}
                    </span>
                    <button className="text-[10px] font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      Take Action <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                    </button>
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
          background: rgba(156, 163, 175, 0.3);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(156, 163, 175, 0.5);
        }
      `}</style>
    </div>
  );
}
