import type { Question } from '../types/quiz';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export function mathTextToIndonesianSpeech(input: string): string {
  let text = input;

  // Strip LaTeX delimiters $...$ and $$...$$ while keeping content readable
  text = text.replace(/\$\$/g, ' ').replace(/\$/g, ' ');

  // Replace common LaTeX commands before symbols
  text = text.replace(/\\times/g, ' kali ');
  text = text.replace(/\\cdot/g, ' kali ');
  text = text.replace(/\\div/g, ' dibagi ');
  text = text.replace(/\\approx/g, ' kira-kira sama dengan ');
  text = text.replace(/\\neq/g, ' tidak sama dengan ');
  text = text.replace(/\\leq/g, ' kurang dari atau sama dengan ');
  text = text.replace(/\\geq/g, ' lebih dari atau sama dengan ');
  text = text.replace(/\\pi/g, ' phi ');
  text = text.replace(/\\circ/g, ' derajat ');
  text = text.replace(/\\text\{([^}]*)\}/g, '$1');
  text = text.replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, '$1 per $2');
  text = text.replace(/\\sqrt\{([^}]*)\}/g, 'akar kuadrat dari $1');
  text = text.replace(/\\sqrt/g, ' akar kuadrat ');

  // Replace superscripts and units
  text = text.replace(/cm³/g, ' sentimeter kubik ');
  text = text.replace(/cm\^3/g, ' sentimeter kubik ');
  text = text.replace(/cm²/g, ' sentimeter persegi ');
  text = text.replace(/cm\^2/g, ' sentimeter persegi ');
  text = text.replace(/m³/g, ' meter kubik ');
  text = text.replace(/m\^3/g, ' meter kubik ');
  text = text.replace(/m²/g, ' meter persegi ');
  text = text.replace(/m\^2/g, ' meter persegi ');
  text = text.replace(/dm³/g, ' desimeter kubik ');
  text = text.replace(/mm²/g, ' milimeter persegi ');

  // Generic powers
  text = text.replace(/\^3|\u00b3/g, ' pangkat tiga ');
  text = text.replace(/\^2|\u00b2/g, ' kuadrat ');
  text = text.replace(/√/g, ' akar kuadrat ');
  text = text.replace(/π/g, ' phi ');
  text = text.replace(/×/g, ' kali ');
  text = text.replace(/÷/g, ' dibagi ');
  text = text.replace(/≈/g, ' kira-kira sama dengan ');
  text = text.replace(/°/g, ' derajat ');
  text = text.replace(/=/g, ' sama dengan ');
  text = text.replace(/Rp\s?(\d+)/g, 'Rupiah $1');

  // Remove remaining braces or backslashes
  text = text.replace(/[{}]/g, ' ');
  text = text.replace(/\\/g, ' ');

  // Collapse multiple spaces
  return text.replace(/\s+/g, ' ').trim();
}

export function buildQuestionNarration(question: Question): string {
  const intro = `Halo siswa SMP Negeri 37 Batam, bersama Mister Jo. Mari kita cermati soal nomor ${question.id} tentang ${question.subtopic}.`;
  const context = mathTextToIndonesianSpeech(question.contextIntro);
  const body = mathTextToIndonesianSpeech(question.questionText);
  const optionsSpeech = question.options
    .map((opt, idx) => `Pilihan ${OPTION_LETTERS[idx]}: ${mathTextToIndonesianSpeech(opt)}.`)
    .join(' ');
  const closing = 'Jangan terburu-buru memilih jawaban. Identifikasi terlebih dahulu apa yang diketahui dan apa yang ditanyakan.';

  return `${intro} ${context} ${body} ${optionsSpeech} ${closing}`;
}

export function buildExplanationNarration(question: Question): string {
  const { explanation } = question;
  const intro = `Sekarang Mister Jo akan memandu pembahasan soal nomor ${question.id}.`;
  const konsep = `Konsep dasar: ${mathTextToIndonesianSpeech(explanation.A_konsepDasar)}.`;
  const diketahui = `Langkah pertama, kita tuliskan informasi yang diketahui: ${explanation.B_diketahui.map(mathTextToIndonesianSpeech).join(', ')}.`;
  const ditanyakan = `Yang ditanyakan adalah: ${mathTextToIndonesianSpeech(explanation.C_ditanyakan)}.`;
  const rumus = `Selanjutnya, kita tentukan rumus yang sesuai: ${explanation.D_rumus.map(mathTextToIndonesianSpeech).join(', ')}.`;
  const steps = `Perhatikan penyelesaian sistematis berikut: ${explanation.E_penyelesaian.map(mathTextToIndonesianSpeech).join('. ')}.`;
  const finalResult = `Dengan demikian, kita memperoleh hasil akhir: ${mathTextToIndonesianSpeech(explanation.F_hasilAkhir)}.`;
  const highlight = `Sebagai pengingat penting dari Mister Jo: hindari kesalahan umum berikut, yaitu ${mathTextToIndonesianSpeech(explanation.G_highlight.kesalahanUmum)}.`;

  return `${intro} ${konsep} ${diketahui} ${ditanyakan} ${rumus} ${steps} ${finalResult} ${highlight}`;
}

export function selectBestIndonesianMaleVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  if (!voices || voices.length === 0) return null;

  const idVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('id'));
  if (idVoices.length > 0) {
    const maleKeywords = ['male', 'laki', 'pria', 'ardi', 'damar', 'bagas', 'budi', 'google bahasa indonesia'];
    const maleMatch = idVoices.find((v) =>
      maleKeywords.some((kw) => v.name.toLowerCase().includes(kw)),
    );
    return maleMatch ?? idVoices[0];
  }

  // Fallback to Indonesian/Malay if strictly id-* missing
  const msVoice = voices.find((v) => v.lang.toLowerCase().startsWith('ms'));
  return msVoice ?? voices[0];
}
