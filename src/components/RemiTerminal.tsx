import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Activity, TrendingUp, TrendingDown, AlertTriangle, 
  CheckCircle2, Clock, Users, Zap, Target, 
  ShieldAlert, Eye, ArrowUpRight, ArrowDownRight,
  Filter, Search, MoreHorizontal
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import Layout from './Layout';
import { AppState } from '../App';
import RemiScoreCard from './RemiScoreCard';
import RemiAlertsPanel from './RemiAlertsPanel';
import RemiRecommendedActions from './RemiRecommendedActions';
import RemiTeamHeatmap from './RemiTeamHeatmap';
import RemiEmployeeProfileDrawer from './RemiEmployeeProfileDrawer';
import RemiCoachingQueue from './RemiCoachingQueue';
import RemiWatchlist from './RemiWatchlist';

const mockTrendData = [
  { name: 'Mon', engagement: 65, momentum: 40 },
  { name: 'Tue', engagement: 70, momentum: 45 },
  { name: 'Wed', engagement: 68, momentum: 55 },
  { name: 'Thu', engagement: 85, momentum: 70 },
  { name: 'Fri', engagement: 92, momentum: 84 },
];

const mockWatchlist = [
  { id: 1, name: 'Sarah Jenkins', metric: 'Momentum Drop', value: '42', trend: 'down', change: '-15%', type: 'employee' },
  { id: 2, name: 'Engineering Team', metric: 'Engagement Spike', value: '94', trend: 'up', change: '+22%', type: 'team' },
  { id: 3, name: 'Compliance Module', metric: 'Completion Rate', value: '68%', trend: 'down', change: '-5%', type: 'module' },
];

export default function RemiTerminal({ 
  onNavigate, 
  currentView,
  role, 
  theme, 
  onToggleTheme 
}: { 
  onNavigate: (view: AppState['view']) => void, 
  currentView?: AppState['view'],
  role?: AppState['role'], 
  theme?: AppState['theme'], 
  onToggleTheme?: () => void 
}) {
  const [timeRange, setTimeRange] = useState('7D');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState('Sarah Jenkins');

  const handleRowClick = (id: string, name: string, type: 'team' | 'employee') => {
    if (type === 'employee') {
      setSelectedEmployee(name);
      setIsDrawerOpen(true);
    }
  };

  const handleAlertClick = (target: string) => {
    setSelectedEmployee(target);
    setIsDrawerOpen(true);
  };

  const handleWatchlistClick = (item: any) => {
    if (item.type === 'employee') {
      setSelectedEmployee(item.name);
      setIsDrawerOpen(true);
    }
  };

  const renderContent = () => {
    switch (currentView) {
      case 'remi-signals':
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Intelligence Signals</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="h-96">
                <RemiTeamHeatmap onRowClick={handleRowClick} />
              </div>
              <div className="h-96">
                <RemiRecommendedActions />
              </div>
            </div>
          </div>
        );
      case 'remi-alerts':
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Live Alerts</h2>
            <div className="h-[600px]">
              <RemiAlertsPanel onAlertClick={handleAlertClick} />
            </div>
          </div>
        );
      case 'remi-watchlists':
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Watchlists</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="h-[400px]">
                <RemiWatchlist onWatchlistClick={handleWatchlistClick} />
              </div>
            </div>
          </div>
        );
      case 'remi-coaching':
        return (
          <div className="space-y-6">
            <RemiCoachingQueue />
          </div>
        );
      case 'remi-insights':
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Deep Insights</h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-white dark:bg-[#0a0a0a] rounded-2xl p-6 border border-slate-200 dark:border-white/10 shadow-sm">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-lg font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-slate-400" />
                    Momentum vs Engagement
                  </h2>
                  <button className="p-2 hover:bg-slate-100 dark:hover:bg-white/5 rounded-lg transition-colors text-slate-500">
                    <MoreHorizontal className="w-5 h-5" />
                  </button>
                </div>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={mockTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorMomentum" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="colorEngagement" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.2} />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                      <RechartsTooltip 
                        contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px', color: '#f8fafc' }}
                        itemStyle={{ color: '#f8fafc' }}
                      />
                      <Area type="monotone" dataKey="momentum" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorMomentum)" />
                      <Area type="monotone" dataKey="engagement" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorEngagement)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        );
      case 'remi':
      default:
        return (
          <div className="space-y-6">
            {/* Top Score Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <RemiScoreCard 
                friendlyLabel="Momentum Score" 
                systemName="SYS_MOMENTUM_IDX"
                value="84/100" 
                trendValue="+12" 
                trendDirection="up" 
                summaryText="Velocity of team learning and workflow adoption."
                status="positive"
                sparklineData={[40, 45, 55, 70, 84]}
                tooltipText="Measures the velocity of team learning and workflow adoption over the last 30 days."
              />
              <RemiScoreCard 
                friendlyLabel="Engagement Index" 
                systemName="SYS_ENGAGE_RT"
                value="92/100" 
                trendValue="+5" 
                trendDirection="up" 
                summaryText="Active participation in training and portal usage."
                status="neutral"
                sparklineData={[65, 70, 68, 85, 92]}
                tooltipText="Active participation in training, portal usage, and coaching sessions."
              />
              <RemiScoreCard 
                friendlyLabel="Risk Score" 
                systemName="SYS_RISK_LVL"
                value="18/100" 
                trendValue="-4" 
                trendDirection="down" 
                summaryText="Probability of churn or failed compliance."
                status="positive"
                sparklineData={[25, 22, 28, 20, 18]}
                tooltipText="Probability of churn, failed compliance, or stalled onboarding."
              />
            </div>

            {/* Main Terminal Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Left Column: Charts & Insights (Spans 2 cols) */}
              <div className="lg:col-span-2 space-y-6">
                
                {/* Trend Chart */}
                <div className="bg-white dark:bg-[#0a0a0a] rounded-2xl p-6 border border-slate-200 dark:border-white/10 shadow-sm">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-lg font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-slate-400" />
                      Momentum vs Engagement
                    </h2>
                    <button className="p-2 hover:bg-slate-100 dark:hover:bg-white/5 rounded-lg transition-colors text-slate-500">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={mockTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                          <linearGradient id="colorMomentum" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                          </linearGradient>
                          <linearGradient id="colorEngagement" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.2} />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                        <RechartsTooltip 
                          contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px', color: '#f8fafc' }}
                          itemStyle={{ color: '#f8fafc' }}
                        />
                        <Area type="monotone" dataKey="momentum" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorMomentum)" />
                        <Area type="monotone" dataKey="engagement" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorEngagement)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Team Heatmap */}
                <div className="h-[400px]">
                  <RemiTeamHeatmap onRowClick={handleRowClick} />
                </div>

              </div>

              {/* Right Column: Watchlist & Alerts */}
              <div className="space-y-6">
                
                {/* Recommended Actions */}
                <div className="h-[350px]">
                  <RemiRecommendedActions />
                </div>

                {/* Alerts Panel */}
                <div className="h-[350px]">
                  <RemiAlertsPanel onAlertClick={handleAlertClick} />
                </div>

              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <Layout currentView={currentView || 'remi'} onNavigate={onNavigate} role={role} theme={theme} onToggleTheme={onToggleTheme}>
      {/* Force dark mode feel for REMi by wrapping in a dark container if not already dark, 
          but we'll rely on the app's dark mode or just use very dark slate colors for the terminal itself. */}
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Terminal Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Activity className="w-5 h-5 text-indigo-500" />
              <span className="text-xs font-bold tracking-widest text-indigo-500 uppercase">REMi Intelligence</span>
            </div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Performance Terminal</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Real-time workforce analytics and predictive insights.</p>
          </div>
          
          <div className="flex items-center gap-2 bg-white dark:bg-[#0a0a0a] p-1 rounded-lg border border-slate-200 dark:border-white/10 shadow-sm">
            {['1D', '7D', '1M', '3M', 'YTD'].map(range => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                  timeRange === range 
                    ? 'bg-indigo-50 dark:bg-[#1a1a1a] text-indigo-700 dark:text-white border border-slate-200 dark:border-white/10 shadow-sm' 
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-[#111111]'
                }`}
              >
                {range}
              </button>
            ))}
          </div>
        </div>

        {renderContent()}

      </div>

      <RemiEmployeeProfileDrawer 
        isOpen={isDrawerOpen} 
        onClose={() => setIsDrawerOpen(false)} 
        employeeName={selectedEmployee} 
      />
    </Layout>
  );
}
