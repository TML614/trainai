import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bot, X, Send, Minimize2, Maximize2, Sparkles, User } from 'lucide-react';
import { cn } from '../lib/utils';

type Message = { role: 'user' | 'assistant'; content: string };

const SUGGESTED_QUESTIONS = [
  'How do I write a better prompt?',
  'What AI tools save the most time?',
  'How do I automate email follow-ups?',
  'What should I learn next?',
];

export default function AIChatCoach({
  videoTitle,
  userEmail,
  theme,
}: {
  videoTitle?: string;
  userEmail?: string;
  theme?: 'light' | 'dark';
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: videoTitle
        ? `Hi! I'm your AI coach for this module. Ask me anything about "${videoTitle}" or AI tools in general.`
        : `Hi! I'm your TrainAI coach. I'm here to answer any questions about AI tools, workflows, or your training. What can I help you with?`,
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasNewMessage, setHasNewMessage] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
      inputRef.current?.focus();
      setHasNewMessage(false);
    }
  }, [isOpen, messages]);

  const sendMessage = async (text?: string) => {
    const content = text || input.trim();
    if (!content || isLoading) return;
    setInput('');
    const userMsg: Message = { role: 'user', content };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newMessages.map(m => ({ role: m.role, content: m.content })),
          context: videoTitle ? `Learner is watching: ${videoTitle}` : undefined,
          userEmail,
        }),
      });
      const data = await res.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.reply || data.error || 'Something went wrong.' }]);
      if (!isOpen) setHasNewMessage(true);
    } catch {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Connection error — check your internet and try again.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* FAB */}
      <button
        onClick={() => { setIsOpen(true); setHasNewMessage(false); }}
        className={cn(
          "fixed bottom-20 md:bottom-6 right-4 md:right-6 z-50 w-14 h-14 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white shadow-xl shadow-indigo-500/30 flex items-center justify-center transition-all hover:scale-105",
          isOpen && "hidden"
        )}
      >
        <Bot className="w-6 h-6" />
        {hasNewMessage && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white animate-pulse" />
        )}
      </button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            className={cn(
              "fixed bottom-20 md:bottom-6 right-4 md:right-6 z-50 w-[calc(100vw-2rem)] md:w-96 rounded-2xl shadow-2xl border overflow-hidden flex flex-col",
              isMinimized ? "h-auto" : "h-[500px] max-h-[70vh]",
              theme === 'dark'
                ? "bg-slate-900 border-slate-700"
                : "bg-white border-slate-200"
            )}
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-4 py-3 bg-indigo-600 flex-shrink-0">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white">AI Coach</p>
                <p className="text-xs text-indigo-200 truncate">{videoTitle ? `Helping with: ${videoTitle}` : 'TrainAI Learning Assistant'}</p>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setIsMinimized(!isMinimized)}
                  className="p-1.5 hover:bg-white/20 rounded-lg transition-colors text-white"
                >
                  {isMinimized ? <Maximize2 className="w-3.5 h-3.5" /> : <Minimize2 className="w-3.5 h-3.5" />}
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 hover:bg-white/20 rounded-lg transition-colors text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {!isMinimized && (
              <>
                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {messages.map((msg, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={cn("flex gap-2.5", msg.role === 'user' ? "flex-row-reverse" : "flex-row")}
                    >
                      <div className={cn(
                        "w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0",
                        msg.role === 'assistant'
                          ? "bg-indigo-100 dark:bg-indigo-500/20"
                          : "bg-slate-200 dark:bg-slate-700"
                      )}>
                        {msg.role === 'assistant'
                          ? <Bot className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                          : <User className="w-3.5 h-3.5 text-slate-600 dark:text-slate-400" />
                        }
                      </div>
                      <div className={cn(
                        "max-w-[80%] px-3 py-2.5 rounded-2xl text-sm leading-relaxed",
                        msg.role === 'assistant'
                          ? "bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-tl-sm"
                          : "bg-indigo-600 text-white rounded-tr-sm"
                      )}>
                        {msg.content}
                      </div>
                    </motion.div>
                  ))}

                  {isLoading && (
                    <div className="flex gap-2.5">
                      <div className="w-7 h-7 rounded-full bg-indigo-100 dark:bg-indigo-500/20 flex items-center justify-center flex-shrink-0">
                        <Bot className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                      </div>
                      <div className="px-3 py-3 bg-slate-100 dark:bg-slate-800 rounded-2xl rounded-tl-sm">
                        <div className="flex gap-1 items-center h-4">
                          {[0, 1, 2].map(i => (
                            <div
                              key={i}
                              className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"
                              style={{ animationDelay: `${i * 150}ms` }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Suggested questions (first message only) */}
                  {messages.length === 1 && !isLoading && (
                    <div className="space-y-2">
                      <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">Quick questions:</p>
                      {SUGGESTED_QUESTIONS.map((q, i) => (
                        <button
                          key={i}
                          onClick={() => sendMessage(q)}
                          className="block w-full text-left px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-indigo-300 dark:hover:border-indigo-600 transition-colors"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  )}

                  <div ref={bottomRef} />
                </div>

                {/* Input */}
                <div className="p-3 border-t border-slate-100 dark:border-slate-800 flex-shrink-0">
                  <div className="flex gap-2">
                    <input
                      ref={inputRef}
                      type="text"
                      value={input}
                      onChange={e => setInput(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage()}
                      placeholder="Ask your AI coach anything..."
                      className="flex-1 px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                    />
                    <button
                      onClick={() => sendMessage()}
                      disabled={!input.trim() || isLoading}
                      className="w-10 h-10 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white rounded-xl flex items-center justify-center transition-colors flex-shrink-0"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex items-center gap-1 mt-2 justify-center">
                    <Sparkles className="w-3 h-3 text-indigo-400" />
                    <p className="text-[10px] text-slate-400">Powered by GPT-4o mini</p>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
