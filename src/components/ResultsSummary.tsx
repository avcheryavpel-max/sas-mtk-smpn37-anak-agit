import React from 'react';
import { Award, BookOpen, CheckCircle2, HelpCircle, XCircle } from 'lucide-react';
import type { Question, ScoreReport, StudentProfile } from '../types/quiz';

interface ResultsSummaryProps {
  profile: StudentProfile;
  report: ScoreReport;
  questions: Question[];
  answers: Record<number, number>;
  onReviewQuestion: (questionId: number) => void;
}

export const ResultsSummary: React.FC<ResultsSummaryProps> = ({
  profile,
  report,
  questions,
  answers,
  onReviewQuestion,
}) => {
  const masteredGroups = report.groups.filter((g) => g.status === 'Dikuasai');
  const needReviewGroups = report.groups.filter((g) => g.status !== 'Dikuasai');

  return (
    <main className="w-full max-w-5xl mx-auto px-3 sm:px-6 pt-5 pb-48 space-y-6">
      {/* Top Score Overview Card */}
      <section className="bg-white border border-slate-200 rounded-2xl shadow-xs p-5 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5">
          <div>
            <div className="text-xs font-bold tracking-wider text-teal-800 uppercase">
              Hasil Evaluasi Sumatif Akhir Semester
            </div>
            <h2 className="mt-1 text-xl sm:text-2xl font-bold text-slate-900">
              {profile.name} · Kelas {profile.className}
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 max-w-2xl leading-relaxed">
              {report.masterySummary}
            </p>
          </div>

          <div className="rounded-2xl bg-teal-800 text-white px-5 py-4 min-w-[160px] text-center">
            <div className="text-xs font-semibold text-teal-200 uppercase">Nilai Akhir</div>
            <div className="mt-1 text-4xl font-extrabold tabular-nums">{report.finalScore}</div>
            <div className="mt-1 text-xs font-medium text-teal-100">
              Ketepatan {report.accuracyPercent}%
            </div>
          </div>
        </div>

        {/* 4 Summary Counters */}
        <div className="mt-5 grid grid-cols-2 lg:grid-cols-4 gap-3 tabular-nums">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Jawaban Benar</span>
            </div>
            <div className="mt-1 text-2xl font-bold text-slate-900">{report.correctCount}</div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-700">
              <XCircle className="h-4 w-4" aria-hidden="true" />
              <span>Jawaban Salah</span>
            </div>
            <div className="mt-1 text-2xl font-bold text-slate-900">{report.wrongCount}</div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
              <HelpCircle className="h-4 w-4" aria-hidden="true" />
              <span>Tidak Dijawab</span>
            </div>
            <div className="mt-1 text-2xl font-bold text-slate-900">{report.unansweredCount}</div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-teal-800">
              <Award className="h-4 w-4" aria-hidden="true" />
              <span>Predikat Penguasaan</span>
            </div>
            <div className="mt-1 text-sm sm:text-base font-bold text-slate-900 leading-snug">
              {report.masteryLevel}
            </div>
          </div>
        </div>
      </section>

      {/* Topic Group Mastery Breakdown */}
      <section className="bg-white border border-slate-200 rounded-2xl shadow-xs p-5 sm:p-7 space-y-4">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            Analisis Penguasaan per Kelompok Materi
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-slate-600">
            Gunakan pemetaan ini untuk memfokuskan pembelajaran ulang pada topik yang masih perlu penguatan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {report.groups.map((item) => {
            const statusColor =
              item.status === 'Dikuasai'
                ? 'text-emerald-700 bg-emerald-50 border-emerald-200'
                : item.status === 'Cukup Baik'
                  ? 'text-amber-800 bg-amber-50 border-amber-200'
                  : 'text-rose-700 bg-rose-50 border-rose-200';

            return (
              <div key={item.group.id} className="rounded-xl border border-slate-200 p-4 space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-xs font-semibold text-teal-800">{item.group.code}</div>
                    <div className="text-sm font-bold text-slate-900">{item.group.title}</div>
                  </div>
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-md border ${statusColor} whitespace-nowrap`}>
                    {item.status}
                  </span>
                </div>

                <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full bg-teal-600"
                    style={{ width: `${item.accuracyPercent}%` }}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between text-xs text-slate-600 tabular-nums">
                  <span>
                    Benar {item.correct}/{item.total} soal · Salah {item.wrong} · Kosong {item.unanswered}
                  </span>
                  <span className="font-bold text-slate-900">{item.accuracyPercent}%</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs sm:text-sm">
          <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 p-3.5">
            <div className="font-bold text-emerald-900">Materi yang Sudah Dikuasai</div>
            <p className="mt-1 text-emerald-800">
              {masteredGroups.length > 0
                ? masteredGroups.map((g) => g.group.title).join(', ')
                : 'Belum ada kelompok materi dengan ketepatan minimal 75%.'}
            </p>
          </div>
          <div className="rounded-xl bg-amber-50/70 border border-amber-200 p-3.5">
            <div className="font-bold text-amber-900">Materi yang Perlu Dipelajari Kembali</div>
            <p className="mt-1 text-amber-800">
              {needReviewGroups.length > 0
                ? needReviewGroups.map((g) => g.group.title).join(', ')
                : 'Seluruh kelompok materi sudah dikuasai dengan sangat baik!'}
            </p>
          </div>
        </div>
      </section>

      {/* Quick Question Review Directory */}
      <section className="bg-white border border-slate-200 rounded-2xl shadow-xs p-5 sm:p-7 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900">
              Daftar Tinjauan Pembahasan (Soal 1–50)
            </h3>
            <p className="mt-0.5 text-xs sm:text-sm text-slate-600">
              Pilih nomor soal di bawah ini atau dari panel navigasi atas untuk membuka kunci jawaban dan pembahasan lengkapnya.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 md:grid-cols-10 gap-2">
          {questions.map((q) => {
            const ans = answers[q.id];
            const isCorrect = typeof ans === 'number' && ans === q.correctIndex;
            const isWrong = typeof ans === 'number' && ans !== q.correctIndex;

            return (
              <button
                key={q.id}
                type="button"
                onClick={() => onReviewQuestion(q.id)}
                className={`min-h-[44px] rounded-xl border px-2 py-2 text-xs font-bold flex flex-col items-center justify-center gap-0.5 transition-colors tabular-nums ${
                  isCorrect
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                    : isWrong
                      ? 'border-rose-300 bg-rose-50 text-rose-800 hover:bg-rose-100'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span>No. {q.id}</span>
                <span className="text-[10px] font-medium inline-flex items-center gap-0.5">
                  <BookOpen className="h-3 w-3" aria-hidden="true" />
                  <span>{isCorrect ? 'Benar' : isWrong ? 'Salah' : 'Kosong'}</span>
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
};
