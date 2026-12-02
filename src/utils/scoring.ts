import type {
  GroupBreakdown,
  Question,
  ScoreReport,
  StudentProfile,
  TopicGroupMeta,
} from '../types/quiz';

export const TOPIC_GROUPS: TopicGroupMeta[] = [
  {
    id: 'A',
    code: 'Kelompok A',
    title: 'Bangun Ruang Sisi Datar',
    shortTitle: 'BRSD (Kubus, Balok, Prisma, Limas)',
    questionCount: 18,
  },
  {
    id: 'B',
    code: 'Kelompok B',
    title: 'Tabung dan Lingkaran',
    shortTitle: 'Tabung & Lingkaran',
    questionCount: 12,
  },
  {
    id: 'C',
    code: 'Kelompok C',
    title: 'Bola',
    shortTitle: 'Bola',
    questionCount: 6,
  },
  {
    id: 'D',
    code: 'Kelompok D',
    title: 'Sistem Persamaan Linear Dua Variabel',
    shortTitle: 'SPLDV',
    questionCount: 14,
  },
];

export function validateStudentProfile(
  name: string,
  className: string,
): { valid: boolean; errors: { name?: string; className?: string }; profile?: StudentProfile } {
  const trimmedName = name.trim();
  const trimmedClass = className.trim();
  const errors: { name?: string; className?: string } = {};

  if (!trimmedName) {
    errors.name = 'Nama lengkap siswa wajib diisi.';
  } else if (trimmedName.length < 2) {
    errors.name = 'Nama lengkap minimal 2 karakter.';
  }

  if (!trimmedClass) {
    errors.className = 'Kelas siswa wajib diisi (contoh: IX-A).';
  }

  if (errors.name || errors.className) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    profile: {
      name: trimmedName,
      className: trimmedClass.toUpperCase(),
    },
  };
}

export function calculateProgressStats(
  questions: Question[],
  answers: Record<number, number>,
): { total: number; answered: number; unanswered: number; percentage: number } {
  const total = questions.length;
  let answered = 0;

  for (const q of questions) {
    const val = answers[q.id];
    if (typeof val === 'number' && val >= 0 && val <= 3) {
      answered += 1;
    }
  }

  const unanswered = total - answered;
  const percentage = total > 0 ? Math.round((answered / total) * 100) : 0;

  return { total, answered, unanswered, percentage };
}

export function evaluateQuizResults(
  questions: Question[],
  answers: Record<number, number>,
): ScoreReport {
  const totalQuestions = questions.length;
  let correctCount = 0;
  let wrongCount = 0;
  let unansweredCount = 0;

  const groupCounts: Record<string, { total: number; correct: number; wrong: number; unanswered: number }> = {
    A: { total: 0, correct: 0, wrong: 0, unanswered: 0 },
    B: { total: 0, correct: 0, wrong: 0, unanswered: 0 },
    C: { total: 0, correct: 0, wrong: 0, unanswered: 0 },
    D: { total: 0, correct: 0, wrong: 0, unanswered: 0 },
  };

  for (const q of questions) {
    const bucket = groupCounts[q.group];
    bucket.total += 1;
    const selected = answers[q.id];
    if (typeof selected !== 'number' || selected < 0 || selected > 3) {
      unansweredCount += 1;
      bucket.unanswered += 1;
    } else if (selected === q.correctIndex) {
      correctCount += 1;
      bucket.correct += 1;
    } else {
      wrongCount += 1;
      bucket.wrong += 1;
    }
  }

  // Formula: Nilai = (Jumlah jawaban benar / 50) * 100
  const finalScore = totalQuestions > 0 ? Number(((correctCount / totalQuestions) * 100).toFixed(1)) : 0;
  const accuracyPercent =
    totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  let masteryLevel = 'Perlu Bimbingan Intensif';
  let masterySummary =
    'Masih banyak konsep yang perlu diperkuat. Pelajari kembali setiap pembahasan dan catat rumus utama pada materi yang belum dikuasai.';

  if (finalScore >= 88) {
    masteryLevel = 'Sangat Baik (Mahir)';
    masterySummary =
      'Penguasaan materi sangat matang di hampir seluruh topik Sumatif Akhir Semester. Pertahankan ketelitian perhitungan dan penalaran HOTS.';
  } else if (finalScore >= 75) {
    masteryLevel = 'Baik (Tuntas)';
    masterySummary =
      'Pemahaman konsep sudah baik dan melampaui standar ketuntasan. Periksa kembali soal-soal yang keliru agar lebih siap menghadapi ujian.';
  } else if (finalScore >= 60) {
    masteryLevel = 'Cukup (Perlu Latihan Lanjutan)';
    masterySummary =
      'Sebagian besar konsep dasar sudah dipahami, namun masih terdapat kekeliruan pada soal penalaran dan langkah perhitungan bertingkat.';
  }

  const groups: GroupBreakdown[] = TOPIC_GROUPS.map((meta) => {
    const c = groupCounts[meta.id];
    const acc = c.total > 0 ? Math.round((c.correct / c.total) * 100) : 0;
    let status: GroupBreakdown['status'] = 'Perlu Penguatan';
    if (acc >= 75) {
      status = 'Dikuasai';
    } else if (acc >= 55) {
      status = 'Cukup Baik';
    }
    return {
      group: meta,
      total: c.total,
      correct: c.correct,
      wrong: c.wrong,
      unanswered: c.unanswered,
      accuracyPercent: acc,
      status,
    };
  });

  return {
    totalQuestions,
    correctCount,
    wrongCount,
    unansweredCount,
    finalScore,
    accuracyPercent,
    masteryLevel,
    masterySummary,
    groups,
  };
}
