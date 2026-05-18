import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Tv2, Mail, Lock, User, Building2, ArrowRight, Eye, EyeOff, CheckCircle2, ShieldCheck, PlayCircle } from 'lucide-react';
import { AppState } from '../App';

type AuthMode = 'login' | 'signup';

export default function AuthPage({
  onAuth,
  initialMode = 'login',
  theme,
  onToggleTheme,
}: {
  onAuth: (user: { email: string; name: string; company: string; role: AppState['role'] }) => void;
  initialMode?: AuthMode;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}) {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!email || !email.includes('@')) errs.email = 'Valid email required';
    if (!password || password.length < 6) errs.password = 'Password must be at least 6 characters';
    if (mode === 'signup') {
      if (!name.trim()) errs.name = 'Your name is required';
      if (!company.trim()) errs.company = 'Company name is required';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      const isAdmin = email.includes('admin@') || email.includes('@trainai.');
      onAuth({
        email,
        name: name || email.split('@')[0],
        company: company || 'My Company',
        role: isAdmin ? 'internal_admin' : 'company_admin',
      });
    }, 1200);
  };

  const handleDemoLogin = (role: AppState['role']) => {
    setIsLoading(true);
    const demos: Record<string, { email: string; name: string; company: string }> = {
      company_admin: { email: 'admin@nexusindustries.com', name: 'Michael Chang', company: 'Nexus Industries' },
      team_member: { email: 'sarah@nexusindustries.com', name: 'Sarah Jenkins', company: 'Nexus Industries' },
      internal_admin: { email: 'admin@trainai.com', name: 'Platform Admin', company: 'TrainAI' },
    };
    setTimeout(() => {
      setIsLoading(false);
      onAuth({ ...demos[role], role });
    }, 800);
  };

  return (
    <div className={`min-h-screen flex ${theme === 'dark' ? 'dark' : ''}`}>
      {/* Left Panel — Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#0a0a0a] flex-col justify-between p-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 via-transparent to-violet-600/10" />
        
        <div className="relative">
          <div className="flex items-center gap-2 mb-16">
            <div className="w-9 h-9 bg-indigo-500 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <Tv2 className="w-5 h-5 text-white" />
            </div>
            <span className="font-semibold text-xl text-white tracking-tight">TrainAI</span>
          </div>

          <h2 className="text-4xl font-bold text-white leading-tight mb-6">
            AI Training that never calls in sick.
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed mb-12">
            Consistent, enthusiastic AI instructors. Available 24/7. State funding eligible.
          </p>

          <div className="space-y-4">
            {[
              'AI twin video instructors — same quality every time',
              'State workforce funding — often 80-100% reimbursed',
              'Track completion and prove ROI to your team',
            ].map((point, i) => (
              <div key={i} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span className="text-slate-300 text-sm">{point}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative bg-white/5 border border-white/10 rounded-2xl p-6">
          <div className="flex gap-1 text-amber-400 mb-3">
            {[1,2,3,4,5].map(i => (
              <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <p className="text-slate-300 text-sm italic mb-3">"Training paid for itself in the first month. State funding covered 100% of our first cohort."</p>
          <p className="text-slate-500 text-xs">— Michael Chang, COO at Nexus Industries</p>
        </div>
      </div>

      {/* Right Panel — Form */}
      <div className="flex-1 flex flex-col justify-center items-center p-6 sm:p-12 bg-white dark:bg-slate-950">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Tv2 className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-xl dark:text-white">TrainAI</span>
          </div>

          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
              {mode === 'login' ? 'Welcome back' : 'Get started free'}
            </h1>
            <p className="text-slate-500 dark:text-slate-400">
              {mode === 'login' ? 'Sign in to your training dashboard.' : 'Create your account and start your AI training plan.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <AnimatePresence mode="wait">
              {mode === 'signup' && (
                <motion.div
                  key="signup-fields"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-4 overflow-hidden"
                >
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Your Name</label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        type="text"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        placeholder="Jane Smith"
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none text-sm"
                      />
                    </div>
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Company Name</label>
                    <div className="relative">
                      <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        type="text"
                        value={company}
                        onChange={e => setCompany(e.target.value)}
                        placeholder="Acme Corp"
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none text-sm"
                      />
                    </div>
                    {errors.company && <p className="text-red-500 text-xs mt-1">{errors.company}</p>}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Work Email</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none text-sm"
                />
              </div>
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder={mode === 'signup' ? 'Create a password (6+ chars)' : '••••••••'}
                  className="w-full pl-10 pr-11 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white py-3.5 rounded-xl font-medium hover:bg-indigo-700 transition-colors shadow-sm disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  {mode === 'login' ? 'Sign In' : 'Create Account'}
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="my-6 flex items-center gap-3">
            <div className="flex-1 h-px bg-slate-200 dark:bg-slate-800" />
            <span className="text-xs text-slate-400">or try a demo account</span>
            <div className="flex-1 h-px bg-slate-200 dark:bg-slate-800" />
          </div>

          <div className="space-y-2">
            <button
              onClick={() => handleDemoLogin('company_admin')}
              disabled={isLoading}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors text-sm font-medium text-slate-700 dark:text-slate-300 disabled:opacity-60"
            >
              <Building2 className="w-4 h-4 text-indigo-500" />
              Company Admin Demo
              <span className="ml-auto text-xs text-slate-400">michael@nexus.com</span>
            </button>
            <button
              onClick={() => handleDemoLogin('team_member')}
              disabled={isLoading}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors text-sm font-medium text-slate-700 dark:text-slate-300 disabled:opacity-60"
            >
              <User className="w-4 h-4 text-emerald-500" />
              Team Member Demo
              <span className="ml-auto text-xs text-slate-400">sarah@nexus.com</span>
            </button>
            <button
              onClick={() => handleDemoLogin('internal_admin')}
              disabled={isLoading}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors text-sm font-medium text-slate-700 dark:text-slate-300 disabled:opacity-60"
            >
              <ShieldCheck className="w-4 h-4 text-violet-500" />
              Platform Admin Demo
              <span className="ml-auto text-xs text-slate-400">admin@trainai.com</span>
            </button>
          </div>

          <p className="text-center text-sm text-slate-500 dark:text-slate-400 mt-8">
            {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
            <button
              onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setErrors({}); }}
              className="text-indigo-600 dark:text-indigo-400 font-medium hover:text-indigo-700 dark:hover:text-indigo-300"
            >
              {mode === 'login' ? 'Sign up free' : 'Sign in'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
