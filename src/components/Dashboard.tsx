import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Circle, FileText, UploadCloud, TrendingUp, Users, Calendar, Zap, DollarSign, PlayCircle, Video, Bot, BarChart2, Award, ArrowRight } from 'lucide-react';
import Layout from './Layout';
import { AppState } from '../App';
import { getFundingProfile } from '../lib/fundingLogic';
import { PRICING_TIERS } from '../lib/pricing';

export default function Dashboard({ onNavigate, companyData, selectedPackage, role = 'company_admin', theme, onToggleTheme }: { onNavigate: (view: AppState['view']) => void, companyData: any, selectedPackage?: any, role?: AppState['role'], theme?: AppState['theme'], onToggleTheme?: () => void }) {
  const state = companyData.state || 'Ohio';
  const fundingProfile = getFundingProfile(state);

  const size = companyData.employeeCount || '1-10';
  let sizeMultiplier = 5;
  if (size === '11-50') sizeMultiplier = 25;
  if (size === '51-200') sizeMultiplier = 100;
  if (size === '201+') sizeMultiplier = 300;

  const hoursSaved = companyData.demoData?.hoursSaved || sizeMultiplier * 12;
  const annualSavings = companyData.demoData?.revenueImpact || (hoursSaved * 45 * 12);
  const adoptionRate = companyData.demoData?.adoption || 0;

  const pkg = selectedPackage || PRICING_TIERS[1];
  
  let upgradeTier = null;
  if (pkg.id === 'tier1') upgradeTier = PRICING_TIERS[1];
  else if (pkg.id === 'tier2') upgradeTier = PRICING_TIERS[2];

  const completionStats = {
    enrolled: companyData.demoData ? 12 : 0,
    completed: companyData.demoData ? 5 : 0,
    modulesFinished: companyData.demoData ? 32 : 0,
  };

  return (
    <Layout currentView="dashboard" onNavigate={onNavigate} role={role} theme={theme} onToggleTheme={onToggleTheme}>
      <div className="max-w-6xl mx-auto space-y-8">
        
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
              {role === 'company_admin' ? `Welcome back, ${companyData.companyName || 'Admin'}` : 
               role === 'team_member' ? 'My Dashboard' : 
               role === 'trainer' ? 'Trainer Dashboard' : 'System Overview'}
            </h1>
            <p className="text-slate-500 dark:text-slate-400">
              {role === 'company_admin' ? "Here's an overview of your team's AI training progress." :
               role === 'team_member' ? "Track your progress and access your upcoming training modules." :
               "Manage your content and track company-wide progress."}
            </p>
          </div>
          <button 
            onClick={() => onNavigate('training')}
            className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-indigo-700 transition-colors shadow-sm w-full sm:w-auto flex items-center justify-center gap-2"
          >
            <PlayCircle className="w-4 h-4" />
            Open Video Library
          </button>
        </div>

        {role === 'company_admin' && (
          <div className="space-y-8">

            {/* Top KPI Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0 }} className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-100 dark:border-slate-800 shadow-sm">
                <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-500/10 rounded-xl flex items-center justify-center mb-3">
                  <Users className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                </div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white">{completionStats.enrolled}</div>
                <div className="text-sm text-slate-500 dark:text-slate-400 mt-1">Employees Enrolled</div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-100 dark:border-slate-800 shadow-sm">
                <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-500/10 rounded-xl flex items-center justify-center mb-3">
                  <Award className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white">{completionStats.completed}</div>
                <div className="text-sm text-slate-500 dark:text-slate-400 mt-1">Fully Certified</div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-100 dark:border-slate-800 shadow-sm">
                <div className="w-10 h-10 bg-violet-100 dark:bg-violet-500/10 rounded-xl flex items-center justify-center mb-3">
                  <Video className="w-5 h-5 text-violet-600 dark:text-violet-400" />
                </div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white">{completionStats.modulesFinished}</div>
                <div className="text-sm text-slate-500 dark:text-slate-400 mt-1">Modules Completed</div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-100 dark:border-slate-800 shadow-sm">
                <div className="w-10 h-10 bg-amber-100 dark:bg-amber-500/10 rounded-xl flex items-center justify-center mb-3">
                  <TrendingUp className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                </div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white">{adoptionRate}%</div>
                <div className="text-sm text-slate-500 dark:text-slate-400 mt-1">Team Completion Rate</div>
              </motion.div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">

                {/* Current Plan */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row gap-6 justify-between items-start sm:items-center">
                  <div className="flex-1">
                    <div className="text-sm text-slate-500 dark:text-slate-400 mb-1">Current Plan</div>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-2">
                      {pkg.name}
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-xs font-bold uppercase">
                        Active
                      </span>
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">{pkg.description}</p>
                    <ul className="space-y-2">
                      {pkg.features.slice(0, 3).map((feature: string, idx: number) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  {upgradeTier && (
                    <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-4 border border-slate-200 dark:border-slate-700 sm:max-w-xs w-full">
                      <div className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider mb-1">Upgrade Available</div>
                      <div className="font-semibold text-slate-900 dark:text-white mb-2">{upgradeTier.name}</div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">Unlock {upgradeTier.features[1].toLowerCase()} and more.</p>
                      <button className="w-full py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-lg text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                        View Upgrade Options
                      </button>
                    </div>
                  )}
                </motion.div>

                {/* Team Training Progress */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-semibold flex items-center gap-2 dark:text-white">
                      <Users className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                      Team Training Progress
                    </h2>
                    <button onClick={() => onNavigate('remi')} className="text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 flex items-center gap-1">
                      Full report <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                  
                  {adoptionRate === 0 ? (
                    <div className="text-center py-8">
                      <Bot className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
                      <p className="text-slate-500 dark:text-slate-400 font-medium mb-1">No training started yet</p>
                      <p className="text-sm text-slate-400 dark:text-slate-500 mb-4">Invite your team to start their first AI training module.</p>
                      <button onClick={() => onNavigate('users')} className="text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 flex items-center gap-1 mx-auto">
                        Invite team members <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      <div>
                        <div className="flex justify-between text-sm font-medium mb-2">
                          <span className="text-slate-700 dark:text-slate-300">Overall Completion Rate</span>
                          <span className="text-indigo-600 dark:text-indigo-400">{adoptionRate}%</span>
                        </div>
                        <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                          <div className="h-full bg-indigo-600 dark:bg-indigo-500 transition-all duration-1000" style={{ width: `${adoptionRate}%` }} />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-3 gap-4">
                        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                          <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">{completionStats.enrolled}</div>
                          <div className="text-sm text-slate-500 dark:text-slate-400 font-medium">Enrolled</div>
                        </div>
                        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                          <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">{completionStats.completed}</div>
                          <div className="text-sm text-slate-500 dark:text-slate-400 font-medium">Certified</div>
                        </div>
                        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                          <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">{completionStats.modulesFinished}</div>
                          <div className="text-sm text-slate-500 dark:text-slate-400 font-medium">Modules Done</div>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>

                {/* State Funding Compliance */}
                {fundingProfile.isAvailable && (
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
                    <div className="flex justify-between items-start mb-6">
                      <h2 className="text-xl font-semibold flex items-center gap-2 dark:text-white">
                        <FileText className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                        {fundingProfile.programName} Compliance
                      </h2>
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-xs font-bold uppercase">
                        On Track
                      </span>
                    </div>

                    <div className="space-y-4">
                      {fundingProfile.complianceSteps.map((task, i) => {
                        let status = 'pending';
                        if (i < 2) status = 'done';
                        else if (i === 2) status = 'in-progress';

                        return (
                        <div key={i} className="flex items-center gap-4 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
                          {status === 'done' ? (
                            <CheckCircle2 className="w-6 h-6 text-emerald-500 flex-shrink-0" />
                          ) : status === 'in-progress' ? (
                            <div className="w-6 h-6 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin flex-shrink-0" />
                          ) : (
                            <Circle className="w-6 h-6 text-slate-300 dark:text-slate-600 flex-shrink-0" />
                          )}
                          <span className={`font-medium ${status === 'done' ? 'text-slate-500 dark:text-slate-400 line-through' : 'text-slate-900 dark:text-white'}`}>
                            {task}
                          </span>
                          
                          {status === 'pending' && i === 3 && (
                            <button className="ml-auto flex items-center gap-2 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 bg-indigo-50 dark:bg-indigo-500/10 px-3 py-1.5 rounded-lg">
                              <UploadCloud className="w-4 h-4" /> Upload
                            </button>
                          )}
                        </div>
                      )})}
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Right Column */}
              <div className="space-y-8">
                
                {/* Quick Actions */}
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
                  <h2 className="text-xl font-semibold mb-6 dark:text-white">Quick Actions</h2>
                  <div className="grid grid-cols-2 gap-4">
                    <button onClick={() => onNavigate('training')} className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-500/10 hover:bg-indigo-100 dark:hover:bg-indigo-500/20 text-indigo-700 dark:text-indigo-400 transition-colors text-left flex flex-col items-start gap-2">
                      <PlayCircle className="w-6 h-6" />
                      <span className="font-medium text-sm">Video Library</span>
                    </button>
                    <button onClick={() => onNavigate('booking')} className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 hover:bg-emerald-100 dark:hover:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 transition-colors text-left flex flex-col items-start gap-2">
                      <Calendar className="w-6 h-6" />
                      <span className="font-medium text-sm">Schedule Session</span>
                    </button>
                    <button onClick={() => onNavigate('users')} className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-500/10 hover:bg-blue-100 dark:hover:bg-blue-500/20 text-blue-700 dark:text-blue-400 transition-colors text-left flex flex-col items-start gap-2">
                      <Users className="w-6 h-6" />
                      <span className="font-medium text-sm">Manage Team</span>
                    </button>
                    <button onClick={() => onNavigate('remi')} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors text-left flex flex-col items-start gap-2">
                      <BarChart2 className="w-6 h-6" />
                      <span className="font-medium text-sm">Progress Report</span>
                    </button>
                  </div>
                </motion.div>

                {/* Featured Module */}
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2 dark:text-white">
                    <Bot className="w-5 h-5 text-indigo-500" />
                    Start Here
                  </h2>
                  <div 
                    onClick={() => onNavigate('training')}
                    className="group cursor-pointer"
                  >
                    <div className="aspect-video bg-slate-100 dark:bg-slate-800 rounded-2xl mb-4 relative overflow-hidden">
                      <img src="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover opacity-80" alt="Featured module" />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                        <PlayCircle className="w-12 h-12 text-white opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all" />
                      </div>
                      <div className="absolute bottom-2 left-2 flex items-center gap-1 bg-black/60 backdrop-blur-sm rounded-full px-2 py-0.5">
                        <Bot className="w-3 h-3 text-indigo-400" />
                        <span className="text-[10px] text-white font-medium">AI Instructor</span>
                      </div>
                    </div>
                    <h3 className="font-semibold text-slate-900 dark:text-white mb-1">AI Foundations: ChatGPT for Daily Work</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">32 min · Beginner · 4 modules</p>
                  </div>
                </motion.div>

                {/* ROI Tracker */}
                {adoptionRate > 0 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="bg-slate-900 dark:bg-slate-800 rounded-3xl p-8 shadow-sm text-white">
                    <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-indigo-400" />
                      Estimated ROI
                    </h2>
                    
                    <div className="space-y-6">
                      <div>
                        <div className="text-sm text-slate-400 mb-1">Hours Saved (Projected)</div>
                        <div className="text-3xl font-bold text-white flex items-baseline gap-2">
                          {hoursSaved} <span className="text-lg font-medium text-slate-400">hrs/mo</span>
                        </div>
                      </div>
                      
                      <div className="pt-6 border-t border-slate-800 dark:border-slate-700">
                        <div className="text-sm text-slate-400 mb-1">Annual Revenue Impact</div>
                        <div className="text-3xl font-bold text-emerald-400 flex items-baseline gap-2">
                          ${(annualSavings / 1000).toFixed(0)}k <span className="text-lg font-medium text-emerald-400/70">/yr</span>
                        </div>
                      </div>

                      <div className="pt-6 border-t border-slate-800 dark:border-slate-700">
                        <div className="text-sm text-slate-400 mb-1">Team Completion</div>
                        <div className="text-2xl font-bold text-white flex items-center gap-2">
                          <Users className="w-5 h-5 text-indigo-400" /> {adoptionRate}%
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        )}

        {role === 'team_member' && (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
                <h2 className="text-xl font-semibold mb-6 dark:text-white flex items-center gap-2">
                  <Bot className="w-5 h-5 text-indigo-500" />
                  Pick Up Where You Left Off
                </h2>
                <div 
                  onClick={() => onNavigate('training')}
                  className="group cursor-pointer bg-slate-50 dark:bg-slate-800 rounded-2xl p-4 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                >
                  <div className="aspect-video bg-slate-200 dark:bg-slate-700 rounded-xl mb-4 relative overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover opacity-70" alt="Featured" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <PlayCircle className="w-12 h-12 text-white opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all" />
                    </div>
                    <div className="absolute bottom-2 left-2 flex items-center gap-1 bg-black/60 backdrop-blur-sm rounded-full px-2 py-0.5">
                      <Bot className="w-3 h-3 text-indigo-400" />
                      <span className="text-[10px] text-white font-medium">AI Instructor</span>
                    </div>
                  </div>
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-1">AI Foundations: ChatGPT for Daily Work</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">32 min · Beginner · 4 modules</p>
                  <div className="h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-600 dark:bg-indigo-500 rounded-full" style={{ width: '40%' }} />
                  </div>
                  <p className="text-xs text-slate-400 mt-1">40% complete</p>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold dark:text-white">Continue Learning</h2>
                  <button onClick={() => onNavigate('training')} className="text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300">View All</button>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { title: 'Automating Repetitive Tasks', duration: '48 min', progress: 0, image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800' },
                    { title: 'AI-Powered Sales Outreach', duration: '28 min', progress: 0, image: 'https://images.unsplash.com/photo-1552581234-26160f608093?auto=format&fit=crop&q=80&w=800' },
                  ].map((v, i) => (
                    <div key={i} onClick={() => onNavigate('training')} className="p-4 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-indigo-100 dark:hover:border-indigo-500/30 transition-colors cursor-pointer group">
                      <div className="aspect-video bg-slate-100 dark:bg-slate-800 rounded-xl mb-4 relative overflow-hidden">
                        <img src={v.image} className="w-full h-full object-cover opacity-80" alt={v.title} />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                          <PlayCircle className="w-10 h-10 text-white opacity-80 group-hover:opacity-100 transition-opacity" />
                        </div>
                      </div>
                      <h3 className="font-semibold text-slate-900 dark:text-white mb-1 text-sm">{v.title}</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">{v.duration} · Not started</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
            
            <div className="space-y-8">
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
                <h2 className="text-xl font-semibold mb-6 dark:text-white">My Progress</h2>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm font-medium mb-2">
                      <span className="text-slate-700 dark:text-slate-300">Modules Completed</span>
                      <span className="text-indigo-600 dark:text-indigo-400">1/8</span>
                    </div>
                    <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-600 dark:bg-indigo-500 rounded-full" style={{ width: '12%' }} />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 text-center">
                      <div className="text-xl font-bold text-slate-900 dark:text-white">0</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">Badges</div>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 text-center">
                      <div className="text-xl font-bold text-slate-900 dark:text-white">0</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">Day Streak</div>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
                <h2 className="text-xl font-semibold mb-4 dark:text-white">Quick Actions</h2>
                <div className="space-y-2">
                  <button onClick={() => onNavigate('training')} className="w-full p-3 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 hover:bg-indigo-100 dark:hover:bg-indigo-500/20 text-indigo-700 dark:text-indigo-400 transition-colors text-left flex items-center gap-3">
                    <PlayCircle className="w-5 h-5" />
                    <span className="font-medium text-sm">Browse Library</span>
                  </button>
                  <button onClick={() => onNavigate('booking')} className="w-full p-3 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 hover:bg-emerald-100 dark:hover:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 transition-colors text-left flex items-center gap-3">
                    <Calendar className="w-5 h-5" />
                    <span className="font-medium text-sm">Book a 1:1 Session</span>
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        )}

        {(role === 'trainer' || role === 'internal_admin') && (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
                <h2 className="text-xl font-semibold mb-6 dark:text-white">Platform Overview</h2>
                <div className="grid sm:grid-cols-3 gap-4">
                  {[
                    { label: 'Active Companies', value: '48', icon: Users, color: 'indigo' },
                    { label: 'Total Learners', value: '1,240', icon: Users, color: 'emerald' },
                    { label: 'Modules Published', value: '8', icon: Video, color: 'violet' },
                  ].map((stat, i) => (
                    <div key={i} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-800">
                      <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">{stat.value}</div>
                      <div className="text-sm text-slate-500 dark:text-slate-400">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
            <div className="space-y-8">
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
                <h2 className="text-xl font-semibold mb-4 dark:text-white">Quick Actions</h2>
                <div className="space-y-2">
                  <button onClick={() => onNavigate('training')} className="w-full p-3 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 hover:bg-indigo-100 dark:hover:bg-indigo-500/20 text-indigo-700 dark:text-indigo-400 transition-colors text-left flex items-center gap-3">
                    <Video className="w-5 h-5" />
                    <span className="font-medium text-sm">Content Library</span>
                  </button>
                  <button onClick={() => onNavigate('admin')} className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors text-left flex items-center gap-3">
                    <BarChart2 className="w-5 h-5" />
                    <span className="font-medium text-sm">Admin Portal</span>
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
