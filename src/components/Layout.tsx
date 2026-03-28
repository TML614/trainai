import React from 'react';
import { 
  LayoutDashboard, PlayCircle, Settings, LogOut, Menu, X, Download, Calendar, 
  HelpCircle, Moon, Sun, User, Activity, Zap, ShieldAlert, Eye, Target, 
  Users, DollarSign, UserPlus, Shield
} from 'lucide-react';
import { cn } from '../lib/utils';
import { AppState } from '../App';
import { useState, useEffect } from 'react';

export default function Layout({ 
  children, 
  currentView, 
  onNavigate, 
  role = 'company_admin',
  theme = 'light',
  onToggleTheme
}: { 
  children: React.ReactNode, 
  currentView: AppState['view'] | string, 
  onNavigate: (view: AppState['view']) => void, 
  role?: AppState['role'],
  theme?: AppState['theme'],
  onToggleTheme?: () => void
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showInstallPrompt, setShowInstallPrompt] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  useEffect(() => {
    // Simulate PWA install prompt logic
    const hasPrompted = localStorage.getItem('hasPromptedInstall');
    if (!hasPrompted) {
      setTimeout(() => setShowInstallPrompt(true), 3000);
    }

    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleInstall = () => {
    setShowInstallPrompt(false);
    localStorage.setItem('hasPromptedInstall', 'true');
    // Actual PWA install logic would go here
  };

  const sidebarGroups = [
    {
      title: 'Platform',
      show: true,
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, show: true },
        { id: 'training', label: 'Training Portal', icon: PlayCircle, show: true },
        { id: 'booking', label: 'Booking', icon: Calendar, show: role === 'company_admin' },
        { id: 'onboarding', label: 'Onboarding', icon: UserPlus, show: role === 'company_admin' },
        { id: 'funding', label: 'Funding', icon: DollarSign, show: role === 'company_admin' },
        { id: 'users', label: 'Users & Teams', icon: Users, show: role === 'company_admin' },
        { id: 'admin', label: 'Admin Portal', icon: Shield, show: role === 'internal_admin' },
      ]
    },
    {
      title: 'REMi Terminal',
      show: role === 'company_admin' || role === 'internal_admin',
      items: [
        { id: 'remi', label: 'Overview', icon: Activity, show: true },
        { id: 'remi-signals', label: 'Signals', icon: Zap, show: true },
        { id: 'remi-alerts', label: 'Alerts', icon: ShieldAlert, show: true },
        { id: 'remi-coaching', label: 'Coaching', icon: PlayCircle, show: true },
        { id: 'remi-watchlists', label: 'Watchlists', icon: Eye, show: true },
        { id: 'remi-insights', label: 'Insights', icon: Target, show: true },
      ]
    }
  ];

  const mobileNavItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'remi', label: 'REMi', icon: Activity },
    { id: 'training', label: 'Training', icon: PlayCircle },
    { id: 'booking', label: 'Booking', icon: Calendar },
    { id: 'settings', label: 'Support', icon: HelpCircle },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex transition-colors duration-200 pb-16 md:pb-0">
      
      {/* Desktop Sidebar (Premium Dark Mode) */}
      <aside className="hidden md:flex flex-col w-64 bg-[#0a0a0a] border-r border-white/10 sticky top-0 h-screen z-30 flex-shrink-0">
        <div className="h-16 flex items-center px-6 border-b border-white/10">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('dashboard')}>
            <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <span className="text-white font-bold text-xl">A</span>
            </div>
            <span className="font-semibold text-lg tracking-tight text-white">AI Workforce</span>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-8 custom-scrollbar">
          {sidebarGroups.filter(g => g.show).map((group, idx) => (
            <div key={idx}>
              <h3 className="px-3 text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-3">
                {group.title}
              </h3>
              <nav className="space-y-1">
                {group.items.filter(item => item.show).map(item => {
                  const isActive = currentView === item.id || (currentView === 'remi' && item.id.startsWith('remi-'));
                  return (
                    <button
                      key={item.id}
                      onClick={() => onNavigate(item.id as any)}
                      className={cn(
                        "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                        isActive 
                          ? "bg-indigo-500/10 text-indigo-400" 
                          : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                      )}
                    >
                      <item.icon className={cn("w-4 h-4", isActive ? "text-indigo-400" : "text-slate-500")} />
                      {item.label}
                    </button>
                  );
                })}
              </nav>
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-white/10">
          <div className="flex items-center justify-between mb-4 px-2">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-slate-400" />
              </div>
              <div className="text-left">
                <p className="text-xs font-medium text-white truncate w-24">user@example.com</p>
                <p className="text-[10px] text-slate-500 capitalize">{role.replace('_', ' ')}</p>
              </div>
            </div>
            {onToggleTheme && (
              <button 
                onClick={onToggleTheme}
                className="p-1.5 text-slate-500 hover:bg-white/10 rounded-md transition-colors"
                title="Toggle theme"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            )}
          </div>
          <div className="space-y-1">
            <button 
              onClick={() => onNavigate('settings')}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-slate-400 hover:bg-white/5 hover:text-slate-200 transition-colors"
            >
              <Settings className="w-4 h-4 text-slate-500" />
              Settings
            </button>
            <button 
              onClick={() => onNavigate('landing')}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-rose-400/80 hover:bg-rose-500/10 hover:text-rose-400 transition-colors"
            >
              <LogOut className="w-4 h-4 text-rose-500/70" />
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile Header */}
        <div className="md:hidden h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-4 sticky top-0 z-30">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('dashboard')}>
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">A</span>
            </div>
            <span className="font-semibold text-xl tracking-tight dark:text-white">AI Workforce</span>
          </div>
          <div className="flex items-center gap-2">
            {onToggleTheme && (
              <button 
                onClick={onToggleTheme}
                className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
              >
                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            )}
            <div className="relative">
              <button 
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-2 p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
              >
                <div className="w-8 h-8 bg-slate-200 dark:bg-slate-700 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-slate-600 dark:text-slate-300" />
                </div>
              </button>

              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 py-1 z-50">
                  <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-700">
                    <p className="text-sm font-medium text-slate-900 dark:text-white">
                      {role === 'company_admin' ? 'Company Admin' : role === 'trainer' ? 'Trainer' : role === 'internal_admin' ? 'Internal Admin' : 'Team Member'}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">user@example.com</p>
                  </div>
                  <button 
                    onClick={() => {
                      setShowProfileMenu(false);
                      onNavigate('settings');
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50"
                  >
                    Profile Settings
                  </button>
                  <button 
                    onClick={() => onNavigate('landing')}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10"
                  >
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-8 overflow-x-hidden relative max-w-7xl mx-auto w-full">
          {/* Offline Banner */}
          {isOffline && (
            <div className="bg-amber-50 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-800 rounded-2xl p-4 mb-6 flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-amber-100 dark:bg-amber-800/50 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-amber-600 dark:text-amber-400 font-bold">!</span>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-amber-800 dark:text-amber-300">You're offline</h3>
                <p className="text-xs text-amber-700 dark:text-amber-400 mt-1">You can still view your downloaded courses and saved progress.</p>
              </div>
            </div>
          )}

          {/* PWA Install Prompt */}
          {showInstallPrompt && (
            <div className="absolute top-4 right-4 left-4 md:left-auto md:w-96 bg-white dark:bg-slate-800 rounded-2xl p-4 shadow-xl border border-indigo-100 dark:border-slate-700 z-20 animate-in slide-in-from-top-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Download className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-900 dark:text-white text-sm">Install App</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Add to your home screen for faster access to your training portal.</p>
                  <div className="flex gap-2 mt-3">
                    <button onClick={handleInstall} className="px-3 py-1.5 bg-indigo-600 text-white text-xs font-medium rounded-lg hover:bg-indigo-700">Install</button>
                    <button onClick={() => setShowInstallPrompt(false)} className="px-3 py-1.5 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-medium rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600">Not Now</button>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 z-40 pb-safe">
        <nav className="flex items-center justify-around px-2 py-2">
          {mobileNavItems.map(item => {
            const isActive = currentView === item.id || (item.id === 'settings' && currentView === 'settings');
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id as any)}
                className={cn(
                  "flex flex-col items-center justify-center w-16 h-12 rounded-lg transition-colors",
                  isActive 
                    ? "text-indigo-600 dark:text-indigo-400" 
                    : "text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
                )}
              >
                <item.icon className={cn("w-5 h-5 mb-1", isActive && "fill-indigo-100 dark:fill-indigo-900/30")} />
                <span className="text-[10px] font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.2);
        }
      `}</style>
    </div>
  );
}
