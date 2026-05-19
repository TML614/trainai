import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, XCircle, ArrowRight, Trophy, RotateCcw } from 'lucide-react';
import { cn } from '../lib/utils';

type Question = {
  question: string;
  options: string[];
  correct: number;
  explanation: string;
};

const QUIZZES: Record<string, Question[]> = {
  default: [
    {
      question: 'What is the most effective way to get better AI responses?',
      options: ['Use shorter prompts always', 'Provide clear context and specific instructions', 'Ask multiple questions at once', 'Use only single-word prompts'],
      correct: 1,
      explanation: 'Providing clear context and specific instructions helps AI models understand exactly what you need and produce more accurate, useful responses.'
    },
    {
      question: 'Which of these is a key benefit of AI automation for daily workflows?',
      options: ['Replacing all human decision-making', 'Eliminating the need for employees', 'Saving time on repetitive tasks so teams focus on high-value work', 'Making all processes fully automatic with zero oversight'],
      correct: 2,
      explanation: 'AI automation excels at handling repetitive, time-consuming tasks — freeing your team to focus on creative, strategic, and relationship-driven work that requires human judgment.'
    },
    {
      question: 'When using AI tools like ChatGPT for business tasks, what practice is most important?',
      options: ['Always accept the first output without review', 'Share confidential client data freely', 'Review, verify, and refine AI outputs before using them', 'Use AI for every single task regardless of complexity'],
      correct: 2,
      explanation: 'AI outputs should always be reviewed and verified before use in professional contexts. Think of AI as a first draft or research assistant, not a final authority.'
    },
    {
      question: 'What does "prompt engineering" refer to?',
      options: ['Building AI software from scratch', 'The skill of crafting effective instructions for AI models', 'Setting up computer hardware for AI', 'A type of email marketing'],
      correct: 1,
      explanation: 'Prompt engineering is the practice of crafting well-structured, context-rich instructions that guide AI models to produce better, more accurate, and more useful responses.'
    },
  ],
  automation: [
    {
      question: 'What is a "trigger" in an automation workflow?',
      options: ['A security alarm', 'An event that starts an automated process', 'A type of AI model', 'A payment method'],
      correct: 1,
      explanation: 'A trigger is the event that kicks off your automation — for example, "when a new email arrives" or "when a form is submitted." Everything in the workflow runs in response to this trigger.'
    },
    {
      question: 'Which tool is commonly used to connect apps and automate workflows without code?',
      options: ['Microsoft Paint', 'Zapier or Make', 'Adobe Photoshop', 'Google Maps'],
      correct: 1,
      explanation: 'Zapier and Make (formerly Integromat) are no-code automation platforms that let you connect thousands of apps and create automated workflows without writing any code.'
    },
    {
      question: 'What is the main advantage of automating email follow-ups with AI?',
      options: ['It sends spam to all contacts', 'It personalizes messages at scale without manual effort', 'It replaces all customer communication permanently', 'It only works with one email provider'],
      correct: 1,
      explanation: 'AI-powered email automation lets you send personalized, timely follow-ups to hundreds of contacts simultaneously — something that would be impossible to do manually at scale.'
    },
  ],
};

type QuizResult = 'correct' | 'incorrect' | null;

export default function VideoQuiz({
  videoTitle,
  videoCategory,
  onComplete,
  onSkip,
}: {
  videoTitle: string;
  videoCategory: string;
  onComplete: (score: number, total: number, passed: boolean) => void;
  onSkip: () => void;
}) {
  const questions = QUIZZES[videoCategory.toLowerCase()] || QUIZZES.default;
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [result, setResult] = useState<QuizResult>(null);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [showExplanation, setShowExplanation] = useState(false);
  const [finished, setFinished] = useState(false);

  const question = questions[current];
  const score = answers.filter(Boolean).length;

  const handleSelect = (idx: number) => {
    if (result !== null) return;
    setSelected(idx);
    const isCorrect = idx === question.correct;
    setResult(isCorrect ? 'correct' : 'incorrect');
    setShowExplanation(true);
    setAnswers(prev => [...prev, isCorrect]);
  };

  const handleNext = () => {
    if (current + 1 >= questions.length) {
      setFinished(true);
    } else {
      setCurrent(c => c + 1);
      setSelected(null);
      setResult(null);
      setShowExplanation(false);
    }
  };

  if (finished) {
    const pct = Math.round((score / questions.length) * 100);
    const passed = pct >= 75;
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm p-8 text-center"
      >
        <div className={cn(
          "w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6",
          passed ? "bg-emerald-100 dark:bg-emerald-500/20" : "bg-amber-100 dark:bg-amber-500/20"
        )}>
          {passed
            ? <Trophy className="w-10 h-10 text-emerald-600 dark:text-emerald-400" />
            : <RotateCcw className="w-10 h-10 text-amber-600 dark:text-amber-400" />
          }
        </div>

        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
          {passed ? 'Quiz Passed!' : 'Almost There'}
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-2">
          You scored <strong className={passed ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}>{pct}%</strong> ({score}/{questions.length} correct)
        </p>
        <p className="text-sm text-slate-400 dark:text-slate-500 mb-8">
          {passed
            ? 'Great work! This module is now marked complete and logged in your progress.'
            : 'A passing score is 75%. Review the material and try again — you\'ve got this.'}
        </p>

        <div className="flex gap-3 justify-center flex-wrap">
          {passed ? (
            <button
              onClick={() => onComplete(score, questions.length, true)}
              className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-indigo-700 transition-colors"
            >
              <CheckCircle2 className="w-4 h-4" />
              Continue
            </button>
          ) : (
            <>
              <button
                onClick={() => {
                  setCurrent(0); setSelected(null); setResult(null);
                  setShowExplanation(false); setAnswers([]); setFinished(false);
                }}
                className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-indigo-700 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Retake Quiz
              </button>
              <button
                onClick={() => onComplete(score, questions.length, false)}
                className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-6 py-3 rounded-xl font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                Continue Anyway
              </button>
            </>
          )}
        </div>
      </motion.div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider mb-1">Comprehension Quiz</p>
          <p className="text-sm text-slate-500 dark:text-slate-400">{videoTitle}</p>
        </div>
        <div className="text-right">
          <span className="text-sm font-bold text-slate-900 dark:text-white">{current + 1}</span>
          <span className="text-sm text-slate-400"> / {questions.length}</span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mb-8">
        <motion.div
          className="h-full bg-indigo-500 rounded-full"
          animate={{ width: `${((current) / questions.length) * 100}%` }}
          transition={{ duration: 0.4 }}
        />
      </div>

      {/* Question */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.25 }}
        >
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6 leading-snug">
            {question.question}
          </h3>

          <div className="space-y-3 mb-6">
            {question.options.map((opt, idx) => {
              let style = 'border-slate-200 dark:border-slate-700 hover:border-indigo-300 dark:hover:border-indigo-600 cursor-pointer';
              if (selected !== null) {
                if (idx === question.correct) style = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10';
                else if (idx === selected && result === 'incorrect') style = 'border-red-400 bg-red-50 dark:bg-red-500/10';
                else style = 'border-slate-200 dark:border-slate-700 opacity-50';
              } else if (selected === idx) {
                style = 'border-indigo-500 bg-indigo-50 dark:bg-indigo-500/10';
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelect(idx)}
                  disabled={selected !== null}
                  className={cn(
                    "w-full text-left p-4 rounded-xl border-2 transition-all flex items-center gap-3",
                    style
                  )}
                >
                  <div className={cn(
                    "w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 text-xs font-bold",
                    selected !== null && idx === question.correct
                      ? "border-emerald-500 bg-emerald-500 text-white"
                      : selected === idx && result === 'incorrect'
                      ? "border-red-400 bg-red-400 text-white"
                      : "border-slate-300 dark:border-slate-600 text-slate-500 dark:text-slate-400"
                  )}>
                    {selected !== null && idx === question.correct
                      ? <CheckCircle2 className="w-4 h-4" />
                      : selected === idx && result === 'incorrect'
                      ? <XCircle className="w-4 h-4" />
                      : String.fromCharCode(65 + idx)
                    }
                  </div>
                  <span className={cn(
                    "text-sm font-medium",
                    selected !== null && idx === question.correct
                      ? "text-emerald-700 dark:text-emerald-400"
                      : selected === idx && result === 'incorrect'
                      ? "text-red-600 dark:text-red-400"
                      : "text-slate-700 dark:text-slate-300"
                  )}>
                    {opt}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Explanation */}
          <AnimatePresence>
            {showExplanation && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className={cn(
                  "rounded-xl p-4 mb-6 border",
                  result === 'correct'
                    ? "bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/30"
                    : "bg-amber-50 dark:bg-amber-500/10 border-amber-200 dark:border-amber-500/30"
                )}
              >
                <p className={cn(
                  "text-xs font-bold uppercase tracking-wider mb-1",
                  result === 'correct' ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600 dark:text-amber-400"
                )}>
                  {result === 'correct' ? '✓ Correct!' : '✗ Not quite'}
                </p>
                <p className="text-sm text-slate-700 dark:text-slate-300">{question.explanation}</p>
              </motion.div>
            )}
          </AnimatePresence>

          {selected !== null && (
            <div className="flex justify-between items-center">
              <button
                onClick={onSkip}
                className="text-sm text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
              >
                Skip quiz
              </button>
              <button
                onClick={handleNext}
                className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-indigo-700 transition-colors"
              >
                {current + 1 >= questions.length ? 'See Results' : 'Next Question'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
