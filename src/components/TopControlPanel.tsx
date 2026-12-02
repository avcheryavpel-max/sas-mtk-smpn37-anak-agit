import React, { useEffect, useRef } from 'react';
import {
  BarChart3,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Send,
} from 'lucide-react';
import type { Question, StudentProfile } from '../types/quiz';
import { calculateProgressStats } from '../utils/scoring';

interface TopControlPanelProps {
  profile: StudentProfile;
  questions: Question[];
  answers: Record<number, number>;
  currentQuestionId: number;
  submitted: boolean;
  viewMode: 'quiz' | 'results';
  onSelectQuestion: (id: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onRequestSubmit: () => void;
  onRequestReset: () => void;
  onToggleViewMode: (mode: 'quiz' | 'results') => void;
}

export const TopControlPanel: React.FC<TopControlPanelProps> = ({
  profile,
  questions,
  answers,
  currentQuestionId,
  submitted,
  viewMode,
  onSelectQuestion,
  onPrev,
  onNext,
  onRequestSubmit,
  onRequestReset,
  onToggleViewMode,
}) => {
  const activeBtnRef = useRef<HTMLButtonElement | null>(null);
  const stats = calculateProgressStats(questions, answers);

  useEffect(() => {
    if (activeBtnRef.current) {
      activeBtnRef.current.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  }, [currentQuestionId]);

  const currentIdx = questions.findIndex((q) => q.id === currentQuestionId);
  const isFirst = currentIdx <= 0;
  const isLast = currentIdx >= questions.length - 1;

  return (
    <header className="w-full max-w-full bg-white border-b border-slate-200 shadow-xs">
      <div className="w-full max-w-5xl mx-auto px-3 sm:px-6 py-3.5 sm:py-4 space-y-3.5">
        {/* Row 1: App Title, Student Identity & Reset Progress */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0 flex-1 basis-[210px]">
            <div className="text-[11px] font-bold tracking-wider text-teal-700 uppercase leading-snug">
              SMP Negeri 37 Batam · Matematika Kelas IX
            </div>
            <h1 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
              Latihan Sumatif Akhir Semester
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <div className="text-left sm:text-right min-w-0">
              <div className="text-xs sm:text-sm font-bold text-slate-900 break-words max-w-[180px] sm:max-w-xs">
                {profile.name}
              </div>
              <div className="text-[11px] font-medium text-slate-500">
                Kelas {profile.className}
              </div>
            </div>

            <button
              type="button"
              onClick={onRequestReset}
              className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-rose-50 hover:border-rose-200 hover:text-rose-700 text-slate-700 text-xs font-bold transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>RESET PROGRESS</span>
            </button>
          </div>
        </div>

        {/* Row 2: Progress Metrics & Progress Bar */}
        <div className="rounded-xl bg-slate-50 border border-slate-200/80 px-3.5 py-2.5 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs tabular-nums">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-slate-700">
              <span>
                Total: <strong className="text-slate-900">{stats.total}</strong> soal
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>
                Terjawab: <strong className="text-teal-700">{stats.answered}</strong>
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>
                Belum dijawab: <strong className="text-slate-800">{stats.unanswered}</strong>
              </span>
            </div>
            <div className="font-bold text-teal-800">
              Progress {stats.percentage}%
            </div>
          </div>

          <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
            <div
              className="h-full bg-teal-600 transition-all duration-200"
              style={{ width: `${stats.percentage}%` }}
            />
          </div>
        </div>

        {/* Row 3: 50-Question Horizontal Navigator */}
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600">
            <span className="font-semibold text-slate-700">Navigasi Nomor Soal (1–50)</span>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1">
                <span className="inline-block w-2.5 h-2.5 rounded-xs bg-teal-900" aria-hidden="true" />
                <span>Dibuka</span>
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="inline-block w-2.5 h-2.5 rounded-xs bg-teal-500" aria-hidden="true" />
                <span>Dijawab</span>
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="inline-block w-2.5 h-2.5 rounded-xs bg-white border border-slate-300" aria-hidden="true" />
                <span>Kosong</span>
              </span>
            </div>
          </div>

          <nav
            aria-label="Navigasi nomor soal 1 sampai 50"
            className="nav-scroller w-full min-w-0 flex items-center gap-1.5 overflow-x-auto pb-2 pt-0.5 px-0.5"
          >
            {questions.map((q) => {
              const isCurrent = q.id === currentQuestionId && viewMode === 'quiz';
              const isAnswered = typeof answers[q.id] === 'number';
              const isCorrect = submitted && isAnswered && answers[q.id] === q.correctIndex;
              const isWrong = submitted && isAnswered && answers[q.id] !== q.correctIndex;

              let styleClass =
                'bg-white border-slate-300 text-slate-700 hover:border-teal-400 hover:bg-teal-50/60';
              if (isCurrent) {
                styleClass =
                  'bg-teal-900 border-teal-900 text-white ring-2 ring-teal-300 font-bold';
              } else if (submitted && isCorrect) {
                styleClass = 'bg-emerald-600 border-emerald-600 text-white font-semibold';
              } else if (submitted && isWrong) {
                styleClass = 'bg-rose-600 border-rose-600 text-white font-semibold';
              } else if (isAnswered) {
                styleClass = 'bg-teal-500 border-teal-500 text-white font-semibold';
              }

              return (
                <button
                  key={q.id}
                  ref={isCurrent ? activeBtnRef : null}
                  type="button"
                  onClick={() => onSelectQuestion(q.id)}
                  aria-label={`Soal nomor ${q.id}${isAnswered ? ', sudah dijawab' : ', belum dijawab'}`}
                  aria-current={isCurrent ? 'step' : undefined}
                  className={`min-w-[40px] min-h-[40px] px-2 rounded-lg border text-xs tabular-nums transition-colors shrink-0 flex items-center justify-center ${styleClass}`}
                >
                  {q.id}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Row 4: Prev, Next & Submit / Results Controls (ALL strictly at TOP) */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-100">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onPrev}
              disabled={isFirst && viewMode === 'quiz'}
              className={`inline-flex items-center justify-center gap-1 min-h-[44px] px-3 sm:px-4 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                isFirst && viewMode === 'quiz'
                  ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
                  : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50 active:bg-slate-100'
              }`}
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Sebelumnya</span>
            </button>

            <button
              type="button"
              onClick={onNext}
              disabled={isLast && viewMode === 'quiz'}
              className={`inline-flex items-center justify-center gap-1 min-h-[44px] px-3 sm:px-4 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                isLast && viewMode === 'quiz'
                  ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
                  : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50 active:bg-slate-100'
              }`}
            >
              <span>Berikutnya</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            {!submitted ? (
              <button
                type="button"
                onClick={onRequestSubmit}
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 sm:px-5 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 active:bg-teal-900 text-white text-xs sm:text-sm font-bold tracking-wide transition-colors whitespace-nowrap shrink-0 shadow-xs"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>KUMPULKAN</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onToggleViewMode(viewMode === 'results' ? 'quiz' : 'results')}
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-teal-800 hover:bg-teal-900 text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0"
              >
                <BarChart3 className="h-4 w-4" aria-hidden="true" />
                <span>{viewMode === 'results' ? 'TINJAU SOAL & PEMBAHASAN' : 'LIHAT RINGKASAN NILAI'}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
