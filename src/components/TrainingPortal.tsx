import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { PlayCircle, Clock, Search, Filter, Star, TrendingUp, Users, Award, BookOpen, ArrowLeft, CheckCircle2, Lock, Video, Bot, Zap, BarChart2, FileText, Download } from 'lucide-react';
import Layout from './Layout';
import VideoQuiz from './VideoQuiz';
import AIChatCoach from './AIChatCoach';
import CertificateCard from './CertificateCard';
import { AppState } from '../App';
import { cn } from '../lib/utils';
import { saveProgress, saveQuizScore, issueCertificate, fetchCertificates, fetchProgress, downloadProgressCSV, type Certificate } from '../lib/api';

const CATEGORIES = ['All', 'Foundations', 'Automation', 'Sales & Marketing', 'Operations', 'Industry-Specific', 'Live Replays'];

const VIDEOS = [
  { 
    id: 1, 
    title: 'AI Foundations: ChatGPT for Daily Work', 
    instructor: 'TrainAI Studio', 
    duration: '32 min', 
    category: 'Foundations', 
    rating: 4.9, 
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800',
    description: 'Learn the core concepts of working with AI tools. Covers prompt engineering basics, use cases, and how to integrate AI into your daily workflow.',
    modules: 4,
    level: 'Beginner'
  },
  { 
    id: 2, 
    title: 'Automating Repetitive Tasks with AI', 
    instructor: 'TrainAI Studio', 
    duration: '48 min', 
    category: 'Automation', 
    rating: 4.8, 
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800', 
    requires: 1,
    description: 'Build your first automated workflow using AI tools. Covers Zapier + AI integrations, document processing, and email automation.',
    modules: 5,
    level: 'Intermediate'
  },
  { 
    id: 3, 
    title: 'AI-Powered Sales Outreach at Scale', 
    instructor: 'TrainAI Studio', 
    duration: '28 min', 
    category: 'Sales & Marketing', 
    rating: 4.7, 
    image: 'https://images.unsplash.com/photo-1552581234-26160f608093?auto=format&fit=crop&q=80&w=800', 
    requires: 1,
    description: 'Personalize outreach at scale using AI. Covers lead research automation, email personalization, and follow-up sequences.',
    modules: 3,
    level: 'Intermediate'
  },
  { 
    id: 4, 
    title: 'Content Creation & Marketing with AI', 
    instructor: 'TrainAI Studio', 
    duration: '40 min', 
    category: 'Sales & Marketing', 
    rating: 4.9, 
    image: 'https://images.unsplash.com/photo-1432821596592-e2c18b78144f?auto=format&fit=crop&q=80&w=800',
    description: 'Create high-quality content 10x faster using Claude and ChatGPT. Blog posts, social media, email newsletters, and ad copy.',
    modules: 4,
    level: 'Beginner'
  },
  { 
    id: 5, 
    title: 'AI for Operations & Reporting', 
    instructor: 'TrainAI Studio', 
    duration: '36 min', 
    category: 'Operations', 
    rating: 4.8, 
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
    description: 'Automate your reporting pipeline using AI. Covers data analysis, summary generation, and dashboard creation from raw data.',
    modules: 4,
    level: 'Intermediate'
  },
  { 
    id: 6, 
    title: 'AI for Legal & Professional Services', 
    instructor: 'TrainAI Studio', 
    duration: '44 min', 
    category: 'Industry-Specific', 
    rating: 4.9, 
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=800', 
    requires: 1,
    description: 'Purpose-built for legal teams. Document review, contract summarization, client intake automation, and research acceleration.',
    modules: 5,
    level: 'Advanced'
  },
  { 
    id: 7, 
    title: 'AI for Healthcare & Medical Teams', 
    instructor: 'TrainAI Studio', 
    duration: '38 min', 
    category: 'Industry-Specific', 
    rating: 4.8, 
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800',
    requires: 1,
    description: 'HIPAA-conscious AI workflows for healthcare. Covers ambient scribing, patient communication, and claim documentation.',
    modules: 4,
    level: 'Advanced'
  },
  { 
    id: 8, 
    title: 'Live Q&A: Advanced Prompt Engineering', 
    instructor: 'TrainAI Studio', 
    duration: '55 min', 
    category: 'Live Replays', 
    rating: 4.6, 
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800',
    description: 'Replay of our monthly live Q&A session. Real questions from real teams, answered with practical, actionable prompt strategies.',
    modules: 1,
    level: 'All Levels'
  },
];

const levelColors: Record<string, string> = {
  'Beginner': 'bg-emerald-100 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
  'Intermediate': 'bg-indigo-100 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-400',
  'Advanced': 'bg-orange-100 dark:bg-orange-500/10 text-orange-700 dark:text-orange-400',
  'All Levels': 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300',
};

export default function TrainingPortal({ onNavigate, role = 'company_admin', theme, onToggleTheme, user }: { onNavigate: (view: AppState['view']) => void, role?: AppState['role'], theme?: AppState['theme'], onToggleTheme?: () => void, user?: { email: string; name: string; company: string } | null }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedVideo, setSelectedVideo] = useState<any>(null);
  const [isCompleted, setIsCompleted] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [completedVideos, setCompletedVideos] = useState<number[]>([]);
  const [videoProgress, setVideoProgress] = useState<Record<number, number>>({});
  const [isPlaying, setIsPlaying] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [earnedCert, setEarnedCert] = useState<Certificate | null>(null);

  // Load persisted progress from DB
  useEffect(() => {
    if (!user?.email) return;
    fetchProgress(user.email).then(records => {
      const progressMap: Record<number, number> = {};
      const completed: number[] = [];
      records.forEach(r => {
        progressMap[r.video_id] = r.progress_pct;
        if (r.completed) completed.push(r.video_id);
      });
      setVideoProgress(progressMap);
      setCompletedVideos(completed);
    });
  }, [user?.email]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && selectedVideo && !isCompleted) {
      interval = setInterval(() => {
        setVideoProgress(prev => {
          const currentProgress = prev[selectedVideo.id] || 0;
          if (currentProgress >= 100) {
            setIsPlaying(false);
            return prev;
          }
          const next = currentProgress + 5;
          // Persist progress every 20%
          if (next % 20 === 0 && user?.email) {
            saveProgress(user.email, selectedVideo.id, next, false);
          }
          return { ...prev, [selectedVideo.id]: next };
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, selectedVideo, isCompleted]);

  const filteredVideos = VIDEOS.filter(v => {
    const matchesCategory = activeCategory === 'All' || v.category === activeCategory;
    const matchesSearch = !searchQuery || v.title.toLowerCase().includes(searchQuery.toLowerCase()) || v.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleMarkComplete = () => {
    setShowQuiz(true);
    setIsPlaying(false);
  };

  const handleQuizComplete = async (score: number, total: number, passed: boolean) => {
    setShowQuiz(false);
    setIsCompleted(true);
    if (selectedVideo && !completedVideos.includes(selectedVideo.id)) {
      setCompletedVideos(prev => [...prev, selectedVideo.id]);
      setVideoProgress(prev => ({ ...prev, [selectedVideo.id]: 100 }));
    }
    if (user?.email) {
      await saveProgress(user.email, selectedVideo.id, 100, true);
      await saveQuizScore(user.email, selectedVideo.id, score, total, passed);
      if (passed) {
        const certResult = await issueCertificate(user.email, user.name, user.company, selectedVideo.id, selectedVideo.title);
        if (certResult.certificate) setEarnedCert(certResult.certificate);
      }
    }
  };

  const handleQuizSkip = async () => {
    setShowQuiz(false);
    setIsCompleted(true);
    if (selectedVideo && !completedVideos.includes(selectedVideo.id)) {
      setCompletedVideos(prev => [...prev, selectedVideo.id]);
      setVideoProgress(prev => ({ ...prev, [selectedVideo.id]: 100 }));
    }
    if (user?.email) {
      await saveProgress(user.email, selectedVideo.id, 100, true);
    }
  };

  const handleReturnToPortal = () => {
    setIsCompleted(false);
    setShowQuiz(false);
    setSelectedVideo(null);
    setEarnedCert(null);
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
                Module Completed!
              </h2>
              <p className="text-slate-600 dark:text-slate-400 mb-6">
                Great work finishing "{selectedVideo.title}". Your progress has been recorded.
              </p>

              {/* Certificate earned */}
              {earnedCert && (
                <div className="mb-6 mx-auto max-w-xs">
                  <CertificateCard cert={earnedCert} />
                </div>
              )}
              
              <div className="space-y-3 max-w-sm mx-auto">
                <button
                  onClick={handleReturnToPortal}
                  className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white px-6 py-4 rounded-xl font-medium hover:bg-indigo-700 transition-colors shadow-sm"
                >
                  <PlayCircle className="w-5 h-5" />
                  Continue Learning
                </button>
                <button
                  onClick={() => onNavigate('certificates')}
                  className="w-full flex items-center justify-center gap-2 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 px-6 py-4 rounded-xl font-medium hover:bg-emerald-100 dark:hover:bg-emerald-500/20 transition-colors border border-emerald-200 dark:border-emerald-500/20"
                >
                  <Award className="w-5 h-5" />
                  View My Certificates
                </button>
                <button
                  onClick={() => onNavigate('dashboard')}
                  className="w-full flex items-center justify-center gap-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-6 py-4 rounded-xl font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                >
                  <ArrowLeft className="w-5 h-5" />
                  Back to Dashboard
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
            Back to Video Library
          </button>
          
          <div className="bg-slate-900 rounded-3xl overflow-hidden shadow-xl mb-8">
            <div className="aspect-video relative bg-black flex items-center justify-center">
              <img src={selectedVideo.image} alt={selectedVideo.title} className="absolute inset-0 w-full h-full object-cover opacity-40" />
              
              {/* AI Twin Instructor Badge */}
              <div className="absolute top-4 left-4 flex items-center gap-2 bg-black/60 backdrop-blur-sm rounded-full px-3 py-1.5">
                <Bot className="w-4 h-4 text-indigo-400" />
                <span className="text-xs font-medium text-white">AI Instructor</span>
              </div>

              <div className="absolute inset-0 flex items-center justify-center">
                <button onClick={(e) => {
                  const btn = e.currentTarget;
                  btn.classList.add('scale-90', 'opacity-50');
                  setTimeout(() => btn.classList.remove('scale-90', 'opacity-50'), 200);
                  setIsPlaying(!isPlaying);
                }} className="w-20 h-20 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md flex items-center justify-center transition-all hover:scale-105">
                  {isPlaying ? (
                    <div className="flex gap-1.5">
                      <div className="w-3 h-8 bg-white rounded-sm" />
                      <div className="w-3 h-8 bg-white rounded-sm" />
                    </div>
                  ) : (
                    <PlayCircle className="w-10 h-10 text-white ml-1" />
                  )}
                </button>
              </div>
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
                    <span className={cn("px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider", levelColors[selectedVideo.level] || levelColors['All Levels'])}>
                      {selectedVideo.level}
                    </span>
                    <span className="flex items-center gap-1 text-sm font-medium text-slate-400">
                      <Clock className="w-4 h-4" /> {selectedVideo.duration}
                    </span>
                    <span className="flex items-center gap-1 text-sm font-medium text-slate-400">
                      <BookOpen className="w-4 h-4" /> {selectedVideo.modules} modules
                    </span>
                  </div>
                  <h1 className="text-3xl font-bold text-white mb-2">{selectedVideo.title}</h1>
                  <p className="text-slate-400">{selectedVideo.description}</p>
                </div>
                <button 
                  onClick={handleMarkComplete}
                  className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-indigo-700 transition-colors"
                >
                  <CheckCircle2 className="w-5 h-5" />
                  Mark Complete
                </button>
              </div>
              
              <div className="mt-8 bg-slate-800/50 rounded-2xl p-6 border border-slate-700">
                <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                  Learning Checklist
                </h3>
                <div className="space-y-4">
                  {[
                    { title: 'Watch the full training video', desc: 'Your AI instructor covers every concept clearly — no prior experience needed.', completed: (videoProgress[selectedVideo.id] || 0) >= 90 },
                    { title: 'Download the companion workbook', desc: 'Templates and cheat sheets to apply what you learn immediately.', completed: false },
                    { title: 'Complete the comprehension quiz', desc: 'A short quiz to confirm understanding and log your completion for compliance.', completed: false },
                    { title: 'Apply one workflow this week', desc: 'Use the AI tool in a real task and log your time saved.', completed: false },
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

              {/* Quiz Section */}
              {showQuiz && (
                <div className="mt-8">
                  <VideoQuiz
                    videoTitle={selectedVideo.title}
                    videoCategory={selectedVideo.category}
                    onComplete={handleQuizComplete}
                    onSkip={handleQuizSkip}
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* AI Coach floating chat */}
        <AIChatCoach
          videoTitle={selectedVideo.title}
          userEmail={user?.email}
          theme={theme}
        />
      </Layout>
    );
  }

  return (
    <Layout currentView="training" onNavigate={onNavigate} role={role} theme={theme} onToggleTheme={onToggleTheme}>
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-2">
          <div>
            <button 
              onClick={() => onNavigate('dashboard')}
              className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Dashboard
            </button>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
              {role === 'internal_admin' ? 'Content Library' : 'AI Training Library'}
            </h1>
            <p className="text-slate-500 dark:text-slate-400">
              {role === 'internal_admin' 
                ? 'Manage and publish AI training modules for your customer base.' 
                : 'On-demand AI training modules delivered by your AI instructor — learn at your own pace, 24/7.'}
            </p>
          </div>
          
          <div className="flex items-center gap-3 mt-8 md:mt-10">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search modules..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2.5 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none w-full sm:w-64 text-sm"
              />
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-orange-100 dark:bg-orange-500/10 flex items-center justify-center text-orange-600 dark:text-orange-400">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white">{completedVideos.length > 0 ? completedVideos.length * 7 : 0}</div>
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Day Streak</div>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-indigo-100 dark:bg-indigo-500/10 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <Video className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white">{completedVideos.length}</div>
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Completed</div>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white">{Math.floor(completedVideos.length / 2)}</div>
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Badges Earned</div>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white">{VIDEOS.length - completedVideos.length}</div>
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Remaining</div>
            </div>
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 md:mx-0 md:px-0 no-scrollbar">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors flex-shrink-0",
                activeCategory === cat 
                  ? "bg-indigo-600 text-white" 
                  : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* AI Twin Banner */}
        <div className="bg-gradient-to-r from-indigo-600 to-violet-600 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-white font-semibold text-lg mb-1">All modules delivered by your AI Instructor</h3>
            <p className="text-indigo-200 text-sm">Every video is produced using AI twin technology — consistent energy, clear delivery, and the same enthusiasm whether it's your first employee or your hundredth watching.</p>
          </div>
          <div className="flex items-center gap-2 bg-white/10 rounded-xl px-4 py-2 flex-shrink-0">
            <Zap className="w-4 h-4 text-yellow-300" />
            <span className="text-white text-sm font-medium">24/7 Available</span>
          </div>
        </div>

        {/* Video Grid */}
        <div>
          {filteredVideos.length === 0 ? (
            <div className="text-center py-16 text-slate-500 dark:text-slate-400">
              <Search className="w-10 h-10 mx-auto mb-4 opacity-40" />
              <p className="font-medium">No modules found for "{searchQuery}"</p>
              <p className="text-sm mt-1">Try a different search term or category</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredVideos.map((video) => {
                const isLocked = video.requires && !completedVideos.includes(video.requires);
                const isCompleted = completedVideos.includes(video.id);
                const progress = videoProgress[video.id] || 0;

                return (
                  <motion.div
                    key={video.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={cn(
                      "bg-white dark:bg-slate-900 rounded-2xl border overflow-hidden transition-all group",
                      isLocked 
                        ? "border-slate-100 dark:border-slate-800 opacity-75" 
                        : "border-slate-100 dark:border-slate-800 hover:border-indigo-100 dark:hover:border-indigo-500/30 hover:shadow-md cursor-pointer"
                    )}
                    onClick={() => !isLocked && setSelectedVideo(video)}
                  >
                    <div className="aspect-video relative overflow-hidden bg-slate-100 dark:bg-slate-800">
                      <img src={video.image} alt={video.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                      <div className={cn(
                        "absolute inset-0 flex items-center justify-center",
                        isLocked ? "bg-black/50" : "bg-black/20 group-hover:bg-black/10 transition-colors"
                      )}>
                        {isLocked ? (
                          <div className="flex flex-col items-center gap-2">
                            <Lock className="w-8 h-8 text-white/80" />
                            <span className="text-xs text-white/70 font-medium">Complete previous module first</span>
                          </div>
                        ) : (
                          <PlayCircle className="w-12 h-12 text-white opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                        )}
                      </div>
                      {isCompleted && (
                        <div className="absolute top-2 right-2 w-7 h-7 bg-emerald-500 rounded-full flex items-center justify-center">
                          <CheckCircle2 className="w-4 h-4 text-white" />
                        </div>
                      )}
                      {/* AI Instructor Badge */}
                      <div className="absolute bottom-2 left-2 flex items-center gap-1 bg-black/60 backdrop-blur-sm rounded-full px-2 py-0.5">
                        <Bot className="w-3 h-3 text-indigo-400" />
                        <span className="text-[10px] text-white font-medium">AI Instructor</span>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={cn("px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider", levelColors[video.level] || levelColors['All Levels'])}>
                          {video.level}
                        </span>
                      </div>
                      <h3 className="font-semibold text-slate-900 dark:text-white mb-1 leading-snug line-clamp-2">{video.title}</h3>
                      <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 mt-2">
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{video.duration}</span>
                        <span className="flex items-center gap-1"><Star className="w-3 h-3 text-amber-400" />{video.rating}</span>
                        <span className="flex items-center gap-1"><FileText className="w-3 h-3" />{video.modules} parts</span>
                      </div>
                      {progress > 0 && progress < 100 && (
                        <div className="mt-3">
                          <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                            <div className="h-full bg-indigo-500 rounded-full transition-all" style={{ width: `${progress}%` }} />
                          </div>
                          <p className="text-[10px] text-slate-400 mt-1">{progress}% complete</p>
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </div>
      <style>{`.no-scrollbar::-webkit-scrollbar { display: none; } .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }`}</style>
    </Layout>
  );
}
