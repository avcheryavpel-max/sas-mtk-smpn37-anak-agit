import React from 'react';
import { Pause, Play, Square, Volume2 } from 'lucide-react';
import type { NarratorStatus, NarratorTarget } from '../hooks/useSpeechNarrator';

interface MrJoNarratorBarProps {
  mode: 'question' | 'explanation';
  supported: boolean;
  status: NarratorStatus;
  activeTarget: NarratorTarget;
  rate: number;
  onRateChange: (rate: number) => void;
  onPlay: () => void;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
}

const SPEED_OPTIONS = [
  { label: '0,85x', value: 0.85 },
  { label: '1,0x', value: 0.95 },
  { label: '1,15x', value: 1.15 },
];

export const MrJoNarratorBar: React.FC<MrJoNarratorBarProps> = ({
  mode,
  supported,
  status,
  activeTarget,
  rate,
  onRateChange,
  onPlay,
  onPause,
  onResume,
  onStop,
}) => {
  const isCurrentActive = activeTarget === mode;
  const isSpeaking = isCurrentActive && status === 'speaking';
  const isPaused = isCurrentActive && status === 'paused';

  const primaryLabel = mode === 'question' ? 'DENGARKAN SOAL' : 'DENGARKAN PEMBAHASAN';

  if (!supported) {
    return (
      <div className="rounded-xl border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-xs text-amber-900">
        Narator suara <strong>MR JO</strong> tidak tersedia karena browser atau perangkat ini belum mendukung fitur Web Speech API.
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-teal-200/80 bg-teal-50/60 px-3.5 py-3 flex flex-col gap-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0 flex-1 basis-[200px]">
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-700 text-white">
            <Volume2 className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <div className="text-xs font-bold tracking-wide text-teal-900 leading-snug break-words">
              MR JO — MATHEMATICS LEARNING GUIDE
            </div>
            <div className="text-[11px] text-teal-700 leading-snug">
              {isSpeaking
                ? 'Sedang membacakan materi...'
                : isPaused
                  ? 'Pembacaan dijeda'
                  : 'Pembimbing suara Bahasa Indonesia'}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1 bg-white border border-teal-200 rounded-lg p-0.5">
          {SPEED_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => onRateChange(opt.value)}
              className={`px-2 py-1 text-[11px] font-semibold rounded-md transition-colors whitespace-nowrap ${
                rate === opt.value
                  ? 'bg-teal-700 text-white'
                  : 'text-slate-600 hover:text-teal-800 hover:bg-teal-50'
              }`}
              aria-label={`Kecepatan suara ${opt.label}`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onPlay}
          disabled={isSpeaking}
          className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-bold tracking-wide transition-colors whitespace-nowrap shrink-0 ${
            isSpeaking
              ? 'bg-teal-200 text-teal-800 cursor-not-allowed'
              : 'bg-teal-700 text-white hover:bg-teal-800 active:bg-teal-900'
          }`}
        >
          <Play className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{primaryLabel}</span>
        </button>

        <button
          type="button"
          onClick={onPause}
          disabled={!isSpeaking}
          className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
            isSpeaking
              ? 'bg-white border-teal-300 text-teal-900 hover:bg-teal-50'
              : 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
          }`}
        >
          <Pause className="h-3.5 w-3.5" aria-hidden="true" />
          <span>JEDA</span>
        </button>

        <button
          type="button"
          onClick={onResume}
          disabled={!isPaused}
          className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
            isPaused
              ? 'bg-white border-teal-300 text-teal-900 hover:bg-teal-50'
              : 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
          }`}
        >
          <Play className="h-3.5 w-3.5" aria-hidden="true" />
          <span>LANJUTKAN</span>
        </button>

        <button
          type="button"
          onClick={onStop}
          disabled={!isCurrentActive}
          className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
            isCurrentActive
              ? 'bg-white border-rose-200 text-rose-700 hover:bg-rose-50'
              : 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
          }`}
        >
          <Square className="h-3.5 w-3.5" aria-hidden="true" />
          <span>HENTIKAN</span>
        </button>
      </div>
    </div>
  );
};
