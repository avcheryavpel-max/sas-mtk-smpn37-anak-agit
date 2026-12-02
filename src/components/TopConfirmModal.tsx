import React from 'react';
import { AlertTriangle } from 'lucide-react';

interface TopConfirmModalProps {
  open: boolean;
  variant: 'submit' | 'reset';
  unansweredCount?: number;
  onCancel: () => void;
  onConfirm: () => void;
}

export const TopConfirmModal: React.FC<TopConfirmModalProps> = ({
  open,
  variant,
  unansweredCount = 0,
  onCancel,
  onConfirm,
}) => {
  if (!open) return null;

  const isSubmit = variant === 'submit';

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-4 sm:pt-8 px-3 bg-slate-900/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
    >
      <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl shadow-xl p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <div
            className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${
              isSubmit ? 'bg-teal-100 text-teal-800' : 'bg-rose-100 text-rose-700'
            }`}
          >
            <AlertTriangle className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h2 id="confirm-dialog-title" className="text-base font-bold text-slate-900">
              {isSubmit ? 'Konfirmasi Pengumpulan Jawaban' : 'Konfirmasi Reset Progress'}
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
              {isSubmit
                ? 'Apakah Anda yakin ingin mengumpulkan seluruh jawaban? Pastikan semua soal telah diperiksa.'
                : 'Seluruh jawaban tersimpan, status pengerjaan, dan identitas login akan dihapus permanen. Apakah Anda yakin ingin mengatur ulang progress?'}
            </p>
            {isSubmit && unansweredCount > 0 && (
              <p className="mt-2 text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                Catatan: Masih terdapat {unansweredCount} soal yang belum dijawab.
              </p>
            )}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
          >
            {isSubmit ? 'KEMBALI MEMERIKSA' : 'BATAL'}
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className={`min-h-[44px] px-4 py-2 rounded-xl text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap ${
              isSubmit
                ? 'bg-teal-700 hover:bg-teal-800'
                : 'bg-rose-600 hover:bg-rose-700'
            }`}
          >
            {isSubmit ? 'YA, KUMPULKAN' : 'YA, RESET PROGRESS'}
          </button>
        </div>
      </div>
    </div>
  );
};
