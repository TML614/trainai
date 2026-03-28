import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PlayCircle, Clock, Search, Filter, MessageSquare, Star, TrendingUp, Users, Award, BookOpen, ArrowLeft, CheckCircle2, Download, LayoutDashboard, UploadCloud, Lock } from 'lucide-react';
import Layout from './Layout';
import { AppState } from '../App';
import { cn } from '../lib/utils';

const CATEGORIES = ['All', 'Beginner', 'Automation', 'Sales AI', 'Marketing AI', 'Live Replays'];

const VIDEOS = [
  { id: 1, title: 'ChatGPT for Daily Workflows', instructor: 'Sarah Jenkins', duration: '45 min', category: 'Beginner', rating: 4.9, image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800' },
  { id: 2, title: 'Building Zapier Automations', instructor: 'Mike Chen', duration: '60 min', category: 'Automation', rating: 4.8, image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800', requires: 1 },
  { id: 3, title: 'AI-Powered Sales Outreach', instructor: 'David Ross', duration: '30 min', category: 'Sales AI', rating: 4.7, image: 'https://images.unsplash.com/photo-1552581234-26160f608093?auto=format&fit=crop&q=80&w=800', requires: 1 },
  { id: 4, title: 'Content Creation with Claude', instructor: 'Emily White', duration: '40 min', category: 'Marketing AI', rating: 4.9, image: 'https://images.unsplash.com/photo-1432821596592-e2c18b78144f?auto=format&fit=crop&q=80&w=800' },
  { id: 5, title: 'Live Q&A: Prompt Engineering', instructor: 'Sarah Jenkins', duration: '55 min', category: 'Live Replays', rating: 4.6, image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800' },
  { id: 6, title: 'Advanced Data Extraction', instructor: 'Mike Chen', duration: '75 min', category: 'Automation', rating: 4.9, image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800', requires: 2 },
];

export default function TrainingPortal({ onNavigate, role = 'company_admin', theme, onToggleTheme }: { onNavigate: (view: AppState['view']) => void, role?: AppState['role'], theme?: AppState['theme'], onToggleTheme?: () => void }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedVideo, setSelectedVideo] = useState<any>(null);
  const [isCompleted, setIsCompleted] = useState(false);
  const [completedVideos, setCompletedVideos] = useState<number[]>([]);
  const [videoProgress, setVideoProgress] = useState<Record<number, number>>({});
  const [isPlaying, setIsPlaying] = useState(false);

  React.useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && selectedVideo && !isCompleted) {
      interval = setInterval(() => {
        setVideoProgress(prev => {
          const currentProgress = prev[selectedVideo.id] || 0;
          if (currentProgress >= 100) {
            setIsPlaying(false);
            return prev;
          }
          return { ...prev, [selectedVideo.id]: currentProgress + 10 };
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, selectedVideo, isCompleted]);

  const filteredVideos = activeCategory === 'All' 
    ? VIDEOS 
    : VIDEOS.filter(v => v.category === activeCategory);

  const handleComplete = () => {
    setIsCompleted(true);
    if (selectedVideo && !completedVideos.includes(selectedVideo.id)) {
      setCompletedVideos(prev => [...prev, selectedVideo.id]);
      setVideoProgress(prev => ({ ...prev, [selectedVideo.id]: 100 }));
    }
    setIsPlaying(false);
  };

  const handleReturnToDashboard = () => {
    setIsCompleted(false);
    setSelectedVideo(null);
    onNavigate('dashboard');
  };

  const handleReturnToPortal = () => {
    setIsCompleted(false);
    setSelectedVideo(null);
  };

  if (selectedVideo) {
    if (isCompleted) {
      return (
        <Layout currentView="training" onNavigate={onNavigate} role={role} theme={theme} onToggleTheme={onToggleTheme}>
          <div className="max-w-3xl mx-auto py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center min-h-[60vh]">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full bg-white dark:bg-slate-900 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800 p-8 text-center"
            >
              <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                Training Completed!
              </h2>
              <p className="text-slate-600 dark:text-slate-400 mb-8">
                Great job finishing "{selectedVideo.title}". Your progress has been saved.
              </p>
              
              <div className="space-y-4 max-w-sm mx-auto">
                <button
                  onClick={() => {
                    const btn = document.activeElement as HTMLButtonElement;
                    const originalText = btn.innerText;
                    btn.innerText = 'Installing...';
                    setTimeout(() => {
                      btn.innerText = 'Installed!';
                      btn.classList.replace('bg-indigo-600', 'bg-emerald-600');
                      btn.classList.replace('hover:bg-indigo-700', 'hover:bg-emerald-700');
                    }, 1500);
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white px-6 py-4 rounded-xl font-medium hover:bg-indigo-700 transition-colors shadow-sm"
                >
                  <Download className="w-5 h-5" />
                  Install App for Daily Learning
                </button>
                <button
                  onClick={handleReturnToPortal}
                  className="w-full flex items-center justify-center gap-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-6 py-4 rounded-xl font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                >
                  <ArrowLeft className="w-5 h-5" />
                  Return to Training Portal
                </button>
              </div>
            </motion.div>
          </div>
        </Layout>
      );
    }

    return (
      <Layout currentView="training" onNavigate={onNavigate} role={role} theme={theme} onToggleTheme={onToggleTheme}>
        <div className="max-w-5xl mx-auto">
          <button 
            onClick={() => setSelectedVideo(null)}
            className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Training Portal
          </button>
          
          <div className="bg-slate-900 rounded-3xl overflow-hidden shadow-xl mb-8">
            <div className="aspect-video relative bg-black flex items-center justify-center">
              <img src={selectedVideo.image} alt={selectedVideo.title} className="absolute inset-0 w-full h-full object-cover opacity-50" />
              <div className="absolute inset-0 flex items-center justify-center">
                <button onClick={(e) => {
                  const btn = e.currentTarget;
                  btn.classList.add('scale-90', 'opacity-50');
                  setTimeout(() => btn.classList.remove('scale-90', 'opacity-50'), 200);
                  setIsPlaying(!isPlaying);
                }} className="w-20 h-20 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md flex items-center justify-center transition-all hover:scale-105">
                  {isPlaying ? (
                    <div className="w-6 h-6 border-l-4 border-r-4 border-white h-8" />
                  ) : (
                    <PlayCircle className="w-10 h-10 text-white ml-1" />
                  )}
                </button>
              </div>
              {/* Simulated Progress Bar */}
              <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-white/20">
                <div 
                  className="h-full bg-indigo-500 transition-all duration-1000 ease-linear" 
                  style={{ width: `${videoProgress[selectedVideo.id] || 0}%` }} 
                />
              </div>
            </div>
            <div className="p-8">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-400 text-xs font-bold uppercase tracking-wider">
                      {selectedVideo.category}
                    </span>
                    <span className="flex items-center gap-1 text-sm font-medium text-slate-400">
                      <Clock className="w-4 h-4" /> {selectedVideo.duration}
                    </span>
                  </div>
                  <h1 className="text-3xl font-bold text-white mb-2">{selectedVideo.title}</h1>
                  <p className="text-slate-400 text-lg">Instructor: {selectedVideo.instructor}</p>
                </div>
                <button 
                  onClick={handleComplete}
                  className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-indigo-700 transition-colors"
                >
                  <CheckCircle2 className="w-5 h-5" />
                  Mark Complete
                </button>
              </div>
              
              <div className="mt-8 bg-slate-800/50 rounded-2xl p-6 border border-slate-700">
                <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                  Personalized Onboarding Checklist
                </h3>
                <p className="text-slate-400 mb-6">Complete these steps to master {selectedVideo.title}:</p>
                
                <div className="space-y-4">
                  {[
                    { title: 'Watch the full training video', desc: 'Understand the core concepts and workflows.', completed: (videoProgress[selectedVideo.id] || 0) >= 90 },
                    { title: 'Download the companion workbook', desc: 'Access templates and cheat sheets.', completed: false },
                    { title: 'Complete the interactive quiz', desc: 'Test your knowledge on the material.', completed: false },
                    { title: 'Apply the workflow to a real task', desc: 'Use the AI tool in your daily work.', completed: false },
                  ].map((task, idx) => (
                    <div key={idx} className="flex items-start gap-4 p-4 rounded-xl bg-slate-800 border border-slate-700 hover:border-slate-600 transition-colors">
                      <div className={cn(
                        "w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5",
                        task.completed ? "bg-emerald-500 text-white" : "bg-slate-700 text-slate-400"
                      )}>
                        {task.completed ? <CheckCircle2 className="w-4 h-4" /> : <span className="text-xs font-medium">{idx + 1}</span>}
                      </div>
                      <div>
                        <h4 className={cn("font-medium mb-1", task.completed ? "text-slate-300 line-through" : "text-white")}>{task.title}</h4>
                        <p className="text-sm text-slate-400">{task.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout currentView="training" onNavigate={onNavigate} role={role} theme={theme} onToggleTheme={onToggleTheme}>
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header & Search */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-8">
          <div>
            <button 
              onClick={() => onNavigate('dashboard')}
              className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Dashboard
            </button>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
              {role === 'trainer' ? 'Instructor Portal' : role === 'internal_admin' ? 'Content Management' : 'Training Portal'}
            </h1>
            <p className="text-slate-500 dark:text-slate-400">
              {role === 'trainer' ? 'Manage your courses, live sessions, and student engagement.' : role === 'internal_admin' ? 'Manage global training library and instructor assignments.' : 'Master AI workflows with our on-demand library and live sessions.'}
            </p>
          </div>
          
          <div className="flex items-center gap-4 mt-8 md:mt-10">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input 
                type="text" 
                placeholder={role === 'trainer' ? "Search my courses..." : role === 'internal_admin' ? "Search all content..." : "Search classes..."}
                className="pl-10 pr-4 py-2.5 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none w-full sm:w-64 text-sm"
              />
            </div>
            <button onClick={(e) => {
              const btn = e.currentTarget;
              btn.classList.toggle('bg-slate-100');
              btn.classList.toggle('dark:bg-slate-800');
            }} className="flex items-center gap-2 px-4 py-2.5 rounded-full border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-medium transition-colors">
              <Filter className="w-4 h-4" />
              <span className="hidden sm:inline">Filters</span>
            </button>
          </div>
        </div>

        {role === 'trainer' ? (
          <>
            {/* Trainer Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-indigo-100 dark:bg-indigo-500/10 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">1,240</div>
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Total Students</div>
                </div>
              </div>
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                  <Star className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">4.9</div>
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Avg Rating</div>
                </div>
              </div>
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-orange-100 dark:bg-orange-500/10 flex items-center justify-center text-orange-600 dark:text-orange-400">
                  <PlayCircle className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">18</div>
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Active Courses</div>
                </div>
              </div>
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">42</div>
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Unread Q&A</div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">My Courses</h2>
              <button onClick={(e) => {
                const btn = e.currentTarget;
                const originalText = btn.innerText;
                btn.innerText = 'Creating...';
                setTimeout(() => btn.innerText = originalText, 1000);
              }} className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors">
                + Create New Course
              </button>
            </div>
          </>
        ) : role === 'internal_admin' ? (
          <>
            {/* Internal Admin Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-indigo-100 dark:bg-indigo-500/10 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                  <PlayCircle className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">245</div>
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Total Courses</div>
                </div>
              </div>
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">48</div>
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Active Instructors</div>
                </div>
              </div>
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-orange-100 dark:bg-orange-500/10 flex items-center justify-center text-orange-600 dark:text-orange-400">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">12k</div>
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Monthly Views</div>
                </div>
              </div>
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400">
                  <Star className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">4.8</div>
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Global Rating</div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Content Library</h2>
              <button onClick={(e) => {
                const btn = e.currentTarget;
                const originalText = btn.innerText;
                btn.innerText = 'Uploading...';
                setTimeout(() => btn.innerText = originalText, 1000);
              }} className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors">
                <UploadCloud className="w-4 h-4 inline mr-2" /> Upload Content
              </button>
            </div>
          </>
        ) : (
          <>
            {/* Peloton-style Stats Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-orange-100 dark:bg-orange-500/10 flex items-center justify-center text-orange-600 dark:text-orange-400">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">12</div>
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Day Streak</div>
                </div>
              </div>
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-indigo-100 dark:bg-indigo-500/10 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                  <PlayCircle className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">24</div>
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Classes Taken</div>
                </div>
              </div>
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">5</div>
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Badges Earned</div>
                </div>
              </div>
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400">
                  {role === 'team_member' ? <BookOpen className="w-6 h-6" /> : <Users className="w-6 h-6" />}
                </div>
                <div>
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">
                    {role === 'team_member' ? '3' : '8/10'}
                  </div>
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    {role === 'team_member' ? 'Courses Active' : 'Team Active'}
                  </div>
                </div>
              </div>
            </div>

            {/* Categories */}
            <div className="flex overflow-x-auto pb-4 gap-2 scrollbar-hide">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all",
                    activeCategory === cat 
                      ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-sm" 
                      : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </>
        )}

        {/* Featured / Live Now */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative rounded-3xl overflow-hidden bg-slate-900 text-white mb-12">
          <div className="absolute inset-0">
            <img src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&q=80&w=2000" alt="Live Session" className="w-full h-full object-cover opacity-30" />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent" />
          </div>
          <div className="relative p-8 md:p-12 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/20 text-rose-400 text-xs font-bold uppercase tracking-wider mb-4 border border-rose-500/30">
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
              Live Now
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Weekly AI Implementation Workshop</h2>
            <p className="text-slate-300 mb-8 text-lg">Join Sarah Jenkins for a live walkthrough of building custom GPTs for your sales team. Bring your questions!</p>
            
            <div className="flex flex-wrap items-center gap-4">
              <button onClick={(e) => {
                const btn = e.currentTarget;
                const originalText = btn.innerText;
                btn.innerText = 'Joining...';
                setTimeout(() => btn.innerText = originalText, 1000);
              }} className="flex items-center gap-2 bg-indigo-600 text-white px-8 py-3 rounded-full font-medium hover:bg-indigo-700 transition-colors shadow-sm">
                <PlayCircle className="w-5 h-5" />
                Join Session
              </button>
              <button onClick={(e) => {
                const btn = e.currentTarget;
                const originalText = btn.innerText;
                btn.innerText = 'Connecting...';
                setTimeout(() => btn.innerText = originalText, 1000);
              }} className="flex items-center gap-2 bg-white/10 text-white px-6 py-3 rounded-full font-medium hover:bg-white/20 transition-colors backdrop-blur-sm">
                <MessageSquare className="w-5 h-5" />
                Ask a Coach
              </button>
            </div>
          </div>
        </motion.div>

        {/* Video Grid */}
        <div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">{activeCategory === 'All' ? 'Recommended for You' : activeCategory}</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVideos.map((video, i) => {
              const isLocked = video.requires && !completedVideos.includes(video.requires);
              return (
              <motion.div 
                key={video.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={cn("group", isLocked ? "opacity-75 cursor-not-allowed" : "cursor-pointer")}
                onClick={() => !isLocked && setSelectedVideo(video)}
              >
                <div className="relative aspect-video rounded-2xl overflow-hidden mb-4 bg-slate-100 dark:bg-slate-800">
                  <img src={video.image} alt={video.title} className={cn("w-full h-full object-cover transition-transform duration-500", !isLocked && "group-hover:scale-105", isLocked && "grayscale")} />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                  <div className="absolute bottom-3 right-3 px-2 py-1 rounded-md bg-black/70 text-white text-xs font-medium backdrop-blur-sm">
                    {video.duration}
                  </div>
                  {videoProgress[video.id] > 0 && (
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/30">
                      <div 
                        className="h-full bg-indigo-500" 
                        style={{ width: `${videoProgress[video.id]}%` }} 
                      />
                    </div>
                  )}
                  {completedVideos.includes(video.id) && (
                    <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-indigo-500 flex items-center justify-center shadow-lg">
                      <CheckCircle2 className="w-4 h-4 text-white" />
                    </div>
                  )}
                  {isLocked ? (
                    <div className="absolute inset-0 bg-slate-900/60 flex items-center justify-center backdrop-blur-sm">
                      <div className="bg-slate-900/80 text-white px-4 py-2 rounded-full flex items-center gap-2 text-sm font-medium">
                        <Lock className="w-4 h-4" />
                        Locked
                      </div>
                    </div>
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center shadow-lg">
                        <PlayCircle className="w-6 h-6 text-indigo-600 ml-1" />
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">{video.category}</span>
                    <div className="flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                      <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                      {video.rating}
                    </div>
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-2">{video.title}</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{video.instructor}</p>
                </div>
              </motion.div>
            )})}
          </div>
        </div>

      </div>

      {/* Floating Ask a Coach Button */}
      <button onClick={(e) => {
        const btn = e.currentTarget;
        btn.classList.add('scale-90');
        setTimeout(() => btn.classList.remove('scale-90'), 200);
      }} className="fixed bottom-8 right-8 bg-slate-900 dark:bg-indigo-600 text-white p-4 rounded-full shadow-2xl hover:bg-slate-800 dark:hover:bg-indigo-700 transition-transform hover:scale-105 flex items-center gap-3 z-50">
        <MessageSquare className="w-6 h-6" />
        <span className="font-medium pr-2 hidden sm:inline">Ask a Coach</span>
      </button>
    </Layout>
  );
}
