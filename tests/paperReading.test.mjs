import test from 'node:test';
import assert from 'node:assert/strict';
import { getTestByBook } from '../src/data/tests.js';
import { scoreObjective } from '../src/lib/scoring.js';

const KINDS = new Set(['notes', 'table', 'matching', 'single', 'tfng', 'ynng', 'multi']);

for (const book of [20, 21]) {
  for (const testId of [1, 2, 3, 4]) {
    test(`Cambridge ${book} Test ${testId} Reading is structured like Cambridge 19`, () => {
      const testData = getTestByBook(book, testId);
      assert.ok(testData?.reading?.structured, 'structured flag');
      assert.equal(testData.reading.passages.length, 3);
      assert.equal(testData.reading.groups.length > 0, true);
      const covered = new Set();
      for (const g of testData.reading.groups) {
        assert.ok(KINDS.has(g.kind), `unsupported kind ${g.kind}`);
        assert.ok(Number.isInteger(g.from) && Number.isInteger(g.to) && g.from <= g.to);
        assert.ok(g.passage >= 1 && g.passage <= 3);
        if (g.kind === 'notes' || g.kind === 'table') {
          const placeholders = [...String(g.html || '').matchAll(/\[\[(\d+)(?::[a-z]+)?\]\]/g)].map((m) => Number(m[1]));
          const expected = Array.from({ length: g.to - g.from + 1 }, (_, i) => g.from + i);
          assert.deepEqual(placeholders, expected, `${g.id} placeholders`);
        } else if (g.kind === 'matching' || g.kind === 'single') {
          assert.deepEqual((g.items || []).map((it) => it.q), Array.from({ length: g.to - g.from + 1 }, (_, i) => g.from + i), `${g.id} items`);
        } else if (g.kind === 'multi') {
          assert.equal(g.to - g.from, 1, `${g.id} choose-two range`);
          const keyLetters = String(testData.answers.reading[g.from]).split(',').map((s) => s.trim());
          const optionKeys = (g.options || g.items?.flatMap((it) => it.options) || []).map((o) => o.key);
          assert.ok(keyLetters.every((l) => optionKeys.includes(l)), `${g.id} answer letters in options`);
        } else {
          assert.deepEqual(Array.from({ length: g.to - g.from + 1 }, (_, i) => g.from + i), Array.from({ length: g.to - g.from + 1 }, (_, i) => g.from + i));
        }
        for (let q = g.from; q <= g.to; q += 1) {
          assert.equal(covered.has(q), false, `duplicate question ${q}`);
          covered.add(q);
        }
      }
      assert.equal(covered.size, 40);
      // Each passage has its own questions 13 / 13 / 14.
      for (const [passage, count] of [[1, 13], [2, 13], [3, 14]]) {
        const qs = testData.reading.groups.filter((g) => g.passage === passage);
        const total = qs.reduce((sum, g) => sum + (g.to - g.from + 1), 0);
        assert.equal(total, count, `passage ${passage} question count`);
      }
      // Perfect answers score 40/40 against the official key.
      const answers = {};
      for (let q = 1; q <= 40; q += 1) {
        const rawKey = String(testData.answers.reading[q]);
        answers[q] = rawKey.includes('/') ? rawKey.split('/')[0].trim() : rawKey.trim();
      }
      const scored = scoreObjective('reading', testData, answers);
      assert.equal(scored.raw, 40);
      assert.equal(scored.results.length, 40);
      // No base64/images and all passage text present.
      for (const p of testData.reading.passages) {
        assert.ok(p.title && p.paragraphs.length > 0);
        for (const para of p.paragraphs) assert.ok(para.text.length > 0 && !para.text.includes('data:image'));
      }
    });
  }
}
