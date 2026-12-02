import React from 'react';
import { BookOpen, CheckCircle2, ChevronDown, ChevronUp, Lock, XCircle } from 'lucide-react';
import type { Question } from '../types/quiz';
import type { NarratorStatus, NarratorTarget } from '../hooks/useSpeechNarrator';
import { TOPIC_GROUPS } from '../utils/scoring';
import { MathText } from './MathText';
import { StimulusRenderer } from './StimulusRenderer';
import { MrJoNarratorBar } from './MrJoNarratorBar';

interface QuestionWorkspaceProps {
  question: Question;
  selectedOption: number | undefined;
  submitted: boolean;
  isExplanationOpen: boolean;
  onSelectOption: (questionId: number, optionIndex: number) => void;
  onToggleExplanation: (questionId: number) => void;
  narrator: {
    supported: boolean;
    status: NarratorStatus;
    activeTarget: NarratorTarget;
    rate: number;
    setRate: (rate: number) => void;
    playQuestion: () => void;
    playExplanation: () => void;
    pause: () => void;
    resume: () => void;
    stop: () => void;
  };
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export const QuestionWorkspace: React.FC<QuestionWorkspaceProps> = ({
  question,
  selectedOption,
  submitted,
  isExplanationOpen,
  onSelectOption,
  onToggleExplanation,
  narrator,
}) => {
  const groupMeta = TOPIC_GROUPS.find((g) => g.id === question.group);
  const { explanation } = question;

  return (
    <main className="w-full max-w-4xl mx-auto px-3 sm:px-6 pt-5 pb-48">
      <article className="w-full min-w-0 bg-white border border-slate-200 rounded-2xl shadow-xs p-4 sm:p-7 space-y-5">
        {/* Unboxed clean typographic metadata header */}
        <div className="border-b border-slate-100 pb-3.5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-teal-800">
            <span className="font-bold text-teal-900">Soal {question.id} dari 50</span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span>{groupMeta ? `${groupMeta.code}: ${groupMeta.title}` : question.group}</span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span className="text-slate-600">{question.hotsType}</span>
          </div>
          <h2 className="mt-1.5 text-base sm:text-lg font-bold text-slate-900 leading-snug">
            {question.subtopic}
          </h2>
        </div>

        {/* MR JO Question Narrator */}
        <MrJoNarratorBar
          mode="question"
          supported={narrator.supported}
          status={narrator.status}
          activeTarget={narrator.activeTarget}
          rate={narrator.rate}
          onRateChange={narrator.setRate}
          onPlay={narrator.playQuestion}
          onPause={narrator.pause}
          onResume={narrator.resume}
          onStop={narrator.stop}
        />

        {/* Context & Visual Stimulus */}
        <div className="space-y-4">
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
            <MathText text={question.contextIntro} />
          </p>

          <StimulusRenderer stimulus={question.stimulus} />

          <div className="text-sm sm:text-base font-semibold text-slate-900 leading-relaxed">
            <MathText text={question.questionText} />
          </div>
        </div>

        {/* Answer Options A-D */}
        <div className="space-y-2.5 pt-1" role="radiogroup" aria-label={`Pilihan jawaban soal ${question.id}`}>
          {question.options.map((optionText, idx) => {
            const isSelected = selectedOption === idx;
            const isCorrectChoice = submitted && idx === question.correctIndex;
            const isWrongSelected = submitted && isSelected && idx !== question.correctIndex;

            let containerClass =
              'border-slate-200 bg-white hover:border-teal-400 hover:bg-teal-50/40 text-slate-800';
            let badgeClass = 'bg-slate-100 text-slate-700 border-slate-200';

            if (!submitted && isSelected) {
              containerClass = 'border-teal-600 bg-teal-50/70 text-slate-900 ring-1 ring-teal-500';
              badgeClass = 'bg-teal-700 text-white border-teal-700';
            } else if (isCorrectChoice) {
              containerClass = 'border-emerald-500 bg-emerald-50/70 text-slate-900 ring-1 ring-emerald-400';
              badgeClass = 'bg-emerald-600 text-white border-emerald-600';
            } else if (isWrongSelected) {
              containerClass = 'border-rose-400 bg-rose-50/70 text-slate-900 ring-1 ring-rose-300';
              badgeClass = 'bg-rose-600 text-white border-rose-600';
            }

            return (
              <button
                key={idx}
                type="button"
                role="radio"
                aria-checked={isSelected}
                disabled={submitted}
                onClick={() => onSelectOption(question.id, idx)}
                className={`w-full min-h-[52px] text-left rounded-xl border px-3.5 py-3 transition-colors flex items-start gap-3 ${containerClass} ${
                  submitted ? 'cursor-default' : 'cursor-pointer'
                }`}
              >
                <span
                  className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-bold mt-0.5 ${badgeClass}`}
                >
                  {OPTION_LETTERS[idx]}
                </span>
                <span className="flex-1 text-sm sm:text-base leading-relaxed min-w-0 break-words">
                  <MathText text={optionText} />
                </span>

                {submitted && isCorrectChoice && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 shrink-0 mt-1">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span className="hidden sm:inline">Kunci Benar</span>
                  </span>
                )}
                {submitted && isWrongSelected && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-700 shrink-0 mt-1">
                    <XCircle className="h-4 w-4" aria-hidden="true" />
                    <span className="hidden sm:inline">Jawaban Anda</span>
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Pembahasan Control & Expandable Textbook Section */}
        <div className="border-t border-slate-200 pt-4 space-y-4">
          {!submitted ? (
            <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 flex items-center gap-3 text-xs sm:text-sm text-slate-600">
              <Lock className="h-4 w-4 text-teal-700 shrink-0" aria-hidden="true" />
              <span>
                Kunci jawaban dan pembahasan lengkap dapat dibuka setelah Anda mengumpulkan jawaban melalui tombol <strong>KUMPULKAN</strong> di bagian atas halaman.
              </span>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onToggleExplanation(question.id)}
                  aria-expanded={isExplanationOpen}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-teal-800 hover:bg-teal-900 text-white text-xs sm:text-sm font-bold tracking-wide transition-colors whitespace-nowrap"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>{isExplanationOpen ? 'TUTUP PEMBAHASAN' : 'LIHAT PEMBAHASAN'}</span>
                  {isExplanationOpen ? (
                    <ChevronUp className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>

                <span className="text-xs font-medium text-slate-600">
                  {selectedOption === question.correctIndex
                    ? 'Status: Jawaban Anda Benar (+2 poin)'
                    : typeof selectedOption === 'number'
                      ? `Status: Jawaban Anda Keliru (Kunci: ${OPTION_LETTERS[question.correctIndex]})`
                      : `Status: Tidak Dijawab (Kunci: ${OPTION_LETTERS[question.correctIndex]})`}
                </span>
              </div>

              {isExplanationOpen && (
                <section
                  aria-label={`Pembahasan soal nomor ${question.id}`}
                  className="rounded-xl border border-teal-200 bg-teal-50/35 p-4 sm:p-6 space-y-5"
                >
                  <MrJoNarratorBar
                    mode="explanation"
                    supported={narrator.supported}
                    status={narrator.status}
                    activeTarget={narrator.activeTarget}
                    rate={narrator.rate}
                    onRateChange={narrator.setRate}
                    onPlay={narrator.playExplanation}
                    onPause={narrator.pause}
                    onResume={narrator.resume}
                    onStop={narrator.stop}
                  />

                  <div className="space-y-4 text-sm text-slate-800 leading-relaxed">
                    <div>
                      <h3 className="text-xs font-bold tracking-wider text-teal-900 uppercase">
                        A. Konsep Dasar
                      </h3>
                      <p className="mt-1">
                        <MathText text={explanation.A_konsepDasar} />
                      </p>
                    </div>

                    <div>
                      <h3 className="text-xs font-bold tracking-wider text-teal-900 uppercase">
                        B. Diketahui
                      </h3>
                      <ul className="mt-1 list-disc list-inside space-y-1">
                        {explanation.B_diketahui.map((item, i) => (
                          <li key={i}>
                            <MathText text={item} />
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-xs font-bold tracking-wider text-teal-900 uppercase">
                        C. Ditanyakan
                      </h3>
                      <p className="mt-1">
                        <MathText text={explanation.C_ditanyakan} />
                      </p>
                    </div>

                    <div>
                      <h3 className="text-xs font-bold tracking-wider text-teal-900 uppercase">
                        D. Rumus yang Digunakan
                      </h3>
                      <div className="mt-1.5 bg-white border border-teal-200 rounded-lg p-3 space-y-1.5">
                        {explanation.D_rumus.map((formula, i) => (
                          <div key={i} className="font-medium text-slate-900">
                            <MathText text={formula} />
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-xs font-bold tracking-wider text-teal-900 uppercase">
                        E. Penyelesaian Sistematis
                      </h3>
                      <ol className="mt-1.5 list-decimal list-inside space-y-1.5">
                        {explanation.E_penyelesaian.map((step, i) => (
                          <li key={i} className="leading-relaxed">
                            <MathText text={step} />
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="rounded-lg bg-white border border-emerald-200 px-3.5 py-2.5">
                      <h3 className="text-xs font-bold tracking-wider text-emerald-800 uppercase">
                        F. Hasil Akhir
                      </h3>
                      <p className="mt-1 font-semibold text-slate-900">
                        <MathText text={explanation.F_hasilAkhir} />
                      </p>
                    </div>

                    <div className="rounded-xl bg-white border border-teal-300 p-4 space-y-2">
                      <h3 className="text-xs font-bold tracking-wider text-teal-900 uppercase">
                        G. Highlight Pengingat Rumus
                      </h3>
                      <div className="text-sm font-bold text-teal-900">
                        <MathText text={explanation.G_highlight.rumusUtama} />
                      </div>
                      <div className="text-xs text-slate-700 space-y-1">
                        <div>
                          <strong>Keterangan simbol: </strong>
                          {explanation.G_highlight.keteranganSimbol.map((s, i) => (
                            <span key={i}>
                              <MathText text={s} />
                              {i < explanation.G_highlight.keteranganSimbol.length - 1 ? '; ' : ''}
                            </span>
                          ))}
                        </div>
                        <div>
                          <strong>Kondisi penggunaan: </strong>
                          <MathText text={explanation.G_highlight.kondisiPenggunaan} />
                        </div>
                        <div className="text-rose-800">
                          <strong>Kesalahan umum yang harus dihindari: </strong>
                          <MathText text={explanation.G_highlight.kesalahanUmum} />
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              )}
            </>
          )}
        </div>
      </article>
    </main>
  );
};
