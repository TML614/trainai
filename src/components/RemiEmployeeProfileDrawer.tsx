import React, { useState } from 'react';
import { 
  X, Sparkles, TrendingUp, Activity, 
  Target, Zap, ShieldAlert, ArrowUpRight, 
  ArrowDownRight, Clock, BookOpen, ChevronRight,
  MessageSquare, PlayCircle
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts';
import AICoachingPlayer from './AICoachingPlayer';

interface RemiEmployeeProfileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  employeeName?: string;
}

const mockTrendData = [
  { day: '1', momentum: 65, engagement: 70 },
  { day: '5', momentum: 68, engagement: 72 },
  { day: '10', momentum: 75, engagement: 80 },
  { day: '15', momentum: 82, engagement: 85 },
  { day: '20', momentum: 80, engagement: 88 },
  { day: '25', momentum: 88, engagement: 95 },
  { day: '30', momentum: 94, engagement: 98 },
];

const mockCatalysts = [
  { id: 1, type: 'positive', title: 'Completed Advanced Prompting', time: '2 days ago', desc: 'Finished module in top 10% of cohort time.' },
  { id: 2, type: 'neutral', title: 'Role Change: Sr. Account Exec', time: '1 week ago', desc: 'Promoted to senior role; new workflows assigned.' },
  { id: 3, type: 'positive', title: 'Usage Spike Detected', time: '2 weeks ago', desc: 'Daily active usage of AI CRM tools increased by 45%.' },
];

const mockTraining = [
  { id: 1, title: 'AI-Assisted Negotiation', progress: 85, status: 'In Progress' },
  { id: 2, title: 'Automated Follow-ups', progress: 100, status: 'Completed' },
];

export default function RemiEmployeeProfileDrawer({ isOpen, onClose, employeeName = "Sarah Jenkins" }: RemiEmployeeProfileDrawerProps) {
  const [showCoaching, setShowCoaching] = useState(false);

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 w-full max-w-[480px] bg-[#0a0a0a] border-l border-white/10 z-50 shadow-2xl flex flex-col transform transition-transform duration-300 ease-in-out translate-x-0">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-white/10 bg-white/[0.02]">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-indigo-500/20">
                {employeeName.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-[#0a0a0a] rounded-full" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white tracking-tight leading-tight">{employeeName}</h2>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-xs font-medium text-slate-400">Sr. Account Executive</span>
                <span className="w-1 h-1 rounded-full bg-slate-600" />
                <span className="text-xs font-medium text-slate-400">Sales Team</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setShowCoaching(true)}
              className="p-2 rounded-lg bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 transition-colors flex items-center gap-2 text-xs font-bold uppercase tracking-wider"
            >
              <PlayCircle className="w-4 h-4" /> Coach
            </button>
            <button 
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-5 space-y-6">
          
          {/* Status & AI Insight */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Rising Star
                </span>
                <span className="px-2 py-1 rounded bg-white/5 border border-white/10 text-slate-300 text-[10px] font-bold uppercase tracking-wider">
                  High Yield
                </span>
              </div>
            </div>

            <div className="relative p-4 rounded-xl bg-indigo-500/5 border border-indigo-500/20">
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-indigo-500/10 to-transparent opacity-50 pointer-events-none rounded-xl" />
              <div className="relative z-10 flex gap-3">
                <Sparkles className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-semibold text-indigo-300 uppercase tracking-wider mb-1">REMi Insight</h4>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Sarah is demonstrating exceptional momentum following her recent promotion. Her engagement with the AI-Assisted Negotiation module correlates with a 22% increase in her close rate over the past 14 days. 
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-2 gap-3">
            <MetricBox label="Momentum" value="94" trend="+12" isPositive={true} icon={Activity} />
            <MetricBox label="Engagement" value="98" trend="+5" isPositive={true} icon={Zap} />
            <MetricBox label="Risk" value="12" trend="-8" isPositive={true} icon={ShieldAlert} inverse />
            <MetricBox label="Sentiment" value="88" trend="+2" isPositive={true} icon={MessageSquare} />
            <MetricBox label="Est. Yield" value="4.5x" trend="+0.8" isPositive={true} icon={Target} className="col-span-2" />
          </div>

          {/* 30-Day Trend Chart */}
          <div className="p-4 rounded-xl bg-[#111111] border border-white/5">
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
              <TrendingUp className="w-3.5 h-3.5" />
              30-Day Trajectory
            </h4>
            <div className="h-[140px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockTrendData} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorMomentum" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorEngagement" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.2} />
                  <XAxis dataKey="day" hide />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} />
                  <RechartsTooltip 
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px', color: '#f8fafc', fontSize: '12px' }}
                    itemStyle={{ color: '#f8fafc' }}
                  />
                  <Area type="monotone" dataKey="momentum" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorMomentum)" name="Momentum" />
                  <Area type="monotone" dataKey="engagement" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorEngagement)" name="Engagement" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="flex items-center justify-center gap-4 mt-3">
              <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-medium">
                <div className="w-2 h-2 rounded-full bg-indigo-500" /> Momentum
              </div>
              <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-medium">
                <div className="w-2 h-2 rounded-full bg-emerald-500" /> Engagement
              </div>
            </div>
          </div>

          {/* Recent Catalysts */}
          <div>
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Zap className="w-3.5 h-3.5" />
              Recent Catalysts
            </h4>
            <div className="space-y-0 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-800 before:to-transparent">
              {mockCatalysts.map((catalyst, i) => (
                <div key={catalyst.id} className="relative flex items-start justify-between gap-4 pb-4 last:pb-0">
                  <div className="absolute left-0 w-4 h-4 rounded-full bg-[#0a0a0a] border-2 border-slate-700 flex items-center justify-center mt-1 z-10">
                    <div className={`w-1.5 h-1.5 rounded-full ${catalyst.type === 'positive' ? 'bg-emerald-500' : 'bg-indigo-500'}`} />
                  </div>
                  <div className="pl-8 w-full">
                    <div className="flex items-center justify-between mb-0.5">
                      <h5 className="text-xs font-semibold text-slate-200">{catalyst.title}</h5>
                      <span className="text-[10px] text-slate-500">{catalyst.time}</span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed">{catalyst.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Training Progress */}
          <div>
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
              <BookOpen className="w-3.5 h-3.5" />
              Active Training
            </h4>
            <div className="space-y-3">
              {mockTraining.map(course => (
                <div key={course.id} className="p-3 rounded-lg bg-white/5 border border-white/5">
                  <div className="flex items-center justify-between mb-2">
                    <h5 className="text-xs font-medium text-slate-200">{course.title}</h5>
                    <span className="text-[10px] font-bold text-slate-400">{course.progress}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${course.progress === 100 ? 'bg-emerald-500' : 'bg-indigo-500'}`} 
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="p-5 border-t border-white/10 bg-[#0a0a0a] grid grid-cols-2 gap-3">
          <button className="px-4 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white transition-colors flex items-center justify-center gap-2">
            View Full History
          </button>
          <button className="px-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white transition-colors flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20">
            Assign Advanced Track
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
      
      {/* Coaching Modal */}
      {showCoaching && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
          <AICoachingPlayer 
            videoType="optimization"
            title="Advanced Agentic Workflows for Top Performers"
            script={`Hi ${employeeName.split(' ')[0]}, you're in the top 10% for productivity right now—incredible work. Since you've mastered the basics of being a Sr. Account Executive, I want to show you an advanced 'agentic' workflow that top performers use to 10x their output...`}
            duration="2:45"
            onClose={() => setShowCoaching(false)}
          />
        </div>
      )}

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
    </>
  );
}

function MetricBox({ label, value, trend, isPositive, icon: Icon, inverse, className = '' }: any) {
  const positiveColor = inverse ? 'text-rose-400 bg-rose-500/10' : 'text-emerald-400 bg-emerald-500/10';
  const negativeColor = inverse ? 'text-emerald-400 bg-emerald-500/10' : 'text-rose-400 bg-rose-500/10';
  const trendColor = isPositive ? positiveColor : negativeColor;

  return (
    <div className={`p-3 rounded-xl bg-[#111111] border border-white/5 flex flex-col gap-2 ${className}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-slate-400">
          <Icon className="w-3.5 h-3.5" />
          <span className="text-[10px] font-semibold uppercase tracking-wider">{label}</span>
        </div>
        <div className={`flex items-center gap-0.5 text-[10px] font-bold px-1.5 py-0.5 rounded ${trendColor}`}>
          {isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
          {trend}
        </div>
      </div>
      <div className="text-2xl font-bold font-mono text-white tracking-tight">
        {value}
      </div>
    </div>
  );
}
