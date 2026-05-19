/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import AuthPage from './components/AuthPage';
import IntakeFlow from './components/IntakeFlow';
import RecommendationPage from './components/RecommendationPage';
import ResultsSummary from './components/ResultsSummary';
import BookingSystem from './components/BookingSystem';
import Checkout from './components/Checkout';
import Dashboard from './components/Dashboard';
import TrainingPortal from './components/TrainingPortal';
import Settings from './components/Settings';
import DemoModeSwitcher from './components/DemoModeSwitcher';
import AdminPortal from './components/AdminPortal';
import RemiTerminal from './components/RemiTerminal';
import CertificatesPage from './components/CertificatesPage';
import { demoCompanies } from './data/demoCompanies';
import { apiSignup } from './lib/api';

export type AppState = {
  view: 'landing' | 'auth' | 'intake' | 'recommendations' | 'results' | 'booking' | 'checkout' | 'dashboard' | 'training' | 'settings' | 'admin' | 'remi' | 'remi-signals' | 'remi-alerts' | 'remi-watchlists' | 'remi-insights' | 'remi-coaching' | 'onboarding' | 'funding' | 'users' | 'certificates';
  companyData: any;
  selectedPackage: any;
  isDemoMode: boolean;
  demoCompanyId?: string;
  role: 'company_admin' | 'team_member' | 'trainer' | 'internal_admin';
  theme: 'light' | 'dark';
  user: { email: string; name: string; company: string } | null;
};

export default function App() {
  const [appState, setAppState] = useState<AppState>({
    view: 'landing',
    companyData: {},
    selectedPackage: null,
    isDemoMode: false,
    role: 'company_admin',
    theme: 'light',
    user: null,
  });

  const navigate = (view: AppState['view']) => setAppState((prev) => ({ ...prev, view }));
  const updateCompanyData = (data: any) => setAppState((prev) => ({ ...prev, companyData: { ...prev.companyData, ...data } }));
  const selectPackage = (pkg: any) => setAppState((prev) => ({ ...prev, selectedPackage: pkg }));
  const setRole = (role: AppState['role']) => setAppState((prev) => ({ ...prev, role }));
  const toggleTheme = () => setAppState((prev) => ({ ...prev, theme: prev.theme === 'light' ? 'dark' : 'light' }));

  const handleAuth = (user: { email: string; name: string; company: string; role: AppState['role'] }) => {
    // Persist user to DB (fire and forget)
    apiSignup(user.email, user.name, user.company, user.role).catch(() => {});
    setAppState((prev) => ({
      ...prev,
      view: 'dashboard',
      user: { email: user.email, name: user.name, company: user.company },
      role: user.role,
      companyData: { ...prev.companyData, companyName: user.company, userName: user.name },
    }));
  };

  const startDemoMode = (companyId: string = 'law-firm') => {
    const demoCompany = demoCompanies.find(c => c.id === companyId) || demoCompanies[0];
    setAppState((prev) => ({
      ...prev,
      view: 'recommendations',
      companyData: demoCompany,
      selectedPackage: null,
      isDemoMode: true,
      demoCompanyId: demoCompany.id,
    }));
  };

  const exitDemoMode = () => {
    setAppState((prev) => ({
      ...prev,
      view: 'landing',
      companyData: {},
      selectedPackage: null,
      isDemoMode: false,
    }));
  };

  return (
    <div className={`min-h-screen bg-slate-50 dark:bg-slate-950 font-sans text-slate-900 dark:text-slate-100 ${appState.theme === 'dark' ? 'dark' : ''}`}>
      {appState.isDemoMode && (
        <div className="bg-indigo-600 text-white text-center py-2 text-sm font-medium sticky top-0 z-50 shadow-md">
          Demo Mode: Sample Company Preview ({appState.companyData.name})
        </div>
      )}

      {appState.view === 'landing' && (
        <LandingPage
          onStart={() => navigate('auth')}
          onStartDemo={() => startDemoMode()}
          theme={appState.theme}
          onToggleTheme={toggleTheme}
        />
      )}
      {appState.view === 'auth' && (
        <AuthPage
          onAuth={handleAuth}
          initialMode="signup"
          theme={appState.theme}
          onToggleTheme={toggleTheme}
        />
      )}
      {appState.view === 'intake' && (
        <IntakeFlow
          onComplete={(data) => {
            updateCompanyData(data);
            navigate('recommendations');
          }}
        />
      )}
      {appState.view === 'recommendations' && (
        <RecommendationPage
          companyData={appState.companyData}
          onSelectPackage={(pkg) => {
            selectPackage(pkg);
            navigate('results');
          }}
        />
      )}
      {appState.view === 'results' && (
        <ResultsSummary
          companyData={appState.companyData}
          selectedPackage={appState.selectedPackage}
          onSelectPackage={selectPackage}
          onContinue={() => navigate('booking')}
          onBack={() => navigate('recommendations')}
        />
      )}
      {appState.view === 'booking' && (
        <BookingSystem
          onComplete={() => navigate('checkout')}
          onBack={() => navigate('results')}
        />
      )}
      {appState.view === 'checkout' && (
        <Checkout
          companyData={appState.companyData}
          selectedPackage={appState.selectedPackage}
          onComplete={() => navigate('dashboard')}
          onBack={() => navigate('booking')}
        />
      )}
      {appState.view === 'dashboard' && (
        <Dashboard
          onNavigate={navigate}
          companyData={appState.companyData}
          selectedPackage={appState.selectedPackage}
          role={appState.role}
          theme={appState.theme}
          onToggleTheme={toggleTheme}
        />
      )}
      {appState.view === 'training' && (
        <TrainingPortal
          onNavigate={navigate}
          role={appState.role}
          theme={appState.theme}
          onToggleTheme={toggleTheme}
          user={appState.user}
        />
      )}
      {appState.view === 'certificates' && (
        <CertificatesPage
          onNavigate={navigate}
          role={appState.role}
          theme={appState.theme}
          onToggleTheme={toggleTheme}
          user={appState.user}
        />
      )}
      {appState.view === 'settings' && (
        <Settings
          onNavigate={navigate}
          role={appState.role}
          companyData={appState.companyData}
          theme={appState.theme}
          onToggleTheme={toggleTheme}
        />
      )}
      {appState.view.startsWith('remi') && (
        <RemiTerminal
          onNavigate={navigate}
          currentView={appState.view}
          role={appState.role}
          theme={appState.theme}
          onToggleTheme={toggleTheme}
        />
      )}
      {(appState.view === 'admin' || appState.view === 'funding' || appState.view === 'users') && (
        <AdminPortal
          onNavigate={navigate}
          onStartDemo={startDemoMode}
          currentView={appState.view}
          role={appState.role}
          theme={appState.theme}
          onToggleTheme={toggleTheme}
        />
      )}
      {appState.view === 'onboarding' && (
        <Dashboard
          onNavigate={navigate}
          companyData={appState.companyData}
          selectedPackage={appState.selectedPackage}
          role={appState.role}
          theme={appState.theme}
          onToggleTheme={toggleTheme}
        />
      )}

      {appState.isDemoMode && (
        <DemoModeSwitcher
          currentCompanyId={appState.demoCompanyId}
          onSelectCompany={(company) => startDemoMode(company.id)}
          onJumpToDashboard={() => navigate('dashboard')}
          onJumpToAdmin={() => navigate('admin')}
          onExitDemo={exitDemoMode}
          currentRole={appState.role}
          onSwitchRole={setRole}
          theme={appState.theme}
          onToggleTheme={toggleTheme}
        />
      )}
    </div>
  );
}
