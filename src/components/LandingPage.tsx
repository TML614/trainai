import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, PlayCircle, ShieldCheck, Video, Building2, Users, Sun, Moon, Tv2, Bot, BadgeCheck } from 'lucide-react';
import { motion } from 'motion/react';
import TrustSection from './TrustSection';

export default function LandingPage({ 
  onStart, 
  onStartDemo,
  theme,
  onToggleTheme
}: { 
  onStart: () => void;
  onStartDemo: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}) {
  const [previewIndustry, setPreviewIndustry] = useState('');
  const [previewSize, setPreviewSize] = useState('');
  const [showTeaser, setShowTeaser] = useState(false);

  const handlePreviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (previewIndustry && previewSize) {
      setShowTeaser(true);
    }
  };

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'dark bg-slate-950 text-slate-50' : 'bg-white'}`}>
      {/* Navigation */}
      <nav className="border-b border-slate-100 dark:border-slate-800 sticky top-0 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Tv2 className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-xl tracking-tight dark:text-white">TrainAI</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={onToggleTheme}
              className="p-2 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button 
              onClick={onStartDemo}
              className="hidden sm:flex items-center gap-2 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 bg-indigo-50 dark:bg-indigo-500/10 px-3 py-1.5 rounded-full transition-colors"
            >
              <PlayCircle className="w-4 h-4" />
              Watch Demo
            </button>
            <button onClick={onStartDemo} className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white">Log in</button>
            <button 
              onClick={onStart}
              className="text-sm font-medium bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-4 py-2 rounded-full hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-sm font-medium mb-4">
            <ShieldCheck className="w-4 h-4" />
            State Funding Approved Provider
          </div>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
            Train Your Team in AI —{' '}
            <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-400 dark:to-violet-400">
              Same Energy. Every Time.
            </span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            AI-powered training videos delivered by a consistent, enthusiastic AI instructor — available 24/7. No sick days, no turnover, no drop in quality. Fully compliant with state workforce funding programs.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button 
              onClick={onStart}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-indigo-600 text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-indigo-700 transition-all shadow-sm hover:shadow-md"
            >
              Start Your Training Plan
              <ArrowRight className="w-5 h-5" />
            </button>
            <button 
              onClick={onStartDemo}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 px-8 py-4 rounded-full text-lg font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <PlayCircle className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              See Example Company
            </button>
          </div>
        </motion.div>

        {/* Mini Instant Value Preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="max-w-2xl mx-auto mt-16 bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 overflow-hidden"
        >
          <div className="bg-slate-50 dark:bg-slate-800/50 p-6 border-b border-slate-100 dark:border-slate-800">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">See your AI training plan instantly</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Tell us about your company to see which AI training modules fit your team.</p>
            
            <form onSubmit={handlePreviewSubmit} className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <select 
                  value={previewIndustry}
                  onChange={(e) => { setPreviewIndustry(e.target.value); setShowTeaser(false); }}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-indigo-600 focus:border-transparent appearance-none bg-white dark:bg-slate-800 dark:text-white"
                  required
                >
                  <option value="">Select Industry</option>
                  <option value="Legal">Legal Services</option>
                  <option value="Healthcare">Healthcare</option>
                  <option value="Real Estate">Real Estate</option>
                  <option value="Manufacturing">Manufacturing</option>
                  <option value="Home Services">Home Services / HVAC</option>
                  <option value="Marketing">Marketing Agency</option>
                </select>
              </div>
              <div className="flex-1 relative">
                <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <select 
                  value={previewSize}
                  onChange={(e) => { setPreviewSize(e.target.value); setShowTeaser(false); }}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-indigo-600 focus:border-transparent appearance-none bg-white dark:bg-slate-800 dark:text-white"
                  required
                >
                  <option value="">Company Size</option>
                  <option value="1-10">1-10 employees</option>
                  <option value="11-50">11-50 employees</option>
                  <option value="51-200">51-200 employees</option>
                  <option value="201+">201+ employees</option>
                </select>
              </div>
              <button 
                type="submit"
                className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-6 py-3 rounded-xl font-medium hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors whitespace-nowrap"
              >
                Show Plan
              </button>
            </form>
          </div>

          {showTeaser && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="p-6 bg-indigo-50/50 dark:bg-indigo-500/5"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Bot className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-1">Recommended Training Modules for {previewIndustry}</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                    Based on companies your size, we recommend starting with these AI skills to unlock <strong className="dark:text-slate-300">20-40 hours of weekly time savings</strong>.
                  </p>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      <span>Top module: {previewIndustry === 'Legal' ? 'AI Document Review & Drafting' : previewIndustry === 'Healthcare' ? 'AI Medical Scribing & Documentation' : previewIndustry === 'Real Estate' ? 'AI Lead Response & Listing Copy' : 'AI Workflow Automation Fundamentals'}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      <span>Delivered via AI twin video — consistent, on-demand, 24/7</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      <span>Funding: Likely eligible for state reimbursement</span>
                    </div>
                  </div>
                  <button 
                    onClick={onStart}
                    className="text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 flex items-center gap-1"
                  >
                    Get your full custom plan <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Features Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid md:grid-cols-3 gap-8 mt-24 text-left"
        >
          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
            <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 rounded-xl flex items-center justify-center mb-4">
              <Video className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold mb-2 dark:text-white">AI Twin Instructors</h3>
            <p className="text-slate-600 dark:text-slate-400">Every lesson is delivered by a consistent AI video instructor — same energy, same clarity, same enthusiasm — whether it's 9am or 2am.</p>
          </div>
          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
            <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-xl flex items-center justify-center mb-4">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold mb-2 dark:text-white">State Funding Engine</h3>
            <p className="text-slate-600 dark:text-slate-400">We automatically check your eligibility for state programs like Ohio TechCred and handle the compliance paperwork for reimbursement.</p>
          </div>
          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
            <div className="w-12 h-12 bg-violet-100 dark:bg-violet-500/20 text-violet-600 dark:text-violet-400 rounded-xl flex items-center justify-center mb-4">
              <BadgeCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold mb-2 dark:text-white">Track & Prove ROI</h3>
            <p className="text-slate-600 dark:text-slate-400">Completion tracking, comprehension quizzes, and an analytics dashboard give managers the data they need to prove training impact.</p>
          </div>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="mt-24"
        >
          <TrustSection />
        </motion.div>

        {/* Social Proof */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-24 pt-16 border-t border-slate-100 dark:border-slate-800"
        >
          <p className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-8">Trusted by forward-thinking companies</p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale dark:opacity-30">
            <div className="text-xl font-bold font-serif dark:text-white">Acme Corp</div>
            <div className="text-xl font-bold dark:text-white">GlobalTech</div>
            <div className="text-xl font-bold italic dark:text-white">Nexus Industries</div>
            <div className="text-xl font-bold font-mono dark:text-white">DataFlow</div>
            <div className="text-xl font-bold tracking-widest dark:text-white">ELEVATE</div>
          </div>
          
          <div className="mt-16 bg-slate-50 dark:bg-slate-900 rounded-3xl p-8 md:p-12 text-left max-w-4xl mx-auto border border-slate-100 dark:border-slate-800">
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="w-24 h-24 rounded-full bg-slate-200 dark:bg-slate-800 flex-shrink-0 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200" alt="CEO" className="w-full h-full object-cover" />
              </div>
              <div>
                <div className="flex gap-1 text-amber-400 mb-3">
                  {[1,2,3,4,5].map(i => <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>)}
                </div>
                <p className="text-lg md:text-xl text-slate-700 dark:text-slate-300 italic mb-4">"The AI training videos are so consistent — it doesn't matter who's on shift, every employee learns the same way. We cut onboarding time in half and the state funding covered our entire first cohort."</p>
                <p className="font-semibold text-slate-900 dark:text-white">Michael Chang</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">COO, Nexus Industries</p>
              </div>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
