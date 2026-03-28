import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize2, Sparkles, CheckCircle2, X } from 'lucide-react';

interface AICoachingPlayerProps {
  videoType: 'onboarding' | 'intervention' | 'optimization' | 'reinforcement';
  title: string;
  script: string;
  duration: string;
  onComplete?: () => void;
  onClose?: () => void;
}

export default function AICoachingPlayer({ videoType, title, script, duration, onComplete, onClose }: AICoachingPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showTranscript, setShowTranscript] = useState(false);
  const progressInterval = useRef<NodeJS.Timeout>();

  useEffect(() => {
    if (isPlaying) {
      progressInterval.current = setInterval(() => {
        setProgress(p => {
          if (p >= 100) {
            setIsPlaying(false);
            clearInterval(progressInterval.current);
            if (onComplete) onComplete();
            return 100;
          }
          return p + 0.5; // Simulate progress
        });
      }, 100);
    } else {
      clearInterval(progressInterval.current);
    }
    return () => clearInterval(progressInterval.current);
  }, [isPlaying, onComplete]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const getTypeColor = () => {
    switch (videoType) {
      case 'intervention': return 'bg-rose-500';
      case 'onboarding': return 'bg-blue-500';
      case 'reinforcement': return 'bg-emerald-500';
      case 'optimization': return 'bg-indigo-500';
      default: return 'bg-indigo-500';
    }
  };

  return (
    <div className="bg-white dark:bg-[#0a0a0a] rounded-2xl border border-slate-200 dark:border-white/10 shadow-xl overflow-hidden flex flex-col max-w-4xl mx-auto w-full">
      
      {/* Header */}
      <div className="p-4 border-b border-slate-100 dark:border-white/5 flex justify-between items-center bg-slate-50 dark:bg-white/[0.02]">
        <div className="flex items-center gap-3">
          <div className={`w-2 h-2 rounded-full ${getTypeColor()} animate-pulse`} />
          <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-500" />
            {title}
          </h3>
        </div>
        {onClose && (
          <button onClick={onClose} className="p-2 hover:bg-slate-200 dark:hover:bg-white/10 rounded-lg transition-colors text-slate-500">
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <div className="flex flex-col md:flex-row">
        {/* Video Area */}
        <div className="relative flex-1 bg-black aspect-video md:aspect-auto md:min-h-[400px] flex items-center justify-center group">
          
          {/* Simulated Avatar Image */}
          <div className="absolute inset-0 opacity-80 transition-opacity duration-500">
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800&h=600" 
              alt="AI Coach Avatar" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          </div>

          {/* Big Play Button */}
          {!isPlaying && progress < 100 && (
            <button 
              onClick={togglePlay}
              className="relative z-10 w-16 h-16 bg-indigo-600/90 hover:bg-indigo-500 text-white rounded-full flex items-center justify-center backdrop-blur-sm transition-transform hover:scale-110 shadow-xl shadow-indigo-500/20"
            >
              <Play className="w-8 h-8 ml-1" />
            </button>
          )}

          {/* Completed State */}
          {progress >= 100 && (
            <div className="relative z-10 flex flex-col items-center animate-in fade-in zoom-in duration-300">
              <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mb-4">
                <CheckCircle2 className="w-10 h-10 text-emerald-400" />
              </div>
              <h4 className="text-white font-bold text-xl">Coaching Completed</h4>
              <button 
                onClick={() => { setProgress(0); setIsPlaying(true); }}
                className="mt-4 px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-sm font-medium rounded-lg transition-colors backdrop-blur-sm"
              >
                Watch Again
              </button>
            </div>
          )}

          {/* Controls Overlay */}
          <div className={`absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 to-transparent transition-opacity duration-300 ${isPlaying ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'}`}>
            
            {/* Progress Bar */}
            <div className="w-full h-1.5 bg-white/20 rounded-full mb-4 cursor-pointer overflow-hidden">
              <div 
                className={`h-full ${getTypeColor()} transition-all duration-100 ease-linear`}
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="flex items-center justify-between text-white">
              <div className="flex items-center gap-4">
                <button onClick={togglePlay} className="hover:text-indigo-400 transition-colors">
                  {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                </button>
                <button onClick={() => setIsMuted(!isMuted)} className="hover:text-indigo-400 transition-colors">
                  {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                </button>
                <span className="text-xs font-medium font-mono opacity-80">
                  {Math.floor((progress / 100) * parseInt(duration.split(':')[0]))}:{Math.floor(((progress / 100) * parseInt(duration.split(':')[1]))).toString().padStart(2, '0')} / {duration}
                </span>
              </div>
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setShowTranscript(!showTranscript)}
                  className={`text-xs font-medium px-2 py-1 rounded transition-colors ${showTranscript ? 'bg-white/20' : 'hover:bg-white/10'}`}
                >
                  Transcript
                </button>
                <button className="hover:text-indigo-400 transition-colors">
                  <Maximize2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Transcript Panel (Desktop) */}
        <div className={`w-full md:w-80 bg-slate-50 dark:bg-[#111111] border-l border-slate-200 dark:border-white/5 flex flex-col transition-all duration-300 ${showTranscript ? 'block' : 'hidden md:flex'}`}>
          <div className="p-4 border-b border-slate-200 dark:border-white/5">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">Live Transcript</h4>
          </div>
          <div className="p-4 flex-1 overflow-y-auto custom-scrollbar">
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {script}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
