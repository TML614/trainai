import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar as CalendarIcon, Clock, MonitorPlay, Users, ArrowRight, ArrowLeft } from 'lucide-react';
import { cn } from '../lib/utils';

const DATES = [
  { day: 'Mon', date: '12', available: true },
  { day: 'Tue', date: '13', available: true },
  { day: 'Wed', date: '14', available: false },
  { day: 'Thu', date: '15', available: true },
  { day: 'Fri', date: '16', available: true },
];

const TIMES = ['09:00 AM', '10:30 AM', '01:00 PM', '03:30 PM'];
const PLATFORMS = [
  { id: 'zoom', name: 'Zoom', icon: MonitorPlay },
  { id: 'meet', name: 'Google Meet', icon: MonitorPlay },
  { id: 'facetime', name: 'FaceTime', icon: MonitorPlay },
  { id: 'in-person', name: 'In-Person', icon: Users },
  { id: 'ai-avatar', name: 'AI-Avatar / On-Demand', icon: MonitorPlay },
  { id: 'live-stream', name: 'Live Stream (IG/FB/YT)', icon: MonitorPlay }
];

export default function BookingSystem({ onComplete, onBack }: { onComplete: () => void, onBack: () => void }) {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedPlatform, setSelectedPlatform] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center">
      <div className="w-full max-w-3xl bg-white rounded-3xl shadow-sm border border-slate-100 p-8 sm:p-12">
        
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center">
            <CalendarIcon className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">Schedule Kickoff</h2>
            <p className="text-slate-500">Select a time to start your training program.</p>
          </div>
        </div>

        <div className="space-y-8">
          
          {/* Date Selection */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <h3 className="text-sm font-medium text-slate-700 mb-4 flex items-center gap-2">
              <CalendarIcon className="w-4 h-4" /> Select Date
            </h3>
            <div className="grid grid-cols-5 gap-2 sm:gap-4">
              {DATES.map((d) => (
                <button
                  key={d.date}
                  disabled={!d.available}
                  onClick={() => setSelectedDate(d.date)}
                  className={cn(
                    "p-3 sm:p-4 rounded-2xl border text-center transition-all flex flex-col items-center justify-center gap-1",
                    !d.available && "opacity-50 cursor-not-allowed bg-slate-50 border-slate-100",
                    d.available && selectedDate !== d.date && "bg-white border-slate-200 hover:border-indigo-300",
                    selectedDate === d.date && "bg-indigo-600 border-indigo-600 text-white shadow-md"
                  )}
                >
                  <span className={cn("text-xs font-medium uppercase", selectedDate === d.date ? "text-indigo-100" : "text-slate-500")}>
                    {d.day}
                  </span>
                  <span className={cn("text-xl sm:text-2xl font-bold", selectedDate === d.date ? "text-white" : "text-slate-900")}>
                    {d.date}
                  </span>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Time Selection */}
          <AnimatePresence mode="wait">
            {selectedDate && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }} 
                animate={{ opacity: 1, height: 'auto' }} 
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="pt-4">
                  <h3 className="text-sm font-medium text-slate-700 mb-4 flex items-center gap-2">
                    <Clock className="w-4 h-4" /> Select Time
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {TIMES.map((t) => (
                      <button
                        key={t}
                        onClick={() => setSelectedTime(t)}
                        className={cn(
                          "py-3 px-4 rounded-xl border text-sm font-medium transition-all text-center",
                          selectedTime === t 
                            ? "bg-indigo-50 border-indigo-600 text-indigo-700 ring-1 ring-indigo-600" 
                            : "bg-white border-slate-200 text-slate-700 hover:border-slate-300"
                        )}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Platform Selection */}
          <AnimatePresence mode="wait">
            {selectedTime && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }} 
                animate={{ opacity: 1, height: 'auto' }} 
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="pt-4">
                  <h3 className="text-sm font-medium text-slate-700 mb-4 flex items-center gap-2">
                    <MonitorPlay className="w-4 h-4" /> Delivery Platform
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {PLATFORMS.map((p) => {
                      const Icon = p.icon;
                      return (
                        <button
                          key={p.id}
                          onClick={() => setSelectedPlatform(p.id)}
                          className={cn(
                            "py-4 px-4 rounded-xl border text-sm font-medium transition-all flex flex-col items-center justify-center gap-2 text-center",
                            selectedPlatform === p.id 
                              ? "bg-indigo-50 border-indigo-600 text-indigo-700 ring-1 ring-indigo-600" 
                              : "bg-white border-slate-200 text-slate-700 hover:border-slate-300"
                          )}
                        >
                          <Icon className="w-5 h-5 mb-1" />
                          {p.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

        {/* Footer Navigation */}
        <div className="mt-12 pt-6 border-t border-slate-100 flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-6 py-3 rounded-full font-medium text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
          
          <button
            onClick={onComplete}
            disabled={!selectedDate || !selectedTime || !selectedPlatform}
            className={cn(
              "flex items-center gap-2 px-8 py-3 rounded-full font-medium transition-all shadow-sm",
              selectedDate && selectedTime && selectedPlatform
                ? "bg-slate-900 text-white hover:bg-slate-800"
                : "bg-slate-100 text-slate-400 cursor-not-allowed"
            )}
          >
            Continue to Payment
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
}
