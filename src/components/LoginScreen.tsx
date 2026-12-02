import React, { useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Compass } from 'lucide-react';
import type { StudentProfile } from '../types/quiz';
import { validateStudentProfile } from '../utils/scoring';

interface LoginScreenProps {
  onLogin: (profile: StudentProfile) => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [name, setName] = useState('');
  const [className, setClassName] = useState('');
  const [errors, setErrors] = useState<{ name?: string; className?: string }>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateStudentProfile(name, className);
    if (!res.valid || !res.profile) {
      setErrors(res.errors);
      return;
    }
    setErrors({});
    onLogin(res.profile);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-start pt-8 sm:pt-14 px-3 sm:px-6 pb-24">
      <div className="w-full max-w-4xl mx-auto">
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left editorial briefing */}
          <div className="lg:col-span-6 bg-teal-800 text-white p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="text-xs font-semibold tracking-wider text-teal-200 uppercase">
                SMP Negeri 37 Batam · Matematika Kelas IX
              </div>
              <h1 className="mt-3 text-2xl sm:text-3xl font-bold leading-tight text-white [text-wrap:balance]">
                Latihan Sumatif Akhir Semester
              </h1>
              <p className="mt-3 text-sm text-teal-100 leading-relaxed">
                Platform latihan interaktif berstandar HOTS untuk mempersiapkan ujian akhir semester. Jawaban Anda tersimpan otomatis di perangkat sehingga dapat dilanjutkan kapan saja.
              </p>

              <dl className="mt-6 space-y-3 border-t border-teal-700/70 pt-5 text-sm">
                <div className="flex items-start gap-2.5">
                  <BookOpen className="h-4 w-4 text-teal-300 mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-white">50 Soal Pilihan Ganda Terstruktur</dt>
                    <dd className="text-xs text-teal-200 mt-0.5">
                      Bangun Ruang Sisi Datar (18) · Tabung &amp; Lingkaran (12) · Bola (6) · SPLDV (14)
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Compass className="h-4 w-4 text-teal-300 mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-white">Stimulus Geometri &amp; Pembahasan Mendalam</dt>
                    <dd className="text-xs text-teal-200 mt-0.5">
                      Diagram presisi serta pembahasan lengkap A–G setelah pengumpulan jawaban.
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-teal-300 mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-white">Bimbingan Suara MR JO</dt>
                    <dd className="text-xs text-teal-200 mt-0.5">
                      Pembimbing audio berbahasa Indonesia yang membacakan soal dan langkah penyelesaian.
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-8 pt-4 border-t border-teal-700/70 text-xs text-teal-200">
              Bobot nilai: 2 poin per soal · Nilai maksimal 100
            </div>
          </div>

          {/* Right login form */}
          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-center">
            <h2 className="text-xl font-bold text-slate-900">Identitas Peserta Latihan</h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Masukkan nama lengkap dan kelas Anda untuk memulai latihan.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div>
                <label htmlFor="student-name" className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Nama Lengkap Siswa
                </label>
                <input
                  id="student-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="Contoh: Muhammad Rizky Pratama"
                  className={`w-full min-h-[44px] rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-colors ${
                    errors.name
                      ? 'border-rose-400 bg-rose-50/40 focus:ring-rose-200'
                      : 'border-slate-300 bg-white focus:border-teal-600 focus:ring-teal-100'
                  }`}
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs font-medium text-rose-600" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="student-class" className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Kelas
                </label>
                <input
                  id="student-class"
                  type="text"
                  value={className}
                  onChange={(e) => {
                    setClassName(e.target.value);
                    if (errors.className) setErrors((prev) => ({ ...prev, className: undefined }));
                  }}
                  placeholder="Contoh: IX-A"
                  className={`w-full min-h-[44px] rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-colors ${
                    errors.className
                      ? 'border-rose-400 bg-rose-50/40 focus:ring-rose-200'
                      : 'border-slate-300 bg-white focus:border-teal-600 focus:ring-teal-100'
                  }`}
                />
                {errors.className && (
                  <p className="mt-1.5 text-xs font-medium text-rose-600" role="alert">
                    {errors.className}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full min-h-[48px] mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 hover:bg-teal-800 active:bg-teal-900 text-white font-bold text-sm tracking-wide px-5 py-3 transition-colors shadow-xs"
              >
                <span>MULAI LATIHAN</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
