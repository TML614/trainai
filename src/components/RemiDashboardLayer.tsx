import React, { useState } from 'react';
import { 
  Activity, TrendingUp, AlertTriangle, 
  CheckCircle2, Clock, Users, Zap, Target, 
  ShieldAlert, Eye, ArrowUpRight, ArrowDownRight,
  MoreHorizontal
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts';
import RemiScoreCard from './RemiScoreCard';
import RemiAlertsPanel from './RemiAlertsPanel';
import RemiEmployeeProfileDrawer from './RemiEmployeeProfileDrawer';
import RemiTeamHeatmap from './RemiTeamHeatmap';
import RemiRecommendedActions from './RemiRecommendedActions';
import RemiWatchlist from './RemiWatchlist';

const mockTrendData = [
  { name: '1', momentum: 40 }, { name: '2', momentum: 42 }, { name: '3', momentum: 45 },
  { name: '4', momentum: 48 }, { name: '5', momentum: 55 }, { name: '6', momentum: 58 },
  { name: '7', momentum: 62 }, { name: '8', momentum: 60 }, { name: '9', momentum: 65 },
  { name: '10', momentum: 68 }, { name: '11', momentum: 72 }, { name: '12', momentum: 75 },
  { name: '13', momentum: 78 }, { name: '14', momentum: 80 }, { name: '15', momentum: 85 },
  { name: '16', momentum: 82 }, { name: '17', momentum: 88 }, { name: '18', momentum: 90 },
  { name: '19', momentum: 92 }, { name: '20', momentum: 95 }, { name: '21', momentum: 94 },
  { name: '22', momentum: 96 }, { name: '23', momentum: 98 }, { name: '24', momentum: 95 },
  { name: '25', momentum: 97 }, { name: '26', momentum: 99 }, { name: '27', momentum: 100 },
  { name: '28', momentum: 98 }, { name: '29', momentum: 96 }, { name: '30', momentum: 98 },
];

const mockWatchlist = [
  { id: 1, name: 'Sales Team', metric: 'Adoption Rate', value: '42%', trend: 'down', change: '-5%' },
  { id: 2, name: 'Sarah Jenkins', metric: 'Engagement', value: '98', trend: 'up', change: '+12' },
  { id: 3, name: 'Marketing Dept', metric: 'Workflows Active', value: '14', trend: 'up', change: '+3' },
];

// Sparkline mock data for the 6 cards
const sparklineMomentum = [40, 45, 42, 55, 68, 75, 82, 80, 84];
const sparklineRisk = [35, 30, 32, 28, 25, 20, 22, 19, 18];
const sparklineEngagement = [60, 65, 70, 75, 80, 85, 88, 90, 92];
const sparklineSentiment = [50, 55, 52, 60, 65, 70, 72, 75, 78];
const sparklineStrength = [70, 72, 75, 78, 80, 82, 85, 86, 88];
const sparklineYield = [1.2, 1.5, 1.8, 2.0, 2.2, 2.5, 2.8, 3.0, 3.2];

export default function RemiDashboardLayer({ onNavigate }: { onNavigate?: (view: any) => void }) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<string | undefined>(undefined);

  const handleOpenDrawer = (name: string) => {
    setSelectedEmployee(name);
    setIsDrawerOpen(true);
  };

  return (
    <div className="mb-10 space-y-4">
      <RemiEmployeeProfileDrawer 
        isOpen={isDrawerOpen} 
        onClose={() => setIsDrawerOpen(false)} 
        employeeName={selectedEmployee} 
      />

      {/* REMi Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 bg-slate-900 dark:bg-[#0a0a0a] rounded-2xl p-6 border border-slate-800 shadow-xl relative overflow-hidden">
        {/* Background subtle glow */}
        <div className="absolute -right-20 -top-20 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex items-center gap-4 relative z-10">
          <div className="w-12 h-12 rounded-xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.2)]">
            <Activity className="w-6 h-6 text-indigo-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
              REMi Intelligence Layer
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 uppercase tracking-wider flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Live
              </span>
            </h2>
            <p className="text-sm text-slate-400 font-medium mt-0.5">Enterprise Performance & Risk Terminal</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3 relative z-10">
          <div className="text-right hidden sm:block">
            <div className="text-xs text-slate-400 font-medium uppercase tracking-wider">System Status</div>
            <div className="text-sm font-bold text-emerald-400">Optimal</div>
          </div>
          <div className="h-8 w-px bg-slate-800 hidden sm:block" />
          <button 
            onClick={() => onNavigate && onNavigate('remi')}
            className="text-sm font-medium text-white bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
          >
            Open Terminal <ArrowUpRight className="w-4 h-4 text-slate-400" />
          </button>
        </div>
      </div>

      {/* Top Row: Score Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <RemiScoreCard 
          friendlyLabel="Momentum" 
          systemName="SYS_MOMENTUM_IDX"
          value="84" 
          trendDirection="up" 
          trendValue="+12%"
          sparklineData={sparklineMomentum}
          status="positive"
          summaryText="Strong upward trajectory across all active teams."
          tooltipText="Measures the velocity of team learning and workflow adoption over the last 30 days."
        />
        <RemiScoreCard 
          friendlyLabel="Risk" 
          systemName="SYS_RISK_LVL"
          value="18" 
          trendDirection="down" 
          trendValue="-4%"
          sparklineData={sparklineRisk}
          status="positive"
          summaryText="Risk profile improving; compliance checks passing."
          tooltipText="Probability of churn, failed compliance, or stalled onboarding."
        />
        <RemiScoreCard 
          friendlyLabel="Engagement" 
          systemName="SYS_ENGAGE_RT"
          value="92" 
          trendDirection="up" 
          trendValue="+5%"
          sparklineData={sparklineEngagement}
          status="positive"
          summaryText="High daily active usage in training modules."
          tooltipText="Active participation in training, portal usage, and coaching sessions."
        />
        <RemiScoreCard 
          friendlyLabel="Sentiment" 
          systemName="SYS_SENTIMENT"
          value="78" 
          trendDirection="up" 
          trendValue="+3%"
          sparklineData={sparklineSentiment}
          status="neutral"
          summaryText="Positive feedback on recent AI workflow rollouts."
          tooltipText="Aggregated sentiment from feedback forms, coaching interactions, and surveys."
        />
        <RemiScoreCard 
          friendlyLabel="Strength" 
          systemName="SYS_STRENGTH"
          value="88" 
          trendDirection="up" 
          trendValue="+2%"
          sparklineData={sparklineStrength}
          status="positive"
          summaryText="Core competencies are solidifying rapidly."
          tooltipText="Consistency in applying learned AI skills to daily workflows."
        />
        <RemiScoreCard 
          friendlyLabel="Yield (ROI)" 
          systemName="SYS_YIELD_EST"
          value="3.2x" 
          trendDirection="up" 
          trendValue="+0.4"
          sparklineData={sparklineYield}
          status="positive"
          summaryText="Estimated return based on time saved and funding."
          tooltipText="Estimated financial return on investment based on hours saved and funding secured."
        />
      </div>

      {/* Second Row: Chart, Alerts, Watchlist */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Trend Chart (Spans 2 cols) */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-slate-400" />
              30-Day Momentum Trend
            </h3>
            <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div>
          <div className="flex-1 min-h-[180px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockTrendData} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorMomentumSm" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.15} />
                <XAxis dataKey="name" hide />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px', color: '#f8fafc', fontSize: '12px' }}
                  itemStyle={{ color: '#f8fafc' }}
                />
                <Area type="monotone" dataKey="momentum" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorMomentumSm)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Alerts Panel */}
        <div className="h-[280px]">
          <RemiAlertsPanel onAlertClick={handleOpenDrawer} />
        </div>

        {/* Watchlist Panel */}
        <div className="h-[280px]">
          <RemiWatchlist onWatchlistClick={(item) => handleOpenDrawer(item.name)} />
        </div>
      </div>

      {/* Third Row: Recommendations, Catalysts, Team Heatmap */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        
        {/* Recommendations */}
        <div>
          <RemiRecommendedActions />
        </div>

        {/* Recent Catalysts */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <Zap className="w-4 h-4 text-indigo-500" />
            Recent Catalysts
          </h3>
          <div className="relative border-l border-slate-200 dark:border-slate-700 ml-2 space-y-4 pb-2">
            <div className="relative pl-4">
              <div className="absolute -left-1.5 top-1 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white dark:border-slate-900" />
              <div className="text-[10px] text-slate-400 font-medium mb-0.5">Today, 9:00 AM</div>
              <div className="text-xs font-semibold text-slate-900 dark:text-white">New Funding Approved</div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400">Ohio TechCred $10k grant secured.</div>
            </div>
            <div className="relative pl-4">
              <div className="absolute -left-1.5 top-1 w-3 h-3 rounded-full bg-indigo-500 border-2 border-white dark:border-slate-900" />
              <div className="text-[10px] text-slate-400 font-medium mb-0.5">Yesterday</div>
              <div className="text-xs font-semibold text-slate-900 dark:text-white">Executive Workshop</div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400">Leadership team completed AI strategy session.</div>
            </div>
          </div>
        </div>

        {/* Team Heatmap */}
        <div className="lg:col-span-2">
          <RemiTeamHeatmap onRowClick={(id, name) => handleOpenDrawer(name)} />
        </div>

      </div>
    </div>
  );
}
