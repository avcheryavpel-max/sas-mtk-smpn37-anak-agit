import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateProgressStats,
  evaluateQuizResults,
  validateStudentProfile,
} from './scoring';
import { QUESTIONS } from '../data/questions';

test('validateStudentProfile rejects empty inputs and normalizes valid input', () => {
  const empty = validateStudentProfile('', '');
  assert.equal(empty.valid, false);
  assert.ok(empty.errors.name);
  assert.ok(empty.errors.className);

  const valid = validateStudentProfile('  Budi Santoso ', ' ix-a ');
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.profile, { name: 'Budi Santoso', className: 'IX-A' });
});

test('calculateProgressStats tracks answered, unanswered, and percentage', () => {
  const stats0 = calculateProgressStats(QUESTIONS, {});
  assert.equal(stats0.total, 50);
  assert.equal(stats0.answered, 0);
  assert.equal(stats0.unanswered, 50);
  assert.equal(stats0.percentage, 0);

  const partialAnswers: Record<number, number> = {};
  for (let i = 1; i <= 25; i++) {
    partialAnswers[i] = 0;
  }
  const stats25 = calculateProgressStats(QUESTIONS, partialAnswers);
  assert.equal(stats25.answered, 25);
  assert.equal(stats25.unanswered, 25);
  assert.equal(stats25.percentage, 50);
});

test('evaluateQuizResults scores 2 points per question up to 100 and computes group mastery', () => {
  const allCorrect: Record<number, number> = {};
  for (const q of QUESTIONS) {
    allCorrect[q.id] = q.correctIndex;
  }

  const perfect = evaluateQuizResults(QUESTIONS, allCorrect);
  assert.equal(perfect.correctCount, 50);
  assert.equal(perfect.wrongCount, 0);
  assert.equal(perfect.unansweredCount, 0);
  assert.equal(perfect.finalScore, 100);
  assert.equal(perfect.accuracyPercent, 100);
  assert.equal(perfect.groups.length, 4);
  for (const g of perfect.groups) {
    assert.equal(g.status, 'Dikuasai');
    assert.equal(g.accuracyPercent, 100);
  }

  // Test partial score: 35 correct (only groups A=18, B=12, C=5), 5 wrong, 10 unanswered
  const mixed: Record<number, number> = {};
  for (let i = 0; i < 35; i++) {
    const q = QUESTIONS[i];
    mixed[q.id] = q.correctIndex;
  }
  for (let i = 35; i < 40; i++) {
    const q = QUESTIONS[i];
    mixed[q.id] = (q.correctIndex + 1) % 4;
  }

  const mixedReport = evaluateQuizResults(QUESTIONS, mixed);
  assert.equal(mixedReport.correctCount, 35);
  assert.equal(mixedReport.wrongCount, 5);
  assert.equal(mixedReport.unansweredCount, 10);
  assert.equal(mixedReport.finalScore, 70);
  assert.equal(mixedReport.accuracyPercent, 70);
  assert.equal(mixedReport.groups.find((g) => g.group.id === 'A')?.status, 'Dikuasai');
  assert.equal(mixedReport.groups.find((g) => g.group.id === 'D')?.status, 'Perlu Penguatan');
});
