import React from 'react';
import { motion } from 'motion/react';
import { 
  CheckCircle2, 
  TrendingUp, 
  Clock, 
  DollarSign, 
  ShieldCheck, 
  ArrowRight,
  ArrowLeft,
  GitMerge,
  Calendar,
  MonitorPlay,
  FileText,
  AlertCircle
} from 'lucide-react';
import { cn } from '../lib/utils';
import { getFundingProfile } from '../lib/fundingLogic';
import { PRICING_TIERS } from '../lib/pricing';
import TrustSection from './TrustSection';

export default function ResultsSummary({ companyData, selectedPackage, onSelectPackage, onContinue, onBack }: { companyData: any, selectedPackage: any, onSelectPackage: (pkg: any) => void, onContinue: () => void, onBack: () => void }) {
  const state = companyData.state || 'Unknown';
  const fundingProfile = getFundingProfile(state);
  
  const size = companyData.employeeCount || '1-10';
  const companyName = companyData.companyName || 'your team';

  React.useEffect(() => {
    if (!selectedPackage && companyData.recommendedTier) {
      let recommended = null;
      if (companyData.recommendedTier.toLowerCase().includes('tier 1')) {
        recommended = PRICING_TIERS[0];
      } else if (companyData.recommendedTier.toLowerCase().includes('tier 2')) {
        recommended = PRICING_TIERS[1];
      } else if (companyData.recommendedTier.toLowerCase().includes('tier 3')) {
        recommended = PRICING_TIERS[2];
      } else {
        recommended = PRICING_TIERS.find(t => t.name === companyData.recommendedTier);
      }
      
      if (recommended) {
        onSelectPackage(recommended);
      }
    }
  }, [companyData.recommendedTier, selectedPackage, onSelectPackage]);

  // Calculate ROI multipliers based on company size
  let sizeMultiplier = 5;
  if (size === '11-50') sizeMultiplier = 25;
  if (size === '51-200') sizeMultiplier = 100;
  if (size === '201+') sizeMultiplier = 300;

  const hoursSaved = companyData.demoData?.hoursSaved || (sizeMultiplier * 12); // Base hours saved per month
  const annualSavings = companyData.demoData?.revenueImpact || (hoursSaved * 45 * 12); // Assuming $45/hr blended rate

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-indigo-100 text-indigo-600 mb-6">
            <FileText className="w-8 h-8" />
          </div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold text-slate-900 mb-4"
          >
            Your AI Transformation Plan
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600 max-w-2xl mx-auto"
          >
            Here is the executive summary of your recommended training plan, projected ROI, and funding eligibility for {companyName}.
          </motion.p>
        </div>

        {/* Executive Summary Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* ROI Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm"
          >
            <h3 className="text-lg font-semibold text-slate-900 mb-6 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-indigo-600" />
              Projected Annual Impact
            </h3>
            <div className="space-y-6">
              <div>
                <div className="text-sm text-slate-500 mb-1">Estimated Time Saved</div>
                <div className="text-3xl font-bold text-slate-900 flex items-baseline gap-2">
                  {hoursSaved * 12} <span className="text-lg font-medium text-slate-500">hrs/year</span>
                </div>
              </div>
              <div>
                <div className="text-sm text-slate-500 mb-1">Estimated Cost Reduction</div>
                <div className="text-3xl font-bold text-emerald-600 flex items-baseline gap-2">
                  ${(annualSavings / 1000).toFixed(0)}k <span className="text-lg font-medium text-emerald-600/70">/year</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Funding Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className={cn(
              "rounded-3xl p-8 border shadow-sm",
              fundingProfile.isAvailable ? "bg-emerald-50 border-emerald-200" : "bg-slate-50 border-slate-200"
            )}
          >
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
              {fundingProfile.isAvailable ? (
                <><ShieldCheck className="w-5 h-5 text-emerald-600" /> <span className="text-emerald-900">Funding Eligibility</span></>
              ) : (
                <><AlertCircle className="w-5 h-5 text-slate-600" /> <span className="text-slate-900">Funding Status</span></>
              )}
            </h3>
            
            {fundingProfile.isAvailable ? (
              <div className="space-y-4">
                <div>
                  <div className="text-sm text-emerald-800 mb-1">Program</div>
                  <div className="font-semibold text-emerald-900">{fundingProfile.programName}</div>
                </div>
                <div>
                  <div className="text-sm text-emerald-800 mb-1">Estimated Reimbursement</div>
                  <div className="text-2xl font-bold text-emerald-900">{fundingProfile.estimatedRange}</div>
                </div>
                <div className="pt-4 border-t border-emerald-200/50">
                  <p className="text-sm text-emerald-800">
                    Confidence: <span className="font-semibold">{fundingProfile.confidence}</span>
                  </p>
                  <p className="text-xs text-emerald-800 mt-2">
                    Deadlines: <span className="font-semibold">{fundingProfile.deadlines}</span>
                  </p>
                  <div className="mt-3 bg-emerald-100/50 rounded-lg p-3">
                    <p className="text-xs font-semibold text-emerald-900 mb-1">Employer Responsibilities:</p>
                    <ul className="space-y-1">
                      {fundingProfile.employerResponsibilities.map((resp, i) => (
                        <li key={i} className="text-xs text-emerald-800 flex items-start gap-1">
                          <span className="text-emerald-500">•</span> {resp}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p className="text-xs text-emerald-700 mt-3">
                    We handle the compliance paperwork to secure your reimbursement.
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-slate-700">
                  Currently, {state} does not offer a tech upskilling reimbursement program.
                </p>
                <div className="pt-4 border-t border-slate-200">
                  <div className="text-sm font-semibold text-slate-900 mb-2">Recommended Path:</div>
                  <ul className="space-y-2">
                    <li className="text-sm text-slate-600 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-indigo-500" /> Pay upfront (10% off)
                    </li>
                    <li className="text-sm text-slate-600 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-indigo-500" /> 0% Interest Payment Plan
                    </li>
                  </ul>
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {/* Pricing Tiers */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="pt-8"
        >
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Choose Your Implementation Path</h2>
            <p className="text-slate-600">Select the level of support that best fits your team's goals.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {PRICING_TIERS.map((tier) => {
              const isSelected = selectedPackage?.id === tier.id;
              
              return (
                <div 
                  key={tier.id}
                  onClick={() => onSelectPackage(tier)}
                  className={cn(
                    "bg-white rounded-3xl p-6 border-2 transition-all cursor-pointer relative flex flex-col",
                    isSelected ? "border-indigo-600 shadow-md shadow-indigo-100" : "border-slate-200 hover:border-indigo-300",
                    tier.popular && !isSelected ? "ring-1 ring-indigo-500/20" : ""
                  )}
                >
                  {tier.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-indigo-600 text-white text-xs font-bold uppercase tracking-wider rounded-full flex items-center gap-1 shadow-sm">
                      <span className="text-yellow-300">⭐</span> Most Popular
                    </div>
                  )}
                  
                  <div className="mb-4">
                    <div className="inline-flex items-center px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold mb-3">
                      Best For: {tier.bestFor}
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{tier.name}</h3>
                    <p className="text-sm text-slate-500 h-10">{tier.description}</p>
                  </div>
                  
                  <div className="mb-6">
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-bold text-slate-900">${tier.price.toLocaleString()}</span>
                    </div>
                    <div className="text-sm text-slate-500 mt-1">
                      {tier.priceType === 'per_employee' ? 'per employee' : 'total company investment'}
                    </div>
                    {fundingProfile.isAvailable && (
                      <div className="mt-2 text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md inline-block">
                        Eligible for {fundingProfile.estimatedRange} reimbursement
                      </div>
                    )}
                  </div>
                  
                  <div className="space-y-4 mb-8 flex-grow">
                    <div className="flex items-center gap-2 text-sm text-slate-700">
                      <Clock className="w-4 h-4 text-slate-400" />
                      {tier.duration}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-700">
                      <MonitorPlay className="w-4 h-4 text-slate-400" />
                      {tier.delivery}
                    </div>
                    <div className="pt-4 border-t border-slate-100">
                      <ul className="space-y-3">
                        {tier.features.map((f, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                            <CheckCircle2 className={cn("w-4 h-4 flex-shrink-0 mt-0.5", isSelected ? "text-indigo-600" : "text-indigo-400")} />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className={cn(
                    "w-full py-3 rounded-xl font-medium flex items-center justify-center gap-2 transition-colors",
                    isSelected 
                      ? "bg-indigo-600 text-white" 
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  )}>
                    {isSelected ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" /> Selected
                      </>
                    ) : (
                      'Select Plan'
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Trust Section Integration */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <TrustSection />
        </motion.div>

        {/* CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col items-center gap-4 pt-8"
        >
          <button
            onClick={onContinue}
            disabled={!selectedPackage}
            className={cn(
              "px-8 py-4 rounded-xl font-semibold text-lg transition-colors flex items-center gap-2 shadow-lg",
              selectedPackage 
                ? "bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-200" 
                : "bg-slate-200 text-slate-500 cursor-not-allowed shadow-none"
            )}
          >
            Start My Training Plan
            <ArrowRight className="w-5 h-5" />
          </button>
          
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Recommendations
          </button>
        </motion.div>

      </div>
    </div>
  );
}
