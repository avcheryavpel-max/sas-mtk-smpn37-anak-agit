import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildExplanationNarration,
  buildQuestionNarration,
  mathTextToIndonesianSpeech,
} from './speechFormatter';
import { QUESTIONS } from '../data/questions';

test('mathTextToIndonesianSpeech converts mathematical notation into natural Indonesian', () => {
  const sample = 'Luas $L = 2\\pi r^2 = 308\\text{ cm}^2$, dan panjang $\\sqrt{289} = 17$ cm³.';
  const spoken = mathTextToIndonesianSpeech(sample);

  assert.ok(spoken.includes('phi'));
  assert.ok(spoken.includes('kuadrat'));
  assert.ok(spoken.includes('sentimeter persegi'));
  assert.ok(spoken.includes('akar kuadrat dari 289'));
  assert.ok(spoken.includes('sentimeter kubik'));
  assert.equal(spoken.includes('$'), false);
  assert.equal(spoken.includes('\\'), false);
});

test('buildQuestionNarration and buildExplanationNarration produce clean MR JO guidance', () => {
  const q15 = QUESTIONS.find((q) => q.id === 15)!;
  const qSpeech = buildQuestionNarration(q15);
  const expSpeech = buildExplanationNarration(q15);

  assert.ok(qSpeech.includes('SMP Negeri 37 Batam'));
  assert.ok(qSpeech.includes('Mister Jo'));
  assert.ok(qSpeech.includes('Pilihan A:'));
  assert.ok(qSpeech.includes('Pilihan D:'));

  assert.ok(expSpeech.includes('pembahasan soal nomor 15'));
  assert.ok(expSpeech.includes('Konsep dasar:'));
  assert.ok(expSpeech.includes('hasil akhir:'));
});
