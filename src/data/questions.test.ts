import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS } from './questions';

test('exact 50 questions with sequential IDs and required group distribution', () => {
  assert.equal(QUESTIONS.length, 50);

  const ids = QUESTIONS.map((q) => q.id);
  for (let i = 0; i < 50; i++) {
    assert.equal(ids[i], i + 1, `Expected sequential ID ${i + 1}`);
  }

  const counts = { A: 0, B: 0, C: 0, D: 0 };
  for (const q of QUESTIONS) {
    counts[q.group] += 1;
    assert.equal(q.options.length, 4, `Q${q.id} must have 4 options`);
    assert.equal(new Set(q.options).size, 4, `Q${q.id} options must be distinct`);
    assert.ok(q.correctIndex >= 0 && q.correctIndex <= 3, `Q${q.id} valid correctIndex`);
    assert.ok(q.contextIntro.trim().length > 15, `Q${q.id} needs contextIntro`);
    assert.ok(q.questionText.trim().length > 15, `Q${q.id} needs questionText`);
    assert.ok(q.explanation.A_konsepDasar.trim().length > 10, `Q${q.id} A_konsepDasar`);
    assert.ok(q.explanation.B_diketahui.length >= 1, `Q${q.id} B_diketahui`);
    assert.ok(q.explanation.C_ditanyakan.trim().length > 5, `Q${q.id} C_ditanyakan`);
    assert.ok(q.explanation.D_rumus.length >= 1, `Q${q.id} D_rumus`);
    assert.ok(q.explanation.E_penyelesaian.length >= 2, `Q${q.id} E_penyelesaian`);
    assert.ok(q.explanation.F_hasilAkhir.trim().length > 5, `Q${q.id} F_hasilAkhir`);
    assert.ok(q.explanation.G_highlight.rumusUtama.trim().length > 3, `Q${q.id} G_highlight`);
  }

  assert.deepEqual(counts, { A: 18, B: 12, C: 6, D: 14 });
});

test('independent mathematical verification of computational answers across all 4 groups', () => {
  // Q3: diagonal ruang 12, 9, 8 => sqrt(144+81+64) = 17
  assert.equal(Math.hypot(12, 9, 8), 17);
  assert.ok(QUESTIONS[2].options[QUESTIONS[2].correctIndex].includes('17'));

  // Q5: kubus tanpa tutup V=1728 => s=12 => 5*144=720
  const s5 = Math.cbrt(1728);
  assert.equal(5 * s5 * s5, 720);
  assert.ok(QUESTIONS[4].options[QUESTIONS[4].correctIndex].includes('720'));

  // Q6: selisih volume kubus 60cm vs 90cm in liters => 729 - 216 = 513
  assert.equal(9 ** 3 - 6 ** 3, 513);
  assert.ok(QUESTIONS[5].options[QUESTIONS[5].correctIndex].includes('513'));

  // Q7: luas permukaan balok 24x10x8 * 250 => 1024 * 250 = 256.000
  const lp7 = 2 * (24 * 10 + 24 * 8 + 10 * 8);
  assert.equal(lp7 * 250, 256000);
  assert.ok(QUESTIONS[6].options[QUESTIONS[6].correctIndex].includes('256.000'));

  // Q14: limas K=64 -> s=16 -> PQ=8, TQ=17 -> TP=15
  assert.equal(Math.sqrt(17 ** 2 - 8 ** 2), 15);
  assert.ok(QUESTIONS[13].options[QUESTIONS[13].correctIndex].includes('15'));

  // Q16: limas s=10, TP=12 -> TQ=13 -> L = 100 + 4*(0.5*10*13) = 360
  const tq16 = Math.hypot(12, 5);
  assert.equal(100 + 4 * 0.5 * 10 * tq16, 360);
  assert.ok(QUESTIONS[15].options[QUESTIONS[15].correctIndex].includes('360'));

  // Q17: limas s=18 -> PQ=9, TQ=15 -> TP=12 -> V = 1/3 * 324 * 12 = 1296
  const tp17 = Math.sqrt(15 ** 2 - 9 ** 2);
  assert.equal((1 / 3) * 18 * 18 * tp17, 1296);
  assert.ok(QUESTIONS[16].options[QUESTIONS[16].correctIndex].includes('1.296'));

  // Q25: Packaging P (r=7, t=10) vs Q (r=3.5, t=40)
  const vP = (22 / 7) * 7 * 7 * 10;
  const vQ = (22 / 7) * 3.5 * 3.5 * 40;
  const lP = 2 * (22 / 7) * 7 * (7 + 10);
  const lQ = 2 * (22 / 7) * 3.5 * (3.5 + 40);
  assert.equal(vP, 1540);
  assert.equal(vQ, 1540);
  assert.equal(lQ - lP, 209);
  assert.ok(QUESTIONS[24].options[QUESTIONS[24].correctIndex].includes('209'));

  // Q27: 240/360 * 22/7 * 21^2 = 924
  assert.equal((240 * 22 * 21 * 21) / (360 * 7), 924);
  assert.ok(QUESTIONS[26].options[QUESTIONS[26].correctIndex].includes('924'));

  // Q30: taman setengah lingkaran d=28 -> K = 0.5*(22/7)*28 + 28 = 72 -> 72*45000 = 3.240.000
  const k30 = 0.5 * (22 / 7) * 28 + 28;
  assert.equal(k30 * 45000, 3240000);
  assert.ok(QUESTIONS[29].options[QUESTIONS[29].correctIndex].includes('3.240.000'));

  // Q35: bola d=21 -> r=10.5 -> L=1386, V=4851
  assert.equal((4 * 22 * 21 * 21) / (7 * 4), 1386);
  assert.equal((4 * 22 * 21 * 21 * 21) / (3 * 7 * 8), 4851);
  assert.ok(QUESTIONS[34].options[QUESTIONS[34].correctIndex].includes('1.386'));
  assert.ok(QUESTIONS[34].options[QUESTIONS[34].correctIndex].includes('4.851'));

  // Q41: 3x+2y=53000, 2x+3y=52000 -> x=11000, y=10000 -> 100000 - (4*11000+5*10000) = 6000
  assert.equal(3 * 11000 + 2 * 10000, 53000);
  assert.equal(2 * 11000 + 3 * 10000, 52000);
  assert.equal(100000 - (4 * 11000 + 5 * 10000), 6000);
  assert.ok(QUESTIONS[40].options[QUESTIONS[40].correctIndex].includes('6.000'));

  // Q48: 5x+2y=26, 3x-4y=26 -> x=6, y=-2 -> x*y=-12
  assert.equal(5 * 6 + 2 * -2, 26);
  assert.equal(3 * 6 - 4 * -2, 26);
  assert.equal(6 * -2, -12);
  assert.ok(QUESTIONS[47].options[QUESTIONS[47].correctIndex].includes('-12'));

  // Q50: 20a+b=1300000, 35a+b=1900000 -> a=40000, b=500000 -> (2100000-500000)/40000 = 40
  assert.equal(20 * 40000 + 500000, 1300000);
  assert.equal(35 * 40000 + 500000, 1900000);
  assert.equal((2100000 - 500000) / 40000, 40);
  assert.ok(QUESTIONS[49].options[QUESTIONS[49].correctIndex].includes('40 kaos'));
});
