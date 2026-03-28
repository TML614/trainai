import React from 'react';
import { motion } from 'motion/react';
import { 
  CheckCircle2, 
  TrendingUp, 
  Clock, 
  DollarSign, 
  ShieldCheck, 
  AlertCircle, 
  Zap,
  ArrowRight,
  GitMerge,
  MonitorPlay
} from 'lucide-react';
import { cn } from '../lib/utils';
import { getFundingProfile } from '../lib/fundingLogic';
import { recommendTier } from '../lib/pricing';

export default function RecommendationPage({ companyData, onSelectPackage }: { companyData: any, onSelectPackage: (pkg: any) => void }) {
  const state = companyData.state || 'Ohio';
  const fundingProfile = getFundingProfile(state);
  const { tier: recommendedTier, reason: recommendationReason, expectedOutcomes, roi } = recommendTier(companyData);
  
  // Dynamic Recommendation Logic
  const industry = (companyData.industry || 'Business').toLowerCase();
  const size = companyData.employeeCount || '1-10';
  const painPoints = companyData.painPoints || [];
  const companyName = companyData.companyName || 'your team';

  // Calculate ROI multipliers based on company size
  let sizeMultiplier = 5;
  if (size === '11-50') sizeMultiplier = 25;
  if (size === '51-200') sizeMultiplier = 100;
  if (size === '201+') sizeMultiplier = 300;

  const hoursSaved = companyData.demoData?.hoursSaved || (sizeMultiplier * 12); // Base hours saved per month
  const annualSavings = companyData.demoData?.revenueImpact || (hoursSaved * 45 * 12); // Assuming $45/hr blended rate

  // Generate tailored workflows
  let workflows = [];

  if (companyData.demoWorkflows) {
    workflows = companyData.demoWorkflows;
  } else {
    // 1. Industry-specific workflow
    if (industry.includes('health') || industry.includes('medical')) {
    workflows.push({ 
      title: 'Patient Intake & EHR Automation', 
      tools: 'Claude, Zapier', 
      desc: `For a ${size}-person healthcare practice, manual data entry is a massive bottleneck. We will implement a secure workflow that extracts data from handwritten intake forms and auto-populates your EHR. This eliminates transcription errors and saves your administrative staff ${sizeMultiplier * 2} hours per week, allowing them to focus on patient care.`,
      visual: 'Intake Form → Document AI → Data Extraction → EHR System'
    });
  } else if (industry.includes('manufactur') || industry.includes('logistics')) {
    workflows.push({ 
      title: 'Supply Chain Anomaly Detection', 
      tools: 'ChatGPT Advanced Data Analysis', 
      desc: `In manufacturing, delayed shipments cascade into production halts. We will train your team to use AI to analyze vendor delivery schedules and flag potential delays 48 hours earlier. For ${companyName}, this means preventing costly bottlenecks and maintaining predictable output.`,
      visual: 'Vendor Data → AI Analysis → Anomaly Flagged → Procurement Alert'
    });
  } else if (industry.includes('real estate') || industry.includes('property')) {
    workflows.push({ 
      title: 'Automated Property Listings', 
      tools: 'ChatGPT, Make', 
      desc: `Time-to-market is everything in real estate. We will build an automation that instantly turns raw property specs into SEO-optimized listings, social media posts, and email blasts. This ensures your agents spend time closing deals, not writing copy.`,
      visual: 'Property Specs → AI Copywriter → Formatted Listing → Zillow/Social'
    });
  } else if (industry.includes('finance') || industry.includes('account')) {
    workflows.push({ 
      title: 'Financial Statement Reconciliation', 
      tools: 'Document AI, Zapier', 
      desc: `Manual reconciliation is prone to human error and burns valuable billable hours. We will deploy a system to auto-extract line items from vendor invoices and sync them directly to your accounting software, ensuring 100% accuracy for ${companyName}.`,
      visual: 'PDF Invoice → Document AI → Line Item Extraction → QuickBooks'
    });
  } else {
    workflows.push({ 
      title: `${companyData.industry || 'Industry'} Data Extraction`, 
      tools: 'Claude, Make', 
      desc: `Based on your profile as a ${size}-person ${companyData.industry || 'business'}, unstructured data is slowing you down. We will implement a workflow to extract key metrics from standard documents and generate weekly summaries automatically, freeing up your team for strategic work.`,
      visual: 'Raw Document → AI Extraction → Structured Data → Weekly Report'
    });
  }

  // 2. Pain-point specific workflow
  if (painPoints.includes('Slow Customer Support')) {
    workflows.push({ 
      title: 'L1 Support Triage Agent', 
      tools: 'ChatGPT, Zendesk AI', 
      desc: `You noted that slow customer support is a major pain point. We will implement an AI triage agent that automatically categorizes incoming tickets and drafts responses to common inquiries. This will reduce your ticket resolution time by an estimated 60%, improving customer satisfaction immediately.`,
      visual: 'Customer Ticket → AI Triage → Drafted Response → Agent Approval'
    });
  } else if (painPoints.includes('Manual Data Entry')) {
    workflows.push({ 
      title: 'Cross-Platform Data Sync', 
      tools: 'Zapier, ChatGPT', 
      desc: `Manual data entry is draining your team's energy. We will build a "glue" automation that routes data seamlessly between your CRM, email, and project management tools. No more copy-pasting—just a single source of truth across your tech stack.`,
      visual: 'New Lead → Zapier → AI Enrichment → CRM & Slack Alert'
    });
  } else if (painPoints.includes('Inefficient Marketing')) {
    workflows.push({ 
      title: 'Content Engine Automation', 
      tools: 'Claude, HubSpot AI', 
      desc: `To solve your marketing inefficiencies, we will create an AI content engine. Your team will learn how to take a single core asset (like a blog post or webinar) and automatically repurpose it into a week's worth of LinkedIn posts, email newsletters, and tweet threads.`,
      visual: 'Core Content → AI Repurposing → Social Posts → Scheduling Tool'
    });
  } else {
    workflows.push({ 
      title: 'Executive Briefing Generator', 
      tools: 'ChatGPT, Zapier', 
      desc: `To keep leadership aligned without the manual reporting overhead, we will automate your weekly metrics. This workflow compiles data from multiple sources into a digestible executive summary delivered to your inbox every Monday morning.`,
      visual: 'Disparate Data → AI Synthesis → Formatted Briefing → Executive Inbox'
    });
  }

  // 3. Size/Scale specific workflow
  if (size === '1-10' || size === '11-50') {
    workflows.push({ 
      title: 'Sales Outreach Personalization', 
      tools: 'HubSpot AI, LinkedIn', 
      desc: `For a growing team of ${size}, scaling revenue efficiently is critical. We will train your sales team to use AI to draft highly personalized outreach emails based on prospect data. This approach typically increases meeting book rates by 25% without adding headcount.`,
      visual: 'Prospect LinkedIn → AI Analysis → Personalized Email → CRM Sequence'
    });
  } else {
    workflows.push({ 
      title: 'Automated Employee Onboarding', 
      tools: 'ChatGPT, Slack', 
      desc: `At your scale (${size} employees), onboarding consistency is a challenge. We will help you deploy an internal AI assistant to answer HR FAQs, guide new hires through their first 30 days, and ensure everyone receives the same high-quality ramp-up experience.`,
      visual: 'New Hire Joins → AI Assistant Greets → Drips Training → Answers FAQs'
    });
  }
}

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold text-slate-900 dark:text-white mb-4"
          >
            Your Custom AI Training Plan
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600 dark:text-slate-400"
          >
            {companyData.demoSummary || `Based on your profile as a ${size}-person ${companyData.industry || 'business'}, we've generated a tailored curriculum to automate your workflows and upskill your team.`}
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Left Column: ROI & Workflows */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* ROI Projections */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 shadow-sm"
            >
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2 text-slate-900 dark:text-white">
                <TrendingUp className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                Projected Business Impact for {companyName}
              </h2>
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-100 dark:border-indigo-500/20">
                  <div className="text-indigo-600 dark:text-indigo-400 mb-2"><Clock className="w-6 h-6" /></div>
                  <div className="text-2xl font-bold text-indigo-900 dark:text-indigo-100 mb-1">{hoursSaved}hrs</div>
                  <div className="text-sm text-indigo-700 dark:text-indigo-300 font-medium">Saved across team/mo</div>
                </div>
                <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-100 dark:border-emerald-500/20">
                  <div className="text-emerald-600 dark:text-emerald-400 mb-2"><DollarSign className="w-6 h-6" /></div>
                  <div className="text-2xl font-bold text-emerald-900 dark:text-emerald-100 mb-1">${(annualSavings / 1000).toFixed(0)}k</div>
                  <div className="text-sm text-emerald-700 dark:text-emerald-300 font-medium">Est. annual cost reduction</div>
                </div>
                <div className="p-4 rounded-2xl bg-violet-50 dark:bg-violet-500/10 border border-violet-100 dark:border-violet-500/20">
                  <div className="text-violet-600 dark:text-violet-400 mb-2"><Zap className="w-6 h-6" /></div>
                  <div className="text-2xl font-bold text-violet-900 dark:text-violet-100 mb-1">3x</div>
                  <div className="text-sm text-violet-700 dark:text-violet-300 font-medium">Faster execution cycles</div>
                </div>
              </div>
            </motion.div>

            {/* Recommended Workflows */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 shadow-sm"
            >
              <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">Recommended Workflows</h2>
              <div className="space-y-6">
                {workflows.map((wf, i) => (
                  <div key={i} className="flex gap-4 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-indigo-100 dark:hover:border-indigo-500/30 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <div className="w-10 h-10 rounded-full bg-indigo-50 dark:bg-indigo-500/10 flex items-center justify-center flex-shrink-0">
                      <span className="font-semibold text-indigo-600 dark:text-indigo-400">{i + 1}</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-slate-900 dark:text-white text-lg mb-1">{wf.title}</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">{wf.desc}</p>
                      
                      {/* Visual Workflow Preview */}
                      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-3 mb-4 flex items-center gap-2 overflow-x-auto text-xs font-mono text-slate-500 dark:text-slate-400 whitespace-nowrap">
                        <GitMerge className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                        {wf.visual.split('→').map((step, idx, arr) => (
                          <React.Fragment key={idx}>
                            <span className="px-2 py-1 bg-slate-50 dark:bg-slate-800 rounded-md border border-slate-100 dark:border-slate-700">{step.trim()}</span>
                            {idx < arr.length - 1 && <span className="text-slate-300 dark:text-slate-600">→</span>}
                          </React.Fragment>
                        ))}
                      </div>

                      <div className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-500/20">
                        Tools: {wf.tools}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Suggested Follow-up Structure */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 shadow-sm"
            >
              <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">Suggested Follow-up Structure</h2>
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
                  <div className="text-sm font-bold text-slate-900 dark:text-white mb-1">Weekly</div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">30-min live Q&A sessions with an AI Coach.</p>
                </div>
                <div className="p-4 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
                  <div className="text-sm font-bold text-slate-900 dark:text-white mb-1">Monthly</div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Workflow review and optimization check-in.</p>
                </div>
                <div className="p-4 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
                  <div className="text-sm font-bold text-slate-900 dark:text-white mb-1">Ongoing</div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Access to Peloton-style training portal.</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: State Funding */}
          <div className="space-y-8">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className={cn(
                "rounded-3xl p-8 border shadow-sm relative overflow-hidden",
                fundingProfile.isAvailable ? "bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800" : "bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800"
              )}
            >
              {fundingProfile.isAvailable ? (
                <>
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                    <ShieldCheck className="w-32 h-32 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <div className="relative z-10">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider mb-4">
                      <ShieldCheck className="w-4 h-4" />
                      Funding Available
                    </div>
                    <h2 className="text-2xl font-bold text-emerald-900 dark:text-emerald-100 mb-2">{fundingProfile.programName}</h2>
                    <p className="text-emerald-800 dark:text-emerald-200 text-sm mb-6">Your company is eligible for state reimbursement for upskilling employees in technology.</p>
                    
                    <div className="space-y-3 mb-6">
                      <div className="flex justify-between items-center py-2 border-b border-emerald-200/50 dark:border-emerald-800/50">
                        <span className="text-emerald-800 dark:text-emerald-300 text-sm">Max per employee</span>
                        <span className="font-bold text-emerald-900 dark:text-emerald-100">${fundingProfile.maxPerEmployee?.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b border-emerald-200/50 dark:border-emerald-800/50">
                        <span className="text-emerald-800 dark:text-emerald-300 text-sm">Max per company</span>
                        <span className="font-bold text-emerald-900 dark:text-emerald-100">${fundingProfile.maxPerCompany?.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b border-emerald-200/50 dark:border-emerald-800/50">
                        <span className="text-emerald-800 dark:text-emerald-300 text-sm">Est. Reimbursement</span>
                        <span className="font-bold text-emerald-900 dark:text-emerald-100">{fundingProfile.estimatedRange}</span>
                      </div>
                      <div className="flex justify-between items-center py-2">
                        <span className="text-emerald-800 dark:text-emerald-300 text-sm">Deadlines</span>
                        <span className="font-bold text-emerald-900 dark:text-emerald-100 text-right text-xs max-w-[150px]">{fundingProfile.deadlines}</span>
                      </div>
                    </div>
                    <p className="text-xs text-emerald-700 dark:text-emerald-400 mb-4">We handle the compliance paperwork and application process for you.</p>
                    
                    <div className="bg-emerald-100/50 dark:bg-emerald-500/10 rounded-xl p-4">
                      <h4 className="text-xs font-bold text-emerald-900 dark:text-emerald-100 uppercase tracking-wider mb-2">Eligibility Rules</h4>
                      <ul className="space-y-1">
                        {fundingProfile.eligibilityRules.map((rule, idx) => (
                          <li key={idx} className="text-xs text-emerald-800 dark:text-emerald-200 flex items-start gap-1.5">
                            <span className="text-emerald-500 dark:text-emerald-400 mt-0.5">•</span>
                            {rule}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold uppercase tracking-wider mb-4">
                    <AlertCircle className="w-4 h-4" />
                    No State Funding
                  </div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Flexible Payment Options</h2>
                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-6">Currently, {state} does not offer a tech upskilling reimbursement program. However, we offer flexible ways to pay.</p>
                  
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="w-5 h-5 text-indigo-500 dark:text-indigo-400 flex-shrink-0" />
                      Pay upfront for a 10% discount
                    </li>
                    <li className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="w-5 h-5 text-indigo-500 dark:text-indigo-400 flex-shrink-0" />
                      3-6 month payment plans (0% interest)
                    </li>
                    <li className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="w-5 h-5 text-indigo-500 dark:text-indigo-400 flex-shrink-0" />
                      Monthly subscription access
                    </li>
                  </ul>
                </>
              )}
            </motion.div>
          </div>
        </div>

        {/* Recommended Training Package */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="pt-12"
        >
          <div className="bg-indigo-600 dark:bg-indigo-500 rounded-3xl p-1 shadow-xl">
            <div className="bg-white dark:bg-slate-900 rounded-[22px] p-8 sm:p-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <TrendingUp className="w-48 h-48 text-slate-900 dark:text-white" />
              </div>
              
              <div className="relative z-10 max-w-3xl">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-400 text-xs font-bold uppercase tracking-wider mb-6">
                  Recommended For You
                </div>
                
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
                  {recommendedTier.name}
                </h2>
                
                <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                  {recommendationReason}
                </p>

                <div className="bg-indigo-50 dark:bg-indigo-500/10 rounded-2xl p-6 mb-8 border border-indigo-100 dark:border-indigo-500/20">
                  <h3 className="text-indigo-900 dark:text-indigo-100 font-semibold mb-3 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                    Expected ROI
                  </h3>
                  <p className="text-indigo-800 dark:text-indigo-200 text-sm mb-4">{roi}</p>
                  
                  <h4 className="text-indigo-900 dark:text-indigo-100 font-semibold text-sm mb-2">Key Outcomes:</h4>
                  <ul className="space-y-2">
                    {expectedOutcomes.map((outcome, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-indigo-800 dark:text-indigo-200">
                        <CheckCircle2 className="w-4 h-4 text-indigo-500 dark:text-indigo-400 flex-shrink-0 mt-0.5" />
                        {outcome}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col sm:flex-row gap-8 items-start sm:items-center mb-8">
                  <div>
                    <div className="text-sm text-slate-500 dark:text-slate-400 mb-1">Investment</div>
                    <div className="text-4xl font-bold text-slate-900 dark:text-white">
                      ${recommendedTier.price.toLocaleString()}
                      <span className="text-lg font-medium text-slate-500 dark:text-slate-400 ml-1">
                        {recommendedTier.priceType === 'per_employee' ? '/ employee' : ' total'}
                      </span>
                    </div>
                  </div>
                  
                  <div className="h-12 w-px bg-slate-200 dark:bg-slate-700 hidden sm:block"></div>
                  
                  <div className="flex gap-6">
                    <div>
                      <div className="text-sm text-slate-500 dark:text-slate-400 mb-1">Duration</div>
                      <div className="font-medium flex items-center gap-2 text-slate-900 dark:text-white">
                        <Clock className="w-4 h-4 text-indigo-500 dark:text-indigo-400" />
                        {recommendedTier.duration}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-slate-500 dark:text-slate-400 mb-1">Delivery</div>
                      <div className="font-medium flex items-center gap-2 text-slate-900 dark:text-white">
                        <MonitorPlay className="w-4 h-4 text-indigo-500 dark:text-indigo-400" />
                        {recommendedTier.delivery}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 mb-10">
                  {recommendedTier.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-700 dark:text-slate-300">{feature}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => onSelectPackage(recommendedTier)}
                  className="w-full sm:w-auto px-8 py-4 bg-indigo-600 dark:bg-indigo-500 text-white rounded-xl font-semibold text-lg hover:bg-indigo-700 dark:hover:bg-indigo-600 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-indigo-200 dark:shadow-none"
                >
                  Continue with {recommendedTier.name}
                  <ArrowRight className="w-5 h-5" />
                </button>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-4 text-center sm:text-left">
                  You'll be able to review all pricing options on the next screen.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
