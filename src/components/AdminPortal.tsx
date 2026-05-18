import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Layout from './Layout';
import { 
  Settings, 
  DollarSign, 
  PlayCircle, 
  GitMerge, 
  Building2, 
  BarChart3, 
  LogOut,
  Search,
  Plus,
  MoreVertical,
  CheckCircle2,
  XCircle,
  Edit2,
  Save,
  Trash2,
  X,
  ChevronRight,
  Video
} from 'lucide-react';
import AdminVideoUpload from './AdminVideoUpload';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { cn } from '../lib/utils';
import { AppState } from '../App';
import { PRICING_TIERS } from '../lib/pricing';
import { demoCompanies } from '../data/demoCompanies';

type AdminTab = 'pricing' | 'demo' | 'workflows' | 'funding' | 'companies' | 'analytics' | 'content';

export default function AdminPortal({ 
  onNavigate, 
  onStartDemo,
  currentView = 'admin',
  role = 'internal_admin',
  theme = 'light',
  onToggleTheme
}: { 
  onNavigate: (view: AppState['view']) => void, 
  onStartDemo?: (companyId: string) => void,
  currentView?: AppState['view'],
  role?: AppState['role'],
  theme?: AppState['theme'],
  onToggleTheme?: () => void
}) {
  // Map currentView to activeTab if it's funding or users
  const initialTab = currentView === 'funding' ? 'funding' : currentView === 'users' ? 'companies' : 'analytics';
  const [activeTab, setActiveTab] = useState<AdminTab>(initialTab);

  React.useEffect(() => {
    if (currentView === 'funding') setActiveTab('funding');
    else if (currentView === 'users') setActiveTab('companies');
    else if (currentView === 'admin' && (activeTab === 'funding' || activeTab === 'companies')) setActiveTab('analytics');
  }, [currentView]);

  const tabs = [
    { id: 'analytics', label: 'Overview', icon: BarChart3 },
    { id: 'content', label: 'Content Library', icon: Video },
    { id: 'pricing', label: 'Pricing', icon: DollarSign },
    { id: 'demo', label: 'Demo Mode', icon: PlayCircle },
    { id: 'workflows', label: 'Workflows', icon: GitMerge },
    { id: 'funding', label: 'State Funding', icon: Building2 },
    { id: 'companies', label: 'Companies', icon: Building2 },
  ];

  return (
    <Layout currentView={currentView} onNavigate={onNavigate} role={role} theme={theme} onToggleTheme={onToggleTheme}>
      <div className="flex flex-col md:flex-row font-sans text-slate-900 dark:text-slate-100">
        {/* Admin Sub-navigation */}
        <aside className="w-full md:w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col md:h-[calc(100vh-4rem)] z-10 rounded-l-2xl">
          <div className="h-16 flex items-center px-6 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-slate-900 dark:bg-slate-800 rounded-lg flex items-center justify-center">
                <Settings className="w-5 h-5 text-white" />
              </div>
              <span className="font-semibold text-lg tracking-tight dark:text-white">Admin Tools</span>
            </div>
          </div>
          
          <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as AdminTab)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                  activeTab === tab.id 
                    ? "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white" 
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white"
                )}
              >
                <tab.icon className={cn("w-4 h-4", activeTab === tab.id ? "text-slate-900 dark:text-white" : "text-slate-400")} />
                {tab.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto bg-slate-50/50 dark:bg-slate-950/50 rounded-r-2xl">
          <div className="max-w-6xl mx-auto p-4 md:p-8">
            {activeTab === 'analytics' && <AnalyticsOverview />}
            {activeTab === 'content' && <AdminVideoUpload />}
            {activeTab === 'pricing' && <PricingControlPanel />}
            {activeTab === 'demo' && <DemoModeManager onNavigate={onNavigate} onStartDemo={onStartDemo} />}
            {activeTab === 'workflows' && <WorkflowLibrary />}
            {activeTab === 'funding' && <StateFundingControl />}
            {activeTab === 'companies' && <CompanyManagement />}
          </div>
        </main>
      </div>
    </Layout>
  );
}

// --------------------------------------------------
// 1. PRICING CONTROL PANEL
// --------------------------------------------------
function PricingControlPanel() {
  const [tiers, setTiers] = useState(PRICING_TIERS);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Pricing Control</h2>
          <p className="text-sm text-slate-500 mt-1">Manage tiers, pricing models, and features.</p>
        </div>
        <button className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors flex items-center gap-2">
          <Save className="w-4 h-4" /> Save Changes
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {tiers.map((tier, idx) => (
          <div key={tier.id} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm relative">
            {tier.popular && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-[10px] font-bold uppercase tracking-wider py-1 px-3 rounded-full">
                Most Popular
              </span>
            )}
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Tier Name</label>
                <input 
                  type="text" 
                  defaultValue={tier.name}
                  className="w-full font-bold text-lg border-none p-0 focus:ring-0 text-slate-900 bg-transparent placeholder-slate-300"
                />
              </div>
              
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Price</label>
                <div className="flex items-center gap-2">
                  <span className="text-slate-400">$</span>
                  <input 
                    type="number" 
                    defaultValue={tier.price}
                    className="w-24 font-bold text-2xl border-b border-slate-200 p-0 focus:ring-0 focus:border-indigo-500 text-slate-900 bg-transparent"
                  />
                  <select 
                    defaultValue={tier.priceType}
                    className="text-sm border-none bg-slate-50 rounded-lg py-1 px-2 text-slate-600 focus:ring-0"
                  >
                    <option value="per_employee">/ employee</option>
                    <option value="company_level">flat fee</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Delivery Method</label>
                <input 
                  type="text" 
                  defaultValue={tier.delivery}
                  className="w-full text-sm border-b border-slate-200 p-1 focus:ring-0 focus:border-indigo-500 text-slate-700 bg-transparent"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Min Employees</label>
                  <input 
                    type="number" 
                    defaultValue={tier.minEmployees || 1}
                    className="w-full text-sm border-b border-slate-200 p-1 focus:ring-0 focus:border-indigo-500 text-slate-700 bg-transparent"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Max Employees</label>
                  <input 
                    type="number" 
                    defaultValue={tier.maxEmployees || 9999}
                    className="w-full text-sm border-b border-slate-200 p-1 focus:ring-0 focus:border-indigo-500 text-slate-700 bg-transparent"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <label className="flex items-center justify-between cursor-pointer">
                  <span className="text-sm font-medium text-slate-700">Most Popular Badge</span>
                  <div className={cn("w-10 h-6 rounded-full transition-colors relative", tier.popular ? "bg-indigo-600" : "bg-slate-200")}>
                    <div className={cn("w-4 h-4 bg-white rounded-full absolute top-1 transition-transform", tier.popular ? "translate-x-5" : "translate-x-1")} />
                  </div>
                </label>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// --------------------------------------------------
// 2. DEMO MODE MANAGER
// --------------------------------------------------
function DemoModeManager({ onNavigate, onStartDemo }: { onNavigate: (view: AppState['view']) => void, onStartDemo?: (companyId: string) => void }) {
  const [editingCompany, setEditingCompany] = useState<string | null>(null);
  const [companyToDelete, setCompanyToDelete] = useState<string | null>(null);
  const [refresh, setRefresh] = useState(0);
  
  const activeCompany = demoCompanies.find(c => c.id === editingCompany);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {companyToDelete && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 animate-in zoom-in-95 duration-200">
            <h3 className="text-xl font-bold text-slate-900 mb-2">Delete Demo Company?</h3>
            <p className="text-slate-600 mb-6">
              Are you sure you want to delete this company? This action cannot be undone.
            </p>
            <div className="flex items-center justify-end gap-3">
              <button 
                onClick={() => setCompanyToDelete(null)}
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => {
                  const index = demoCompanies.findIndex(c => c.id === companyToDelete);
                  if (index !== -1) {
                    demoCompanies.splice(index, 1);
                    setRefresh(r => r + 1);
                  }
                  setCompanyToDelete(null);
                }}
                className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-700 transition-colors"
              >
                Delete Company
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Demo Mode Manager</h2>
          <p className="text-sm text-slate-500 mt-1">Configure sample companies for sales demos.</p>
        </div>
        {!editingCompany && (
          <button 
            onClick={() => {
              const newId = `new-company-${Date.now()}`;
              demoCompanies.push({
                id: newId,
                name: 'New Demo Company',
                industry: 'Industry',
                employeeCount: '11-50',
                state: 'California',
                painPoints: ['Pain point 1', 'Pain point 2'],
                goals: ['Goal 1', 'Goal 2'],
                demoSummary: 'Summary of the demo workflows...',
                recommendedTier: 'Tier 2',
                demoData: {
                  adoption: 85,
                  hoursSaved: 120,
                  revenueImpact: 45000
                }
              } as any);
              setEditingCompany(newId);
              setRefresh(r => r + 1);
            }}
            className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors flex items-center gap-2"
          >
            <Plus className="w-4 h-4" /> Add Demo Company
          </button>
        )}
      </div>

      {editingCompany && activeCompany ? (
        <form 
          className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden animate-in slide-in-from-right-8 duration-300"
          onSubmit={(e) => {
            e.preventDefault();
            const formData = new FormData(e.currentTarget);
            const action = (e.nativeEvent as SubmitEvent).submitter?.getAttribute('value');
            
            // Mutate the imported array directly to persist in memory
            const index = demoCompanies.findIndex(c => c.id === editingCompany);
            if (index !== -1) {
              demoCompanies[index] = {
                ...demoCompanies[index],
                name: formData.get('name') as string,
                industry: formData.get('industry') as string,
                employeeCount: formData.get('employeeCount') as string,
                state: formData.get('state') as string,
                painPoints: (formData.get('painPoints') as string).split('\n').filter(Boolean),
                goals: (formData.get('goals') as string).split('\n').filter(Boolean),
                demoSummary: formData.get('demoSummary') as string,
                recommendedTier: formData.get('recommendedTier') as string,
                demoData: {
                  ...demoCompanies[index].demoData,
                  adoption: Number(formData.get('adoption')),
                  hoursSaved: Number(formData.get('hoursSaved')),
                  revenueImpact: Number(formData.get('revenueImpact')),
                }
              };
            }
            
            if (action === 'preview') {
              if (onStartDemo && activeCompany) {
                onStartDemo(activeCompany.id);
              } else {
                onNavigate('landing');
              }
            } else {
              setEditingCompany(null);
              setRefresh(r => r + 1);
            }
          }}
        >
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/50">
            <div className="flex items-center gap-3">
              <button 
                type="button"
                onClick={() => setEditingCompany(null)}
                className="p-1.5 hover:bg-slate-200 rounded-md text-slate-500 transition-colors"
              >
                <ChevronRight className="w-5 h-5 rotate-180" />
              </button>
              <h3 className="text-lg font-bold text-slate-900">Edit {activeCompany.name}</h3>
            </div>
            <div className="flex items-center gap-2">
              <button 
                type="button"
                onClick={() => setEditingCompany(null)}
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
              >
                Cancel
              </button>
              <button 
                type="submit"
                className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors flex items-center gap-2"
              >
                <Save className="w-4 h-4" /> Save Company
              </button>
            </div>
          </div>
          
          <div className="p-6 grid md:grid-cols-2 gap-8">
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Company Name</label>
                <input 
                  type="text" 
                  name="name"
                  defaultValue={activeCompany.name}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Industry</label>
                <input 
                  type="text" 
                  name="industry"
                  defaultValue={activeCompany.industry}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Employee Count</label>
                <input 
                  type="text" 
                  name="employeeCount"
                  defaultValue={activeCompany.employeeCount}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">State</label>
                <input 
                  type="text" 
                  name="state"
                  defaultValue={activeCompany.state}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
            </div>
            
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Pain Points (One per line)</label>
                <textarea 
                  name="painPoints"
                  defaultValue={activeCompany.painPoints.join('\n')}
                  rows={3}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Goals (One per line)</label>
                <textarea 
                  name="goals"
                  defaultValue={activeCompany.goals.join('\n')}
                  rows={3}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Workflow Summary</label>
                <textarea 
                  name="demoSummary"
                  defaultValue={activeCompany.demoSummary}
                  rows={4}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
                />
              </div>
            </div>
          </div>
          
          <div className="p-6 border-t border-slate-100 bg-slate-50/50 grid md:grid-cols-2 gap-8">
            <div className="space-y-5">
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">ROI & Recommendations</h4>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Recommended Tier</label>
                <select 
                  name="recommendedTier"
                  defaultValue={(activeCompany as any).recommendedTier || 'Tier 2'}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
                >
                  <option value="Tier 1">Tier 1</option>
                  <option value="Tier 2">Tier 2</option>
                  <option value="Tier 3">Tier 3</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Adoption Rate (%)</label>
                  <input 
                    type="number" 
                    name="adoption"
                    defaultValue={activeCompany.demoData.adoption}
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Hours Saved</label>
                  <input 
                    type="number" 
                    name="hoursSaved"
                    defaultValue={activeCompany.demoData.hoursSaved}
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-1">Revenue Impact ($)</label>
                  <input 
                    type="number" 
                    name="revenueImpact"
                    defaultValue={activeCompany.demoData.revenueImpact}
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                </div>
              </div>
            </div>
            <div className="flex items-end pb-1">
              <button 
                type="submit"
                name="action"
                value="preview"
                className="w-full bg-indigo-50 text-indigo-700 border border-indigo-100 px-4 py-3 rounded-xl text-sm font-medium hover:bg-indigo-100 transition-colors flex items-center justify-center gap-2"
              >
                <PlayCircle className="w-5 h-5" /> Preview Demo Experience
              </button>
            </div>
          </div>
        </form>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500">
              <tr>
                <th className="px-6 py-4 font-medium">Company Name</th>
                <th className="px-6 py-4 font-medium">Industry</th>
                <th className="px-6 py-4 font-medium">Size</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {demoCompanies.map((company) => (
                <tr key={company.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4 font-medium text-slate-900">{company.name}</td>
                  <td className="px-6 py-4 text-slate-600">{company.industry}</td>
                  <td className="px-6 py-4 text-slate-600">{company.employeeCount}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => {
                          if (onStartDemo) {
                            onStartDemo(company.id);
                          } else {
                            onNavigate('landing');
                          }
                        }}
                        className="p-1.5 text-slate-400 hover:text-indigo-600 rounded-md hover:bg-indigo-50" 
                        title="Preview Demo"
                      >
                        <PlayCircle className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => setEditingCompany(company.id)}
                        className="p-1.5 text-slate-400 hover:text-slate-900 rounded-md hover:bg-slate-100" 
                        title="Edit Company"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => setCompanyToDelete(company.id)}
                        className="p-1.5 text-slate-400 hover:text-red-600 rounded-md hover:bg-red-50" 
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// --------------------------------------------------
// 3. WORKFLOW LIBRARY
// --------------------------------------------------
function WorkflowLibrary() {
  const [workflows, setWorkflows] = useState([
    { id: 1, name: 'Automated Client Onboarding', industry: 'Professional Services', dept: 'Operations', status: 'Active', tags: ['Onboarding', 'Automation', 'Client Success'] },
    { id: 2, name: 'AI-Powered Lead Scoring', industry: 'B2B SaaS', dept: 'Sales', status: 'Active', tags: ['Sales', 'Lead Gen', 'Scoring'] },
    { id: 3, name: 'Support Ticket Triage', industry: 'E-commerce', dept: 'Customer Success', status: 'Draft', tags: ['Support', 'Triage', 'Zendesk'] },
    { id: 4, name: 'Contract Analysis', industry: 'Legal', dept: 'Legal', status: 'Active', tags: ['Legal', 'Contracts', 'Review'] },
  ]);

  const [editingWorkflow, setEditingWorkflow] = useState<number | null>(null);
  const activeWorkflow = workflows.find(w => w.id === editingWorkflow);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Workflow Library</h2>
          <p className="text-sm text-slate-500 mt-1">Manage AI workflows for the recommendation engine.</p>
        </div>
        {!editingWorkflow && (
          <button className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors flex items-center gap-2">
            <Plus className="w-4 h-4" /> New Workflow
          </button>
        )}
      </div>

      {editingWorkflow && activeWorkflow ? (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden animate-in slide-in-from-right-8 duration-300">
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/50">
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setEditingWorkflow(null)}
                className="p-1.5 hover:bg-slate-200 rounded-md text-slate-500 transition-colors"
              >
                <ChevronRight className="w-5 h-5 rotate-180" />
              </button>
              <h3 className="text-lg font-bold text-slate-900">Edit Workflow</h3>
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setEditingWorkflow(null)}
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => setEditingWorkflow(null)}
                className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors flex items-center gap-2"
              >
                <Save className="w-4 h-4" /> Save Workflow
              </button>
            </div>
          </div>
          
          <div className="p-6 grid md:grid-cols-2 gap-8">
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Workflow Name</label>
                <input 
                  type="text" 
                  defaultValue={activeWorkflow.name}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Industry</label>
                  <input 
                    type="text" 
                    defaultValue={activeWorkflow.industry}
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Department</label>
                  <input 
                    type="text" 
                    defaultValue={activeWorkflow.dept}
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
                <select 
                  defaultValue={activeWorkflow.status}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                >
                  <option value="Active">Active</option>
                  <option value="Draft">Draft</option>
                  <option value="Archived">Archived</option>
                </select>
              </div>
            </div>
            
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Tags (Comma separated)</label>
                <input 
                  type="text" 
                  defaultValue={activeWorkflow.tags?.join(', ')}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                />
                <div className="flex flex-wrap gap-2 mt-3">
                  {activeWorkflow.tags?.map(tag => (
                    <span key={tag} className="px-2.5 py-1 bg-slate-100 text-slate-600 rounded-md text-xs font-medium border border-slate-200">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Description / Prompt Template</label>
                <textarea 
                  placeholder="Enter the prompt template or description for this workflow..."
                  rows={4}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
                />
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {workflows.map(wf => (
            <div 
              key={wf.id} 
              onClick={() => setEditingWorkflow(wf.id)}
              className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
            >
              <div className="flex justify-between items-start mb-4">
                <div className={cn("px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider", wf.status === 'Active' ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600")}>
                  {wf.status}
                </div>
                <button className="text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity hover:text-slate-900">
                  <Edit2 className="w-4 h-4" />
                </button>
              </div>
              <h3 className="font-semibold text-slate-900 mb-1">{wf.name}</h3>
              <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
                <span>{wf.industry}</span>
                <span>•</span>
                <span>{wf.dept}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {wf.tags?.slice(0, 3).map(tag => (
                  <span key={tag} className="px-2 py-0.5 bg-slate-50 text-slate-500 rounded text-[10px] font-medium border border-slate-100">
                    {tag}
                  </span>
                ))}
                {(wf.tags?.length || 0) > 3 && (
                  <span className="px-2 py-0.5 bg-slate-50 text-slate-500 rounded text-[10px] font-medium border border-slate-100">
                    +{(wf.tags?.length || 0) - 3}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// --------------------------------------------------
// 4. STATE FUNDING CONTROL
// --------------------------------------------------
function StateFundingControl() {
  const [states, setStates] = useState([
    { 
      id: 'oh', name: 'Ohio', status: 'Active', range: '80% - 100%', program: 'TechCred',
      eligibility: 'W2 employees, Ohio residents',
      compliance: ['Pre-approval application', 'Complete training within 6 months', 'Submit certificates'],
      deadline: 'Bi-monthly application windows',
      responsibilities: 'Pay upfront, submit for reimbursement within 30 days of completion.'
    },
    { 
      id: 'ma', name: 'Massachusetts', status: 'Active', range: '50% - 100%', program: 'Workforce Training Fund',
      eligibility: 'For-profit companies paying into WTFP',
      compliance: ['Certificate of Good Standing', 'Detailed training plan'],
      deadline: 'Rolling applications',
      responsibilities: 'Pay upfront, submit quarterly reimbursement requests.'
    },
    { 
      id: 'tx', name: 'Texas', status: 'Active', range: 'Up to $2k/emp', program: 'Skills Development Fund',
      eligibility: 'Partner with public community or technical college',
      compliance: ['Custom training curriculum', 'Wage requirements'],
      deadline: 'Rolling',
      responsibilities: 'Collaborate with college partner for administration.'
    },
    { 
      id: 'ca', name: 'California', status: 'Inactive', range: '$0', program: 'None',
      eligibility: '', compliance: [], deadline: '', responsibilities: ''
    },
  ]);

  const [editingState, setEditingState] = useState<string | null>(null);

  const activeState = states.find(s => s.id === editingState);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">State Funding Control</h2>
          <p className="text-sm text-slate-500 mt-1">Manage reimbursement logic and compliance steps per state.</p>
        </div>
        {!editingState && (
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search states..." 
              className="pl-9 pr-4 py-2 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-slate-900 outline-none w-64"
            />
          </div>
        )}
      </div>

      {editingState && activeState ? (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden animate-in slide-in-from-right-8 duration-300">
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/50">
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setEditingState(null)}
                className="p-1.5 hover:bg-slate-200 rounded-md text-slate-500 transition-colors"
              >
                <ChevronRight className="w-5 h-5 rotate-180" />
              </button>
              <h3 className="text-lg font-bold text-slate-900">Edit {activeState.name} Funding</h3>
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setEditingState(null)}
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => setEditingState(null)}
                className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors flex items-center gap-2"
              >
                <Save className="w-4 h-4" /> Save Configuration
              </button>
            </div>
          </div>
          
          <div className="p-6 grid md:grid-cols-2 gap-8">
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
                <select 
                  defaultValue={activeState.status}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Program Name</label>
                <input 
                  type="text" 
                  defaultValue={activeState.program}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Reimbursement Range</label>
                <input 
                  type="text" 
                  defaultValue={activeState.range}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Deadlines</label>
                <input 
                  type="text" 
                  defaultValue={activeState.deadline}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
            </div>
            
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Eligibility Rules</label>
                <textarea 
                  defaultValue={activeState.eligibility}
                  rows={2}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Employer Responsibilities</label>
                <textarea 
                  defaultValue={activeState.responsibilities}
                  rows={2}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Compliance Steps (One per line)</label>
                <textarea 
                  defaultValue={activeState.compliance.join('\n')}
                  rows={4}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
                />
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500">
              <tr>
                <th className="px-6 py-4 font-medium">State</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Program Name</th>
                <th className="px-6 py-4 font-medium">Reimbursement</th>
                <th className="px-6 py-4 font-medium text-right">Edit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {states.map((state) => (
                <tr key={state.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-900">{state.name}</td>
                  <td className="px-6 py-4">
                    <span className={cn("inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium", state.status === 'Active' ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600")}>
                      {state.status === 'Active' ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                      {state.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{state.program}</td>
                  <td className="px-6 py-4 text-slate-600">{state.range}</td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => setEditingState(state.id)}
                      className="text-indigo-600 hover:text-indigo-800 font-medium text-sm px-3 py-1.5 rounded-md hover:bg-indigo-50 transition-colors"
                    >
                      Configure
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// --------------------------------------------------
// 5. COMPANY MANAGEMENT
// --------------------------------------------------
function CompanyManagement() {
  const companies = [
    { name: 'Acme Corp', tier: 'AI Transformation', status: 'Active', progress: 65, roi: '$120k', lastActive: '2 hours ago' },
    { name: 'Globex Inc', tier: 'AI Workflow Training', status: 'Lead', progress: 0, roi: 'Pending', lastActive: '1 day ago' },
    { name: 'Soylent Corp', tier: 'AI Access', status: 'Completed', progress: 100, roi: '$45k', lastActive: '1 week ago' },
    { name: 'Initech', tier: 'AI Transformation', status: 'Active', progress: 30, roi: '$200k', lastActive: '5 mins ago' },
    { name: 'Umbrella Corp', tier: 'AI Access', status: 'Active', progress: 15, roi: '$12k', lastActive: '3 days ago' },
    { name: 'Massive Dynamic', tier: 'AI Workflow Training', status: 'Lead', progress: 0, roi: 'Pending', lastActive: '4 hours ago' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Company Management</h2>
          <p className="text-sm text-slate-500 mt-1">Track client progress, ROI, and tier status.</p>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search companies..." 
              className="pl-9 pr-4 py-2 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-slate-900 outline-none w-64"
            />
          </div>
          <button className="px-4 py-2 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
            Export CSV
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500">
            <tr>
              <th className="px-6 py-4 font-medium">Company</th>
              <th className="px-6 py-4 font-medium">Tier</th>
              <th className="px-6 py-4 font-medium">Status</th>
              <th className="px-6 py-4 font-medium">Progress</th>
              <th className="px-6 py-4 font-medium">Est. ROI</th>
              <th className="px-6 py-4 font-medium">Last Active</th>
              <th className="px-6 py-4 font-medium text-right"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {companies.map((company, i) => (
              <tr key={i} className="hover:bg-slate-50/50 transition-colors cursor-pointer group">
                <td className="px-6 py-4 font-medium text-slate-900">{company.name}</td>
                <td className="px-6 py-4 text-slate-600">{company.tier}</td>
                <td className="px-6 py-4">
                  <span className={cn(
                    "px-2.5 py-1 rounded-full text-xs font-medium",
                    company.status === 'Active' ? "bg-indigo-50 text-indigo-700" :
                    company.status === 'Completed' ? "bg-emerald-50 text-emerald-700" :
                    "bg-amber-50 text-amber-700"
                  )}>
                    {company.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-slate-900 rounded-full" style={{ width: `${company.progress}%` }} />
                    </div>
                    <span className="text-xs text-slate-500">{company.progress}%</span>
                  </div>
                </td>
                <td className="px-6 py-4 font-medium text-emerald-600">{company.roi}</td>
                <td className="px-6 py-4 text-slate-500 text-xs">{company.lastActive}</td>
                <td className="px-6 py-4 text-right">
                  <button className="text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity hover:text-slate-900">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// --------------------------------------------------
// 6. ANALYTICS OVERVIEW
// --------------------------------------------------
function AnalyticsOverview() {
  const stats = [
    { label: 'Total Companies', value: '142', trend: '+12%', positive: true },
    { label: 'Active Users', value: '3,845', trend: '+24%', positive: true },
    { label: 'Avg. Annual ROI', value: '$185k', trend: '+5%', positive: true },
    { label: 'Reimbursement Secured', value: '$2.4M', trend: '+18%', positive: true },
  ];

  const tierData = [
    { name: 'AI Access', value: 45 },
    { name: 'AI Workflow Training', value: 65 },
    { name: 'AI Transformation', value: 32 },
  ];
  const COLORS = ['#6366f1', '#10b981', '#f59e0b'];

  const industryData = [
    { name: 'Prof. Services', value: 48 },
    { name: 'Manufacturing', value: 35 },
    { name: 'Healthcare', value: 28 },
    { name: 'Finance', value: 22 },
    { name: 'Retail', value: 15 },
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Analytics Overview</h2>
        <p className="text-sm text-slate-500 mt-1">Platform performance and high-level metrics.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <div className="text-sm font-medium text-slate-500 mb-2">{stat.label}</div>
            <div className="flex items-end justify-between">
              <div className="text-3xl font-bold text-slate-900">{stat.value}</div>
              <div className={cn("text-sm font-medium", stat.positive ? "text-emerald-600" : "text-red-600")}>
                {stat.trend}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm h-96 flex flex-col">
          <h3 className="font-semibold text-slate-900 mb-4">Tier Distribution</h3>
          <div className="flex-1 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={tierData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={110}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {tierData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value: number) => [`${value} Companies`, 'Count']}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-6 mt-4">
            {tierData.map((entry, index) => (
              <div key={entry.name} className="flex items-center gap-2 text-sm text-slate-600">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                {entry.name}
              </div>
            ))}
          </div>
        </div>
        
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm h-96 flex flex-col">
          <h3 className="font-semibold text-slate-900 mb-4">Top Industries</h3>
          <div className="flex-1 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={industryData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#64748b' }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#64748b' }}
                />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="value" fill="#0f172a" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
