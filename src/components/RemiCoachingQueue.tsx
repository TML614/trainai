import React, { useState } from 'react';
import { Play, AlertCircle, TrendingUp, BookOpen, ShieldAlert, CheckCircle2, Video, Clock, X, Sparkles, Send, Loader2 } from 'lucide-react';
import { evaluateTriggers, SignalMetrics, TriggeredCoaching, EmployeeContext } from '../services/remiTriggerEngine';
import AICoachingPlayer from './AICoachingPlayer';

// Mock data for demonstration
const mockEmployees = [
  {
    context: { name: 'Sarah Jenkins', role: 'Sr. Account Executive', company: 'TailorMade Lofts' },
    current: { momentum: 65, risk: 20, engagement: 45, sentiment: 60, yield: 1.5 },
    previous: { momentum: 80, risk: 15, engagement: 55, sentiment: 65, yield: 1.6 }
  },
  {
    context: { name: 'Marcus Chen', role: 'Marketing Manager', company: 'TailorMade Lofts' },
    current: { momentum: 92, risk: 10, engagement: 95, sentiment: 85, yield: 3.2 },
    previous: { momentum: 91, risk: 12, engagement: 90, sentiment: 75, yield: 3.1 }
  },
  {
    context: { name: 'Elena Rodriguez', role: 'Support Specialist', company: 'TailorMade Lofts' },
    current: { momentum: 15, risk: 70, engagement: 20, sentiment: 40, yield: 0.8 },
    previous: { momentum: 18, risk: 50, engagement: 25, sentiment: 45, yield: 0.9 }
  }
];

export default function RemiCoachingQueue() {
  const [activeTab, setActiveTab] = useState<'queue' | 'history'>('queue');
  const [selectedTrigger, setSelectedTrigger] = useState<TriggeredCoaching | null>(null);
  const [editedScript, setEditedScript] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedVideo, setGeneratedVideo] = useState<TriggeredCoaching | null>(null);
  
  // Generate triggers based on mock data
  const triggers: TriggeredCoaching[] = mockEmployees.flatMap(emp => 
    evaluateTriggers(emp.context, emp.current, emp.previous)
  ).sort((a, b) => {
    const priorityWeight = { high: 3, medium: 2, low: 1 };
    return priorityWeight[b.priority] - priorityWeight[a.priority];
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-rose-400 bg-rose-400/10 border-rose-400/20';
      case 'medium': return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
      case 'low': return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
      default: return 'text-slate-400 bg-slate-400/10 border-slate-400/20';
    }
  };

  const getVideoTypeIcon = (type: string) => {
    switch (type) {
      case 'intervention': return <ShieldAlert className="w-4 h-4" />;
      case 'onboarding': return <BookOpen className="w-4 h-4" />;
      case 'reinforcement': return <CheckCircle2 className="w-4 h-4" />;
      case 'optimization': return <TrendingUp className="w-4 h-4" />;
      default: return <Video className="w-4 h-4" />;
    }
  };

  const formatVideoType = (type: string) => {
    return type.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

  const handleReview = (trigger: TriggeredCoaching) => {
    setSelectedTrigger(trigger);
    setEditedScript(trigger.script);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">AI Coaching Queue</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Auto-generated micro-coaching videos based on real-time workforce signals.</p>
        </div>
        
        <div className="flex bg-slate-100 dark:bg-[#141414] p-1 rounded-lg border border-slate-200 dark:border-white/5">
          <button 
            onClick={() => setActiveTab('queue')}
            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${activeTab === 'queue' ? 'bg-white dark:bg-[#2a2a2a] text-slate-900 dark:text-white shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
          >
            Pending ({triggers.length})
          </button>
          <button 
            onClick={() => setActiveTab('history')}
            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${activeTab === 'history' ? 'bg-white dark:bg-[#2a2a2a] text-slate-900 dark:text-white shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
          >
            History
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {triggers.length === 0 ? (
          <div className="text-center py-12 bg-white dark:bg-[#0a0a0a] rounded-2xl border border-slate-200 dark:border-white/10">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-medium text-slate-900 dark:text-white">All Clear</h3>
            <p className="text-slate-500 dark:text-slate-400">No coaching triggers currently active.</p>
          </div>
        ) : (
          triggers.map((trigger, idx) => (
            <div key={trigger.id} className="bg-white dark:bg-[#0a0a0a] rounded-2xl p-6 border border-slate-200 dark:border-white/10 shadow-sm hover:border-indigo-500/30 transition-colors group">
              <div className="flex flex-col lg:flex-row gap-6">
                
                {/* Left: Video Thumbnail Placeholder */}
                <div 
                  className="w-full lg:w-48 h-32 bg-slate-100 dark:bg-[#141414] rounded-xl border border-slate-200 dark:border-white/5 flex flex-col items-center justify-center relative overflow-hidden group-hover:border-indigo-500/50 transition-colors cursor-pointer shrink-0"
                  onClick={() => handleReview(trigger)}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5" />
                  <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                    <Play className="w-4 h-4 text-indigo-400 ml-0.5" />
                  </div>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Generate Video</span>
                  <div className="absolute bottom-2 right-2 px-1.5 py-0.5 bg-black/50 backdrop-blur-sm rounded text-[10px] text-white font-medium flex items-center gap-1">
                    <Clock className="w-3 h-3" /> 2:30
                  </div>
                </div>

                {/* Right: Trigger Details */}
                <div className="flex-1 space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${getPriorityColor(trigger.priority)}`}>
                          {trigger.priority} Priority
                        </span>
                        <span className="flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-white/5 px-2 py-0.5 rounded border border-slate-200 dark:border-white/5">
                          {getVideoTypeIcon(trigger.videoType)}
                          {formatVideoType(trigger.videoType)}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">{trigger.name}</h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400">Target: <span className="font-medium text-slate-700 dark:text-slate-300">{trigger.employeeContext.name}</span> ({trigger.employeeContext.role})</p>
                    </div>
                    <button 
                      onClick={() => handleReview(trigger)}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors shadow-sm shadow-indigo-500/20"
                    >
                      Review & Send
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-slate-50 dark:bg-[#141414] p-3 rounded-lg border border-slate-100 dark:border-white/5">
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Trigger Reasoning</div>
                      <p className="text-sm text-slate-700 dark:text-slate-300">{trigger.reasoning}</p>
                    </div>
                    <div className="bg-indigo-50/50 dark:bg-indigo-500/5 p-3 rounded-lg border border-indigo-100 dark:border-indigo-500/10">
                      <div className="text-xs font-bold text-indigo-500 uppercase tracking-wider mb-1 flex items-center gap-1">
                        <Sparkles className="w-3 h-3" /> AI Script Preview
                      </div>
                      <p className="text-sm text-slate-700 dark:text-slate-300 italic line-clamp-2">"{trigger.script}"</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Review & Generate Modal */}
      {selectedTrigger && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#0a0a0a] rounded-2xl border border-slate-200 dark:border-white/10 shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
            
            <div className="p-5 border-b border-slate-100 dark:border-white/5 flex justify-between items-center bg-slate-50 dark:bg-white/[0.02]">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Review Coaching Video</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">Target: {selectedTrigger.employeeContext.name}</p>
              </div>
              <button 
                onClick={() => setSelectedTrigger(null)}
                className="p-2 hover:bg-slate-200 dark:hover:bg-white/10 rounded-lg transition-colors text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto custom-scrollbar flex-1 space-y-6">
              <div className="flex gap-4">
                <div className="w-32 h-32 bg-slate-100 dark:bg-[#141414] rounded-xl border border-slate-200 dark:border-white/5 flex items-center justify-center shrink-0">
                  <Video className="w-8 h-8 text-slate-400" />
                </div>
                <div className="space-y-3 flex-1">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Video Type</label>
                    <div className="flex items-center gap-2">
                      <span className="flex items-center gap-1 text-sm font-medium text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-white/5 px-2.5 py-1 rounded border border-slate-200 dark:border-white/5">
                        {getVideoTypeIcon(selectedTrigger.videoType)}
                        {formatVideoType(selectedTrigger.videoType)}
                      </span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Trigger Context</label>
                    <p className="text-sm text-slate-700 dark:text-slate-300">{selectedTrigger.reasoning}</p>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-indigo-500" /> AI Generated Script
                </label>
                <textarea
                  value={editedScript}
                  onChange={(e) => setEditedScript(e.target.value)}
                  className="w-full h-40 bg-slate-50 dark:bg-[#111111] border border-slate-200 dark:border-white/10 rounded-xl p-4 text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-none"
                />
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                  Edit the script above before generating the AI avatar video. The video will be approximately {Math.max(1, Math.round(editedScript.split(' ').length / 130))} minutes long.
                </p>
              </div>
            </div>

            <div className="p-5 border-t border-slate-100 dark:border-white/5 bg-slate-50 dark:bg-white/[0.02] flex justify-end gap-3">
              <button 
                onClick={() => setSelectedTrigger(null)}
                className="px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/5 rounded-lg transition-colors"
                disabled={isGenerating}
              >
                Cancel
              </button>
              <button 
                onClick={() => {
                  setIsGenerating(true);
                  // Simulate video generation delay
                  setTimeout(() => {
                    setIsGenerating(false);
                    setGeneratedVideo({ ...selectedTrigger, script: editedScript });
                    setSelectedTrigger(null);
                  }, 2500);
                }}
                disabled={isGenerating}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors shadow-sm shadow-indigo-500/20 flex items-center gap-2 disabled:opacity-70"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Generating...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" /> Generate & Send Video
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Generated Video Modal */}
      {generatedVideo && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <AICoachingPlayer 
            videoType={generatedVideo.videoType as any}
            title={generatedVideo.name}
            script={generatedVideo.script}
            duration="2:30"
            onClose={() => setGeneratedVideo(null)}
          />
        </div>
      )}
    </div>
  );
}
