import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Circle, FileText, UploadCloud, TrendingUp, Users, Calendar, Zap, DollarSign, PlayCircle, Activity, Sparkles } from 'lucide-react';
import Layout from './Layout';
import { AppState } from '../App';
import { getFundingProfile } from '../lib/fundingLogic';
import { PRICING_TIERS } from '../lib/pricing';
import RemiDashboardLayer from './RemiDashboardLayer';
import AICoachingPlayer from './AICoachingPlayer';

export default function Dashboard({ onNavigate, companyData, selectedPackage, role = 'company_admin', theme, onToggleTheme }: { onNavigate: (view: AppState['view']) => void, companyData: any, selectedPackage?: any, role?: AppState['role'], theme?: AppState['theme'], onToggleTheme?: () => void }) {
  const state = companyData.state || 'Ohio';
  const fundingProfile = getFundingProfile(state);

  // Calculate dynamic ROI based on company size
  const size = companyData.employeeCount || '1-10';
  let sizeMultiplier = 5;
  if (size === '11-50') sizeMultiplier = 25;
  if (size === '51-200') sizeMultiplier = 100;
  if (size === '201+') sizeMultiplier = 300;

  const hoursSaved = companyData.demoData?.hoursSaved || sizeMultiplier * 12; // Base hours saved per month
  const annualSavings = companyData.demoData?.revenueImpact || (hoursSaved * 45 * 12); // Assuming $45/hr blended rate
  const adoptionRate = companyData.demoData?.adoption || 45;
  const activeWorkflows = companyData.demoData?.activeWorkflows || 2;

  const pkg = selectedPackage || PRICING_TIERS[1]; // Default to Tier 2 if none selected
  
  // Determine upgrade path
  let upgradeTier = null;
  if (pkg.id === 'tier1') upgradeTier = PRICING_TIERS[1];
  else if (pkg.id === 'tier2') upgradeTier = PRICING_TIERS[2];

  return (
    <Layout currentView="dashboard" onNavigate={onNavigate} role={role} theme={theme} onToggleTheme={onToggleTheme}>
      <div className="max-w-6xl mx-auto space-y-8">
        
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
              {role === 'company_admin' ? `Welcome back, ${companyData.companyName || 'Acme Corp'}` : 
               role === 'team_member' ? 'My Dashboard' : 
               role === 'trainer' ? 'Trainer Dashboard' : 'System Overview'}
            </h1>
            <p className="text-slate-500 dark:text-slate-400">
              {role === 'company_admin' ? "Here's an overview of your AI training program and compliance status." :
               role === 'team_member' ? "Track your progress and access your upcoming training sessions." :
               "Manage your upcoming sessions and track company progress."}
            </p>
          </div>
          <button 
            onClick={() => onNavigate('training')}
            className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-indigo-700 transition-colors shadow-sm w-full sm:w-auto"
          >
            Go to Training Portal
          </button>
        </div>

        {role === 'company_admin' && (
          <div className="space-y-8">
            <RemiDashboardLayer onNavigate={onNavigate} />
            <div className="grid lg:grid-cols-3 gap-8">
              
              {/* Left Column: Progress & Compliance */}
              <div className="lg:col-span-2 space-y-8">
              
              {/* Current Plan & Upgrade Path */}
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

              {/* Training Progress */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
                <h2 className="text-xl font-semibold mb-6 flex items-center gap-2 dark:text-white">
                  <Users className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  Team Training Progress
                </h2>
                
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between text-sm font-medium mb-2">
                      <span className="text-slate-700 dark:text-slate-300">Overall Completion</span>
                      <span className="text-indigo-600 dark:text-indigo-400">{adoptionRate}%</span>
                    </div>
                    <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-600 dark:bg-indigo-500 transition-all duration-1000" style={{ width: `${adoptionRate}%` }} />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-4">
                    <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                      <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">12</div>
                      <div className="text-sm text-slate-500 dark:text-slate-400 font-medium">Employees Enrolled</div>
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                      <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">5</div>
                      <div className="text-sm text-slate-500 dark:text-slate-400 font-medium">Completed Training</div>
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                      <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">32</div>
                      <div className="text-sm text-slate-500 dark:text-slate-400 font-medium">Modules Finished</div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Compliance Checklist (If Funding) */}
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
                      // Simulated status logic based on index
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

            {/* Right Column: Upcoming & ROI */}
            <div className="space-y-8">
              
              {/* Quick Actions */}
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
                <h2 className="text-xl font-semibold mb-6 dark:text-white">Quick Actions</h2>
                <div className="grid grid-cols-2 gap-4">
                  <button onClick={() => onNavigate('training')} className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-500/10 hover:bg-indigo-100 dark:hover:bg-indigo-500/20 text-indigo-700 dark:text-indigo-400 transition-colors text-left flex flex-col items-start gap-2">
                    <PlayCircle className="w-6 h-6" />
                    <span className="font-medium text-sm">Resume Training</span>
                  </button>
                  <button onClick={() => onNavigate('booking')} className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 hover:bg-emerald-100 dark:hover:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 transition-colors text-left flex flex-col items-start gap-2">
                    <Calendar className="w-6 h-6" />
                    <span className="font-medium text-sm">Book Session</span>
                  </button>
                  <button onClick={() => onNavigate('settings')} className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-500/10 hover:bg-blue-100 dark:hover:bg-blue-500/20 text-blue-700 dark:text-blue-400 transition-colors text-left flex flex-col items-start gap-2">
                    <Users className="w-6 h-6" />
                    <span className="font-medium text-sm">Manage Team</span>
                  </button>
                  <button onClick={() => onNavigate('remi')} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors text-left flex flex-col items-start gap-2">
                    <Activity className="w-6 h-6" />
                    <span className="font-medium text-sm">REMi Terminal</span>
                  </button>
                </div>
              </motion.div>

              {/* Upcoming Sessions */}
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
                <h2 className="text-xl font-semibold mb-6 flex items-center gap-2 dark:text-white">
                  <Calendar className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                  Upcoming Sessions
                </h2>
                
                <div className="space-y-4">
                  {[
                    { title: 'AI Automation Kickoff', date: 'Tomorrow, 10:00 AM', type: 'Virtual' },
                    { title: 'Prompt Engineering 101', date: 'Oct 24, 2:00 PM', type: 'Live Stream' },
                  ].map((session, i) => (
                    <div key={i} className="p-4 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-indigo-100 dark:hover:border-indigo-500/30 transition-colors">
                      <h3 className="font-semibold text-slate-900 dark:text-white mb-1">{session.title}</h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">{session.date}</p>
                      <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                        {session.type}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* ROI Tracker */}
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="bg-slate-900 dark:bg-slate-800 rounded-3xl p-8 shadow-sm text-white">
                <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-indigo-400" />
                  Live ROI Tracker
                </h2>
                
                <div className="space-y-6">
                  <div>
                    <div className="text-sm text-slate-400 mb-1">Estimated Hours Saved</div>
                    <div className="text-3xl font-bold text-white flex items-baseline gap-2">
                      {hoursSaved} <span className="text-lg font-medium text-slate-400">hrs/mo</span>
                    </div>
                    <div className="text-xs text-emerald-400 mt-1 flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" /> +15% this month
                    </div>
                  </div>
                  
                  <div className="pt-6 border-t border-slate-800 dark:border-slate-700">
                    <div className="text-sm text-slate-400 mb-1">Estimated Revenue Impact</div>
                    <div className="text-3xl font-bold text-emerald-400 flex items-baseline gap-2">
                      ${(annualSavings / 1000).toFixed(0)}k <span className="text-lg font-medium text-emerald-400/70">/yr</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-6 border-t border-slate-800 dark:border-slate-700">
                    <div>
                      <div className="text-sm text-slate-400 mb-1">Workflows Active</div>
                      <div className="text-2xl font-bold text-white flex items-center gap-2">
                        <Zap className="w-5 h-5 text-yellow-400" /> {activeWorkflows}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-slate-400 mb-1">Team Adoption</div>
                      <div className="text-2xl font-bold text-white flex items-center gap-2">
                        <Users className="w-5 h-5 text-indigo-400" /> {adoptionRate}%
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

            </div>
          </div>
          </div>
        )}

        {role === 'team_member' && (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
                <h2 className="text-xl font-semibold mb-6 dark:text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-indigo-500" />
                  Your AI Coach
                </h2>
                <AICoachingPlayer 
                  videoType="optimization"
                  title="Advanced Agentic Workflows for Top Performers"
                  script="You're in the top 10% for productivity right now—incredible work. Since you've mastered the basics of being a Sr. Account Executive, I want to show you an advanced 'agentic' workflow that top performers use to 10x their output..."
                  duration="2:45"
                />
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
                <h2 className="text-xl font-semibold mb-6 dark:text-white">Up Next</h2>
                <div className="p-6 rounded-2xl border border-indigo-100 dark:border-indigo-500/20 bg-indigo-50/50 dark:bg-indigo-500/5">
                  <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 text-sm font-medium mb-2">
                    <Calendar className="w-4 h-4" /> Today, 2:00 PM
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Introduction to AI Workflows</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">Learn the basics of prompting and how to automate your daily tasks.</p>
                  <button className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors">
                    Join Session
                  </button>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold dark:text-white">Continue Learning</h2>
                  <button onClick={() => onNavigate('training')} className="text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300">View All</button>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div onClick={() => onNavigate('training')} className="p-4 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-indigo-100 dark:hover:border-indigo-500/30 transition-colors cursor-pointer group">
                    <div className="aspect-video bg-slate-100 dark:bg-slate-800 rounded-xl mb-4 relative overflow-hidden">
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                        <PlayCircle className="w-10 h-10 text-white opacity-80 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </div>
                    <h3 className="font-semibold text-slate-900 dark:text-white mb-1">Advanced Prompting</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">15 mins left</p>
                    <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-600 dark:bg-indigo-500 rounded-full" style={{ width: '60%' }}></div>
                    </div>
                  </div>
                  <div onClick={() => onNavigate('training')} className="p-4 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-indigo-100 dark:hover:border-indigo-500/30 transition-colors cursor-pointer group">
                    <div className="aspect-video bg-slate-100 dark:bg-slate-800 rounded-xl mb-4 relative overflow-hidden">
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                        <PlayCircle className="w-10 h-10 text-white opacity-80 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </div>
                    <h3 className="font-semibold text-slate-900 dark:text-white mb-1">AI for Spreadsheets</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">Not started</p>
                    <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-600 dark:bg-indigo-500 rounded-full" style={{ width: '0%' }}></div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
            
            <div className="space-y-8">
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
                <h2 className="text-xl font-semibold mb-6 dark:text-white">Quick Actions</h2>
                <div className="grid grid-cols-2 gap-4">
                  <button onClick={() => onNavigate('training')} className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-500/10 hover:bg-indigo-100 dark:hover:bg-indigo-500/20 text-indigo-700 dark:text-indigo-400 transition-colors text-left flex flex-col items-start gap-2">
                    <PlayCircle className="w-6 h-6" />
                    <span className="font-medium text-sm">Resume</span>
                  </button>
                  <button onClick={() => onNavigate('booking')} className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 hover:bg-emerald-100 dark:hover:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 transition-colors text-left flex flex-col items-start gap-2">
                    <Calendar className="w-6 h-6" />
                    <span className="font-medium text-sm">Book 1:1</span>
                  </button>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
                <h2 className="text-xl font-semibold mb-6 dark:text-white">My Progress</h2>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm font-medium mb-2">
                      <span className="text-slate-700 dark:text-slate-300">Course Completion</span>
                      <span className="text-indigo-600 dark:text-indigo-400">25%</span>
                    </div>
                    <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-600 dark:bg-indigo-500 rounded-full" style={{ width: '25%' }}></div>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                    <div className="text-sm text-slate-500 dark:text-slate-400 mb-1">Current Streak</div>
                    <div className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <Zap className="w-5 h-5 text-yellow-500" /> 3 Days
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        )}

        {role === 'trainer' && (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
                <h2 className="text-xl font-semibold mb-6 dark:text-white">Upcoming Sessions</h2>
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center justify-between p-4 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-indigo-100 dark:hover:border-indigo-500/30 transition-colors">
                      <div>
                        <div className="font-semibold text-slate-900 dark:text-white">Acme Corp - Session {i}</div>
                        <div className="text-sm text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-2">
                          <Calendar className="w-4 h-4" /> Today, {i + 1}:00 PM
                        </div>
                      </div>
                      <button className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg text-sm font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                        Prepare
                      </button>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
            <div className="space-y-8">
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
                <h2 className="text-xl font-semibold mb-6 dark:text-white">Quick Stats</h2>
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                    <div className="text-sm text-slate-500 dark:text-slate-400 mb-1">Active Companies</div>
                    <div className="text-2xl font-bold text-slate-900 dark:text-white">8</div>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                    <div className="text-sm text-slate-500 dark:text-slate-400 mb-1">Average Engagement</div>
                    <div className="text-2xl font-bold text-slate-900 dark:text-white">87%</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        )}

        {role === 'internal_admin' && (
          <div className="space-y-8">
            <RemiDashboardLayer />
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
                <h2 className="text-xl font-semibold mb-6 dark:text-white">System Overview</h2>
                <div className="grid sm:grid-cols-3 gap-4 mb-8">
                  <div className="p-6 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
                    <div className="text-sm text-slate-500 dark:text-slate-400 mb-2">Active Companies</div>
                    <div className="text-3xl font-bold text-slate-900 dark:text-white">142</div>
                    <div className="text-xs text-emerald-500 mt-2 flex items-center gap-1"><TrendingUp className="w-3 h-3" /> +12 this month</div>
                  </div>
                  <div className="p-6 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
                    <div className="text-sm text-slate-500 dark:text-slate-400 mb-2">Total Learners</div>
                    <div className="text-3xl font-bold text-slate-900 dark:text-white">4,892</div>
                    <div className="text-xs text-emerald-500 mt-2 flex items-center gap-1"><TrendingUp className="w-3 h-3" /> +340 this month</div>
                  </div>
                  <div className="p-6 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
                    <div className="text-sm text-slate-500 dark:text-slate-400 mb-2">MRR</div>
                    <div className="text-3xl font-bold text-slate-900 dark:text-white">$124k</div>
                    <div className="text-xs text-emerald-500 mt-2 flex items-center gap-1"><TrendingUp className="w-3 h-3" /> +8% this month</div>
                  </div>
                </div>

                <h3 className="text-lg font-semibold mb-4 dark:text-white">Recent Onboardings</h3>
                <div className="space-y-4">
                  {[
                    { name: 'TechFlow Inc.', state: 'CA', status: 'Active', plan: 'Enterprise' },
                    { name: 'Global Logistics', state: 'OH', status: 'Pending Funding', plan: 'Pro' },
                    { name: 'Nexus Health', state: 'NY', status: 'Active', plan: 'Enterprise' },
                  ].map((company, i) => (
                    <div key={i} className="flex items-center justify-between p-4 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-indigo-100 dark:hover:border-indigo-500/30 transition-colors">
                      <div>
                        <div className="font-semibold text-slate-900 dark:text-white">{company.name}</div>
                        <div className="text-sm text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-2">
                          <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded text-xs">{company.state}</span>
                          <span>{company.plan}</span>
                        </div>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                        company.status === 'Active' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400' : 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400'
                      }`}>
                        {company.status}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
            <div className="space-y-8">
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
                <h2 className="text-xl font-semibold mb-6 dark:text-white">State Funding Status</h2>
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                    <div className="flex justify-between items-center mb-2">
                      <div className="font-medium text-slate-900 dark:text-white">Ohio (TechCred)</div>
                      <div className="text-sm text-emerald-600 dark:text-emerald-400">Active</div>
                    </div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">12 companies pending reimbursement</div>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                    <div className="flex justify-between items-center mb-2">
                      <div className="font-medium text-slate-900 dark:text-white">Massachusetts (WTF)</div>
                      <div className="text-sm text-amber-600 dark:text-amber-400">Closing Soon</div>
                    </div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">Deadline in 5 days</div>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                    <div className="flex justify-between items-center mb-2">
                      <div className="font-medium text-slate-900 dark:text-white">California (ETP)</div>
                      <div className="text-sm text-emerald-600 dark:text-emerald-400">Active</div>
                    </div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">45 companies enrolled</div>
                  </div>
                </div>
                <button className="w-full mt-6 py-3 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-xl font-medium hover:bg-indigo-100 dark:hover:bg-indigo-500/20 transition-colors">
                  Manage Funding Programs
                </button>
              </motion.div>
            </div>
          </div>
          </div>
        )}

      </div>
    </Layout>
  );
}
