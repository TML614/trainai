import React, { useState, useMemo } from 'react';
import { Users, ArrowUpRight, ArrowDownRight, ArrowUpDown, Filter, ChevronDown, Search, BarChart2 } from 'lucide-react';

type SortField = 'name' | 'momentum' | 'risk' | 'engagement' | 'sentiment' | 'yield';
type SortOrder = 'asc' | 'desc';
type ViewType = 'team' | 'employee';

const mockData = [
  { id: 't1', name: 'Sales', type: 'team', department: 'Sales', momentum: 88, risk: 12, engagement: 94, sentiment: 82, yield: 4.2 },
  { id: 't2', name: 'Marketing', type: 'team', department: 'Marketing', momentum: 92, risk: 8, engagement: 96, sentiment: 88, yield: 5.1 },
  { id: 't3', name: 'Engineering', type: 'team', department: 'Engineering', momentum: 75, risk: 25, engagement: 80, sentiment: 70, yield: 3.8 },
  { id: 't4', name: 'Support', type: 'team', department: 'Support', momentum: 60, risk: 45, engagement: 65, sentiment: 55, yield: 2.1 },
  { id: 't5', name: 'HR', type: 'team', department: 'HR', momentum: 85, risk: 15, engagement: 90, sentiment: 85, yield: 3.5 },
  { id: 't6', name: 'Finance', type: 'team', department: 'Finance', momentum: 80, risk: 18, engagement: 85, sentiment: 78, yield: 3.9 },
  { id: 'e1', name: 'Sarah Jenkins', type: 'employee', department: 'Sales', momentum: 95, risk: 5, engagement: 98, sentiment: 90, yield: 5.5 },
  { id: 'e2', name: 'John Doe', type: 'employee', department: 'Support', momentum: 45, risk: 60, engagement: 50, sentiment: 40, yield: 1.5 },
  { id: 'e3', name: 'Alice Smith', type: 'employee', department: 'Engineering', momentum: 82, risk: 15, engagement: 88, sentiment: 80, yield: 4.0 },
  { id: 'e4', name: 'Bob Johnson', type: 'employee', department: 'Marketing', momentum: 90, risk: 10, engagement: 92, sentiment: 85, yield: 4.8 },
  { id: 'e5', name: 'Michael Brown', type: 'employee', department: 'Sales', momentum: 78, risk: 22, engagement: 85, sentiment: 75, yield: 3.6 },
  { id: 'e6', name: 'Emily Davis', type: 'employee', department: 'HR', momentum: 88, risk: 12, engagement: 90, sentiment: 88, yield: 4.1 },
];

// Helper to determine color intensity based on value (0-100)
// For risk, lower is better (green). For others, higher is better (green).
const getHeatmapColor = (value: number, isRisk: boolean = false) => {
  const normalized = isRisk ? 100 - value : value;
  
  if (normalized >= 85) return 'bg-emerald-500 text-white border-emerald-600';
  if (normalized >= 70) return 'bg-emerald-400/80 text-emerald-950 border-emerald-500/50';
  if (normalized >= 60) return 'bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 border-slate-300 dark:border-slate-600';
  if (normalized >= 50) return 'bg-amber-400/80 text-amber-950 border-amber-500/50';
  if (normalized >= 40) return 'bg-amber-500 text-white border-amber-600';
  if (normalized >= 30) return 'bg-rose-400/80 text-rose-950 border-rose-500/50';
  if (normalized >= 20) return 'bg-rose-500 text-white border-rose-600';
  return 'bg-rose-600 text-white border-rose-700';
};

export default function RemiTeamHeatmap({ onRowClick }: { onRowClick?: (id: string, name: string, type: 'team' | 'employee') => void }) {
  const [sortField, setSortField] = useState<SortField>('momentum');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const [viewType, setViewType] = useState<ViewType>('team');
  const [departmentFilter, setDepartmentFilter] = useState<string>('All');
  const [dateRange, setDateRange] = useState<string>('30D');

  const filteredData = useMemo(() => {
    return mockData.filter(d => d.type === viewType && (departmentFilter === 'All' || d.department === departmentFilter));
  }, [viewType, departmentFilter]);

  const sortedData = useMemo(() => {
    return [...filteredData].sort((a, b) => {
      const aVal = a[sortField];
      const bVal = b[sortField];
      if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });
  }, [filteredData, sortField, sortOrder]);

  const highPerformers = filteredData.filter(d => d.momentum >= 85).length;
  const atRisk = filteredData.filter(d => d.risk >= 30).length;
  const avgMomentum = Math.round(filteredData.reduce((acc, d) => acc + d.momentum, 0) / (filteredData.length || 1));
  const riskDistribution = {
    low: filteredData.filter(d => d.risk < 20).length,
    medium: filteredData.filter(d => d.risk >= 20 && d.risk < 40).length,
    high: filteredData.filter(d => d.risk >= 40).length,
  };

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return <ArrowUpDown className="w-3 h-3 opacity-30" />;
    return sortOrder === 'asc' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />;
  };

  return (
    <div className="bg-white dark:bg-[#0a0a0a] rounded-2xl p-5 border border-slate-200 dark:border-white/10 shadow-sm overflow-hidden flex flex-col h-full">
      <div className="flex flex-col xl:flex-row xl:justify-between xl:items-center gap-4 mb-6">
        <h3 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
          <BarChart2 className="w-4 h-4 text-indigo-500" />
          Intelligence Heatmap
        </h3>
        
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center bg-slate-100 dark:bg-[#111111] border border-slate-200 dark:border-white/5 rounded-lg p-1">
            <button 
              onClick={() => setViewType('team')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${viewType === 'team' ? 'bg-white dark:bg-[#1a1a1a] text-slate-900 dark:text-white shadow-sm border border-slate-200 dark:border-white/10' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'}`}
            >
              Teams
            </button>
            <button 
              onClick={() => setViewType('employee')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${viewType === 'employee' ? 'bg-white dark:bg-[#1a1a1a] text-slate-900 dark:text-white shadow-sm border border-slate-200 dark:border-white/10' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'}`}
            >
              Employees
            </button>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="relative">
              <select 
                value={departmentFilter}
                onChange={(e) => setDepartmentFilter(e.target.value)}
                className="appearance-none bg-slate-50 dark:bg-[#111111] border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 text-xs rounded-lg pl-3 pr-8 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="All">All Departments</option>
                <option value="Sales">Sales</option>
                <option value="Marketing">Marketing</option>
                <option value="Engineering">Engineering</option>
                <option value="Support">Support</option>
                <option value="HR">HR</option>
                <option value="Finance">Finance</option>
              </select>
              <ChevronDown className="w-3 h-3 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
            
            <div className="relative">
              <select 
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="appearance-none bg-slate-50 dark:bg-[#111111] border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 text-xs rounded-lg pl-3 pr-8 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="7D">Last 7 Days</option>
                <option value="30D">Last 30 Days</option>
                <option value="90D">Last 90 Days</option>
                <option value="YTD">Year to Date</option>
              </select>
              <ChevronDown className="w-3 h-3 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {/* Summary Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        <div className="bg-slate-50 dark:bg-[#111111] rounded-xl p-3 border border-slate-100 dark:border-white/5">
          <div className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">High Performers</div>
          <div className="text-xl font-bold text-emerald-600 dark:text-emerald-400">{highPerformers}</div>
        </div>
        <div className="bg-slate-50 dark:bg-[#111111] rounded-xl p-3 border border-slate-100 dark:border-white/5">
          <div className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">At-Risk</div>
          <div className="text-xl font-bold text-rose-600 dark:text-rose-400">{atRisk}</div>
        </div>
        <div className="bg-slate-50 dark:bg-[#111111] rounded-xl p-3 border border-slate-100 dark:border-white/5">
          <div className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Avg Momentum</div>
          <div className="text-xl font-bold text-slate-900 dark:text-white">{avgMomentum}</div>
        </div>
        <div className="bg-slate-50 dark:bg-[#111111] rounded-xl p-3 border border-slate-100 dark:border-white/5">
          <div className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Risk Dist (L/M/H)</div>
          <div className="text-xl font-bold text-slate-900 dark:text-white flex gap-1.5">
            <span className="text-emerald-500">{riskDistribution.low}</span><span className="text-slate-300 dark:text-slate-600">/</span>
            <span className="text-amber-500">{riskDistribution.medium}</span><span className="text-slate-300 dark:text-slate-600">/</span>
            <span className="text-rose-500">{riskDistribution.high}</span>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-x-auto custom-scrollbar">
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead>
            <tr>
              <th 
                className="pb-3 text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider whitespace-nowrap cursor-pointer hover:text-slate-700 dark:hover:text-slate-300 transition-colors"
                onClick={() => handleSort('name')}
              >
                <div className="flex items-center gap-1">
                  {viewType === 'team' ? 'Team' : 'Employee'} <SortIcon field="name" />
                </div>
              </th>
              <th 
                className="pb-3 text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-center w-20 cursor-pointer hover:text-slate-700 dark:hover:text-slate-300 transition-colors"
                onClick={() => handleSort('momentum')}
              >
                <div className="flex items-center justify-center gap-1">
                  Momentum <SortIcon field="momentum" />
                </div>
              </th>
              <th 
                className="pb-3 text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-center w-20 cursor-pointer hover:text-slate-700 dark:hover:text-slate-300 transition-colors"
                onClick={() => handleSort('risk')}
              >
                <div className="flex items-center justify-center gap-1">
                  Risk <SortIcon field="risk" />
                </div>
              </th>
              <th 
                className="pb-3 text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-center w-20 cursor-pointer hover:text-slate-700 dark:hover:text-slate-300 transition-colors"
                onClick={() => handleSort('engagement')}
              >
                <div className="flex items-center justify-center gap-1">
                  Engage <SortIcon field="engagement" />
                </div>
              </th>
              <th 
                className="pb-3 text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-center w-20 cursor-pointer hover:text-slate-700 dark:hover:text-slate-300 transition-colors"
                onClick={() => handleSort('sentiment')}
              >
                <div className="flex items-center justify-center gap-1">
                  Sentiment <SortIcon field="sentiment" />
                </div>
              </th>
              <th 
                className="pb-3 text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-center w-20 cursor-pointer hover:text-slate-700 dark:hover:text-slate-300 transition-colors"
                onClick={() => handleSort('yield')}
              >
                <div className="flex items-center justify-center gap-1">
                  Yield <SortIcon field="yield" />
                </div>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-white/5">
            {sortedData.map((item) => (
              <tr 
                key={item.id} 
                className={`hover:bg-slate-50 dark:hover:bg-[#111111] transition-colors group ${onRowClick ? 'cursor-pointer' : ''}`}
                onClick={() => onRowClick && onRowClick(item.id, item.name, item.type as 'team' | 'employee')}
              >
                <td className="py-2.5 pr-4">
                  <div className="text-xs font-medium text-slate-900 dark:text-slate-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors whitespace-nowrap">
                    {item.name}
                  </div>
                  {viewType === 'employee' && (
                    <div className="text-[10px] text-slate-500 dark:text-slate-400">{item.department}</div>
                  )}
                </td>
                <td className="py-2.5 px-1">
                  <div className={`text-xs font-mono font-bold text-center py-1.5 border rounded-md ${getHeatmapColor(item.momentum)}`}>
                    {item.momentum}
                  </div>
                </td>
                <td className="py-2.5 px-1">
                  <div className={`text-xs font-mono font-bold text-center py-1.5 border rounded-md ${getHeatmapColor(item.risk, true)}`}>
                    {item.risk}
                  </div>
                </td>
                <td className="py-2.5 px-1">
                  <div className={`text-xs font-mono font-bold text-center py-1.5 border rounded-md ${getHeatmapColor(item.engagement)}`}>
                    {item.engagement}
                  </div>
                </td>
                <td className="py-2.5 px-1">
                  <div className={`text-xs font-mono font-bold text-center py-1.5 border rounded-md ${getHeatmapColor(item.sentiment)}`}>
                    {item.sentiment}
                  </div>
                </td>
                <td className="py-2.5 px-1">
                  <div className={`text-xs font-mono font-bold text-center py-1.5 border rounded-md bg-slate-100 dark:bg-[#161616] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-white/10`}>
                    {item.yield}x
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="mt-4 pt-4 border-t border-slate-100 dark:border-white/5 flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-sm bg-rose-500" /> Critical</div>
          <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-sm bg-amber-500" /> Warning</div>
          <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-sm bg-emerald-500" /> Optimal</div>
        </div>
        <div>Updated just now</div>
      </div>
    </div>
  );
}
