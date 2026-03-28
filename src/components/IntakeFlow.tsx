import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ArrowLeft, Building2, Target, CreditCard, MonitorPlay } from 'lucide-react';
import { cn } from '../lib/utils';

type IntakeData = {
  companyName: string;
  state: string;
  industry: string;
  employeeCount: string;
  painPoints: string[];
  goals: string[];
  budget: string;
  deliveryType: string[];
  tools: string[];
};

const STATES = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware', 'Florida', 'Georgia',
  'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland',
  'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey',
  'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina',
  'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington', 'West Virginia', 'Wisconsin', 'Wyoming'
];
const PAIN_POINTS = ['Manual Data Entry', 'Slow Customer Support', 'High Operational Costs', 'Inefficient Marketing', 'Lack of Data Insights', 'Outdated Workflows'];
const GOALS = ['Automate Repetitive Tasks', 'Increase Revenue', 'Reduce Costs', 'Improve Customer Experience', 'Upskill Employees', 'Faster Reporting'];
const DELIVERY_TYPES = [
  'Virtual (Zoom, Google Meet, FaceTime)', 
  'Live Streaming (OBS/Riverside to IG/FB/YouTube)', 
  'In-Person Workshops', 
  'AI-Avatar / On-Demand Training'
];
const TOOLS = ['ChatGPT', 'Claude', 'Zapier', 'Make', 'HubSpot AI', 'Salesforce Einstein', 'Midjourney'];

export default function IntakeFlow({ onComplete }: { onComplete: (data: any) => void }) {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<IntakeData>({
    companyName: '',
    state: '',
    industry: '',
    employeeCount: '',
    painPoints: [],
    goals: [],
    budget: '',
    deliveryType: [],
    tools: [],
  });

  const nextStep = () => setStep((s) => Math.min(4, s + 1));
  const prevStep = () => setStep((s) => Math.max(1, s - 1));

  const toggleArrayItem = (field: keyof IntakeData, item: string) => {
    setData((prev) => {
      const arr = prev[field] as string[];
      if (arr.includes(item)) {
        return { ...prev, [field]: arr.filter((i) => i !== item) };
      }
      return { ...prev, [field]: [...arr, item] };
    });
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-slate-900">Company Profile</h2>
                <p className="text-slate-500">Tell us about your organization.</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Company Name</label>
                <input 
                  type="text" 
                  value={data.companyName}
                  onChange={(e) => setData({ ...data, companyName: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                  placeholder="Acme Corp"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">State</label>
                  <select 
                    value={data.state}
                    onChange={(e) => setData({ ...data, state: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all bg-white"
                  >
                    <option value="">Select State</option>
                    {STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Employee Count</label>
                  <select 
                    value={data.employeeCount}
                    onChange={(e) => setData({ ...data, employeeCount: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all bg-white"
                  >
                    <option value="">Select Size</option>
                    <option value="1-10">1-10</option>
                    <option value="11-50">11-50</option>
                    <option value="51-200">51-200</option>
                    <option value="201+">201+</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Industry</label>
                <input 
                  type="text" 
                  value={data.industry}
                  onChange={(e) => setData({ ...data, industry: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                  placeholder="e.g. Manufacturing, Healthcare, Tech"
                />
              </div>
            </div>
          </motion.div>
        );
      case 2:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-rose-100 text-rose-600 rounded-xl flex items-center justify-center">
                <Target className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-slate-900">Pain Points & Goals</h2>
                <p className="text-slate-500">What are you trying to solve with AI?</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-3">Biggest Pain Points (Select multiple)</label>
                <div className="flex flex-wrap gap-2">
                  {PAIN_POINTS.map((pt) => (
                    <button
                      key={pt}
                      onClick={() => toggleArrayItem('painPoints', pt)}
                      className={cn(
                        "px-4 py-2 rounded-full text-sm font-medium border transition-all",
                        data.painPoints.includes(pt) 
                          ? "bg-indigo-50 border-indigo-200 text-indigo-700" 
                          : "bg-white border-slate-200 text-slate-600 hover:border-slate-300"
                      )}
                    >
                      {pt}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-3">Primary Goals (Select multiple)</label>
                <div className="flex flex-wrap gap-2">
                  {GOALS.map((goal) => (
                    <button
                      key={goal}
                      onClick={() => toggleArrayItem('goals', goal)}
                      className={cn(
                        "px-4 py-2 rounded-full text-sm font-medium border transition-all",
                        data.goals.includes(goal) 
                          ? "bg-emerald-50 border-emerald-200 text-emerald-700" 
                          : "bg-white border-slate-200 text-slate-600 hover:border-slate-300"
                      )}
                    >
                      {goal}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        );
      case 3:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center">
                <MonitorPlay className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-slate-900">Training Preferences</h2>
                <p className="text-slate-500">How do you want your team to learn?</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-3">Estimated Budget Per Employee</label>
                <select 
                  value={data.budget}
                  onChange={(e) => setData({ ...data, budget: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all bg-white"
                >
                  <option value="">Select Budget</option>
                  <option value="<$500">&lt;$500</option>
                  <option value="$500-$1000">$500 - $1,000</option>
                  <option value="$1000-$2500">$1,000 - $2,500</option>
                  <option value="$2500+">$2,500+</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-3">Preferred Delivery Method</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {DELIVERY_TYPES.map((type) => (
                    <button
                      key={type}
                      onClick={() => toggleArrayItem('deliveryType', type)}
                      className={cn(
                        "p-4 rounded-xl border text-left transition-all",
                        data.deliveryType.includes(type) 
                          ? "bg-indigo-50 border-indigo-200 ring-1 ring-indigo-500" 
                          : "bg-white border-slate-200 hover:border-slate-300"
                      )}
                    >
                      <span className={cn("block font-medium", data.deliveryType.includes(type) ? "text-indigo-900" : "text-slate-700")}>
                        {type}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-3">Tools of Interest</label>
                <div className="flex flex-wrap gap-2">
                  {TOOLS.map((tool) => (
                    <button
                      key={tool}
                      onClick={() => toggleArrayItem('tools', tool)}
                      className={cn(
                        "px-4 py-2 rounded-full text-sm font-medium border transition-all",
                        data.tools.includes(tool) 
                          ? "bg-violet-50 border-violet-200 text-violet-700" 
                          : "bg-white border-slate-200 text-slate-600 hover:border-slate-300"
                      )}
                    >
                      {tool}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        );
      case 4:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6 text-center py-8">
            <div className="w-20 h-20 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <CreditCard className="w-10 h-10" />
            </div>
            <h2 className="text-3xl font-bold text-slate-900">Ready to Generate Your Plan?</h2>
            <p className="text-slate-500 max-w-md mx-auto">
              Our AI will analyze your profile and instantly generate a custom training plan, ROI projection, and check your state funding eligibility.
            </p>
          </motion.div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center">
      {/* Progress Bar */}
      <div className="w-full max-w-2xl mb-8">
        <div className="flex justify-between mb-2">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className={cn("text-xs font-medium", step >= i ? "text-indigo-600" : "text-slate-400")}>
              Step {i}
            </div>
          ))}
        </div>
        <div className="h-2 bg-slate-200 rounded-full overflow-hidden flex">
          <motion.div 
            className="h-full bg-indigo-600"
            initial={{ width: '25%' }}
            animate={{ width: `${(step / 4) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Form Container */}
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-sm border border-slate-100 p-8 sm:p-12 overflow-hidden relative">
        <AnimatePresence mode="wait">
          {renderStep()}
        </AnimatePresence>

        {/* Footer Navigation */}
        <div className="mt-12 pt-6 border-t border-slate-100 flex items-center justify-between">
          <button
            onClick={prevStep}
            disabled={step === 1}
            className={cn(
              "flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-colors",
              step === 1 ? "opacity-0 pointer-events-none" : "text-slate-600 hover:bg-slate-100"
            )}
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
          
          {step < 4 ? (
            <button
              onClick={nextStep}
              className="flex items-center gap-2 bg-indigo-600 text-white px-8 py-3 rounded-full font-medium hover:bg-indigo-700 transition-colors shadow-sm"
            >
              Continue
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={() => onComplete(data)}
              className="flex items-center gap-2 bg-slate-900 text-white px-8 py-3 rounded-full font-medium hover:bg-slate-800 transition-colors shadow-sm"
            >
              Generate Plan
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
