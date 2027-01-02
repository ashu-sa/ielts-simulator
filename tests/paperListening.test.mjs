import test from 'node:test';
import assert from 'node:assert/strict';
import { getTestByBook } from '../src/data/tests.js';
import { scoreObjective, getPartBreakdown } from '../src/lib/scoring.js';
import { PAPER_LISTENING, getPaperListeningParts } from '../src/data/paperListening.js';

const realistic = (key) => String(key)
  .split('/')[0]
  .replace(/\([^)]*\)/g, ' ')
  .replace(/\s+/g, ' ')
  .trim();

const range = (g) => Array.from({ length: g.to - g.from + 1 }, (_, i) => g.from + i);

test('Cambridge 20 and 21 Listening are structured into 4 parts × 10 questions per test', () => {
  for (const book of [20, 21]) {
    assert.ok(PAPER_LISTENING[book]);
    assert.equal(Object.keys(PAPER_LISTENING[book]).length, 4);
    const parts = getPaperListeningParts(book, 1);
    assert.equal(parts.length, 4);
    parts.forEach((part) => assert.equal(part.groups.reduce((n, g) => n + (g.to - g.from + 1), 0), 10));
  }
  assert.equal(getPaperListeningParts(19, 1), null);
});

for (const book of [20, 21]) {
for (const testId of [1, 2, 3, 4]) {
  test(`Cambridge ${book} Test ${testId} Listening question forms render every question exactly once`, () => {
    const testData = getTestByBook(book, testId);
    assert.ok(testData?.listening?.structured, 'structured flag');
    assert.equal(testData.listening.parts.length, 4);
    assert.equal(testData.listening.durations.length, 4);
    assert.ok(testData.listening.pageFiles.length > 0, 'original paper pages kept');
    assert.equal(typeof testData.listening.audioUrl, 'function');

    const covered = new Map();
    testData.listening.parts.forEach((part, pi) => {
      const qs = part.groups.flatMap(range);
      assert.equal(qs[0], pi * 10 + 1, `part ${pi + 1} first question`);
      assert.equal(qs[qs.length - 1], pi * 10 + 10, `part ${pi + 1} last question`);
      assert.ok(part.context && part.label);
      for (const g of part.groups) {
        assert.ok(g.id && g.title && g.instructions.length);
        assert.ok(['notes', 'table', 'matching', 'single', 'multi'].includes(g.kind), `kind ${g.kind}`);
        assert.ok(g.passage === undefined);
        for (const q of range(g)) {
          assert.equal(covered.has(q), false, `duplicate question ${q}`);
          covered.set(q, g.id);
        }
        if (g.kind === 'notes' || g.kind === 'table') {
          const ph = [...String(g.html || '').matchAll(/\[\[(\d+)(?::[a-z]+)?\]\]/g)].map((m) => Number(m[1]));
          assert.deepEqual(ph, range(g), `${g.id} placeholders`);
        }
        if (g.kind === 'matching') {
          const boxKeys = (g.box?.options || []).map((o) => o.key);
          assert.ok(boxKeys.length >= 3, `${g.id} box options`);
          if (g.flow) {
            const ph = [...String(g.html || '').matchAll(/\[\[(\d+)\]\]/g)].map((m) => Number(m[1]));
            assert.deepEqual(ph, range(g), `${g.id} flow placeholders`);
          } else {
            assert.deepEqual((g.items || []).map((i) => i.q), range(g), `${g.id} items`);
          }
          for (const q of range(g)) {
            const key = String(testData.answers.listening[q]).trim();
            assert.ok(boxKeys.includes(key), `${g.id} q${q} key ${key} in box`);
          }
        }
        if (g.kind === 'single') {
          assert.deepEqual((g.items || []).map((i) => i.q), range(g), `${g.id} items`);
          for (const item of g.items) {
            const key = String(testData.answers.listening[item.q]).trim();
            assert.ok(item.options.some((o) => o.key === key), `q${item.q} key ${key} in options`);
          }
        }
        if (g.kind === 'multi') {
          assert.equal(g.to - g.from, 1, `${g.id} is a TWO-letter group`);
          const letters = String(testData.answers.listening[g.from]).split(',').map((s) => s.trim());
          const keys = g.options.map((o) => o.key);
          assert.ok(letters.every((l) => keys.includes(l)), `${g.id} answer letters`);
          assert.ok(g.prompt);
        }
      }
    });
    assert.equal(covered.size, 40);

    // A candidate answering every question correctly scores 40/40 with 10 per part.
    const answers = {};
    for (let q = 1; q <= 40; q += 1) answers[q] = realistic(testData.answers.listening[q]);
    const scored = scoreObjective('listening', testData, answers);
    assert.equal(scored.raw, 40);
    assert.equal(scored.results.length, 40);
    const breakdown = getPartBreakdown('listening', testData, answers);
    assert.deepEqual(breakdown.map((p) => p.raw), [10, 10, 10, 10]);
    assert.deepEqual(breakdown.map((p) => p.label), ['Part 1', 'Part 2', 'Part 3', 'Part 4']);
  });
}
}

test('Cambridge 19 Listening data is untouched by the paper-listening module', () => {
  const c19 = getTestByBook(19, 1);
  assert.equal(c19.listening.structured, undefined);
  assert.equal(c19.listening.parts.length, 4);
  assert.equal(c19.listening.parts[0].groups[0].id, 't1l-p1-g1');
  assert.equal(typeof c19.listening.audioUrl, 'undefined');
});

test('Cambridge 20 Listening keeps its original page images and audio', () => {
  const c20 = getTestByBook(20, 1);
  assert.equal(c20.listening.structured, true);
  assert.ok(c20.listening.pageFiles.length > 0);
  assert.equal(typeof c20.listening.audioUrl, 'function');
  assert.match(c20.listening.audioUrl(1), /audio\/c20\/t1-part1\.m4a/);
});

test('Cambridge 20 Reading is structured like Cambridge 19', () => {
  for (const testId of [1, 2, 3, 4]) {
    const t = getTestByBook(20, testId);
    assert.equal(t.reading.structured, true);
    assert.equal(t.reading.passages.length, 3);
    assert.equal(t.reading.groups.reduce((n, g) => n + (g.to - g.from + 1), 0), 40);
  }
});
