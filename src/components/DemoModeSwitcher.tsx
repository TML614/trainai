import React from 'react';
import { demoCompanies } from '../data/demoCompanies';
import { PlayCircle, X, ChevronDown, Moon, Sun, Users, Shield, GraduationCap, Settings } from 'lucide-react';

interface DemoModeSwitcherProps {
  currentCompanyId?: string;
  onSelectCompany: (company: any) => void;
  onJumpToDashboard: () => void;
  onJumpToAdmin: () => void;
  onExitDemo: () => void;
  currentRole: 'company_admin' | 'team_member' | 'trainer' | 'internal_admin';
  onSwitchRole: (role: 'company_admin' | 'team_member' | 'trainer' | 'internal_admin') => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export default function DemoModeSwitcher({ 
  currentCompanyId, 
  onSelectCompany, 
  onJumpToDashboard, 
  onJumpToAdmin,
  onExitDemo,
  currentRole,
  onSwitchRole,
  theme,
  onToggleTheme
}: DemoModeSwitcherProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="fixed bottom-4 left-4 z-50">
      {isOpen ? (
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-2xl border border-indigo-100 dark:border-slate-800 p-4 w-72 animate-in slide-in-from-bottom-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-semibold">
              <PlayCircle className="w-5 h-5" />
              <span>Demo Mode</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
            <div>
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Company</div>
              <div className="space-y-2">
                {demoCompanies.map(company => (
                  <button
                    key={company.id}
                    onClick={() => {
                      onSelectCompany(company);
                      setIsOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                      currentCompanyId === company.id 
                        ? 'bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 font-medium border border-indigo-200 dark:border-indigo-500/20' 
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 border border-transparent'
                    }`}
                  >
                    <div className="font-medium">{company.name}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">{company.industry}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">User Role</div>
              <div className="space-y-2">
                {[
                  { id: 'company_admin', label: 'Company Admin', icon: Shield },
                  { id: 'team_member', label: 'Team Member', icon: Users },
                  { id: 'trainer', label: 'Trainer / Coach', icon: GraduationCap },
                  { id: 'internal_admin', label: 'Internal Admin', icon: Settings },
                ].map(role => (
                  <button
                    key={role.id}
                    onClick={() => onSwitchRole(role.id as any)}
                    className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                      currentRole === role.id 
                        ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-medium border border-emerald-200 dark:border-emerald-500/20' 
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 border border-transparent'
                    }`}
                  >
                    <role.icon className="w-4 h-4" />
                    {role.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Appearance</div>
              <button
                onClick={onToggleTheme}
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 border border-transparent transition-colors"
              >
                <div className="flex items-center gap-2">
                  {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                  <span>Toggle Dark Mode</span>
                </div>
                <span className="text-xs bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded text-slate-500 dark:text-slate-400 uppercase font-medium">
                  {theme}
                </span>
              </button>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
            <button
              onClick={() => {
                onJumpToDashboard();
                setIsOpen(false);
              }}
              className="w-full py-2 text-sm text-indigo-600 dark:text-indigo-400 font-medium hover:bg-indigo-50 dark:hover:bg-indigo-500/10 rounded-lg transition-colors border border-indigo-100 dark:border-indigo-500/20"
            >
              Preview Dashboard
            </button>
            <button
              onClick={() => {
                onJumpToAdmin();
                setIsOpen(false);
              }}
              className="w-full py-2 text-sm text-slate-700 dark:text-slate-300 font-medium hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors border border-slate-200 dark:border-slate-700"
            >
              Admin Portal
            </button>
            <button
              onClick={onExitDemo}
              className="w-full py-2 text-sm text-red-600 dark:text-red-400 font-medium hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-colors"
            >
              Exit Demo Mode
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-indigo-600 text-white px-4 py-3 rounded-full shadow-lg hover:bg-indigo-700 transition-all flex items-center gap-2 font-medium"
        >
          <PlayCircle className="w-5 h-5" />
          Demo Mode
          <ChevronDown className="w-4 h-4 ml-1" />
        </button>
      )}
    </div>
  );
}
