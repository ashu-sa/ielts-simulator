import test from 'node:test';
import assert from 'node:assert/strict';
import { getAllTests, SECTION_ORDER } from '../src/data/tests.js';
import { WRITING } from '../src/data/writing.js';
import { acceptedVariants, countAnsweredInGroups, getMultiCorrect, isCorrectAnswer, scoreObjective } from '../src/lib/scoring.js';
import { partBandEquivalent, rawToBand, overallBand, roundHalf } from '../src/lib/band.js';
import { evaluateWritingTest, countWords } from '../src/lib/writingEval.js';

test('every objective test covers questions 1-40 exactly once with a key', () => {
  for (const t of getAllTests()) {
    for (const section of ['listening', 'reading']) {
      const groups = section === 'listening'
        ? t.listening.parts.flatMap((p) => p.groups)
        : t.reading.groups;
      const covered = [];
      for (const g of groups) for (let q = g.from; q <= g.to; q += 1) covered.push(q);
      covered.sort((a, b) => a - b);
      assert.deepEqual(covered, Array.from({ length: 40 }, (_, i) => i + 1), `T${t.id} ${section} coverage`);
      for (let q = 1; q <= 40; q += 1) assert.ok(t.answers[section][q], `T${t.id} ${section} key ${q}`);
    }
  }
});

test('all-correct official answers score 40/40 in every objective section', () => {
  for (const t of getAllTests()) {
    for (const section of ['listening', 'reading']) {
      const groups = section === 'listening'
        ? t.listening.parts.flatMap((p) => p.groups)
        : t.reading.groups;
      const answers = {};
      for (const g of groups) {
        if (g.kind === 'multi') {
          answers[g.from] = getMultiCorrect(t.answers[section][g.from]).join(',');
        } else {
          for (let q = g.from; q <= g.to; q += 1) {
            answers[q] = acceptedVariants(t.answers[section][q])[0];
          }
        }
      }
      const scored = scoreObjective(section, t, answers);
      assert.equal(scored.raw, 40, `T${t.id} ${section}`);
    }
  }
});

test('gap answers are case-insensitive and accept official alternatives', () => {
  assert.ok(isCorrectAnswer('notes', '69 / sixty-nine', 'Sixty-Nine'));
  assert.ok(isCorrectAnswer('notes', '4.95', '4.95'));
  assert.ok(isCorrectAnswer('notes', '11 / eleven (am)', '11 am'));
  assert.ok(isCorrectAnswer('notes', '11 / eleven (am)', 'eleven'));
  assert.ok(isCorrectAnswer('notes', 'railway(s)', 'railways'));
  assert.ok(isCorrectAnswer('notes', 'railway(s)', 'railway'));
  assert.ok(isCorrectAnswer('notes', '3.30 / three thirty / ½ / half 3 / three', '3:30 pm'));
  assert.ok(isCorrectAnswer('notes', 'harbour / harbor', 'HARBOR'));
  assert.ok(isCorrectAnswer('notes', 'fertilisers / fertilizers', 'fertilizers'));
  assert.ok(!isCorrectAnswer('notes', 'stream', 'steam'));
  assert.ok(!isCorrectAnswer('notes', 'walls', 'wall'));
});

test('two-letter questions accept either order and give partial credit', () => {
  const t = getAllTests()[0];
  const groups = t.listening.parts.flatMap((p) => p.groups);
  const full = scoreObjective('listening', t, { 21: 'D,B' });
  assert.equal(full.results.find((r) => r.q === 21).correct, true);
  assert.equal(full.results.find((r) => r.q === 22).correct, true);
  const partial = scoreObjective('listening', t, { 21: 'D,A' });
  assert.equal(partial.results.find((r) => r.q === 21).correct, true);
  assert.equal(partial.results.find((r) => r.q === 22).correct, false);
  assert.equal(partial.raw, 1);
  assert.ok(groups.some((g) => g.kind === 'multi'));
});

test('band conversion and overall rounding follow IELTS conventions', () => {
  assert.equal(rawToBand('listening', 39), 9.0);
  assert.equal(rawToBand('listening', 30), 7.0);
  assert.equal(rawToBand('listening', 23), 6.0);
  assert.equal(rawToBand('reading', 30), 7.0);
  assert.equal(rawToBand('reading', 27), 6.5);
  assert.equal(rawToBand('reading', 0), 0);
  assert.equal(roundHalf(6.25), 6.5);
  assert.equal(roundHalf(6.75), 7.0);
  assert.equal(overallBand({ l: 7, r: 7.5, w: 6, s: 6.5 }), 7.0);
  assert.equal(overallBand({ l: 6.5, r: 6.5, w: 5.5, s: 6.0 }), 6.0);
});

test('single-part scores scale to a 40-question band equivalent', () => {
  assert.equal(partBandEquivalent('listening', 10, 10), 9.0);
  assert.equal(partBandEquivalent('listening', 8, 10), rawToBand('listening', 32));
  assert.equal(partBandEquivalent('reading', 11, 13), rawToBand('reading', Math.round((11 / 13) * 40)));
  assert.equal(partBandEquivalent('reading', 13, 13), 9.0);
  assert.equal(partBandEquivalent('reading', 0, 14), 0);
});

test('part answer counting and scoring only count the questions in that part', () => {
  const t = getAllTests()[0];
  const groups = t.reading.groups.filter((g) => g.passage === 2);
  const answers = { 14: 'D', 20: 'B,D', 24: 'grain' };
  assert.equal(countAnsweredInGroups(groups, answers), 4);
  const scored = scoreObjective('reading', t, answers);
  const results = scored.results.filter((r) => r.q >= 14 && r.q <= 26);
  assert.equal(results.length, 13);
  // D is correct for Q14; B,D earns both marks for Q20&21; grain is correct for Q24.
  assert.equal(results.filter((r) => r.correct).length, 4);
});

test('writing evaluation penalises empty and under-length answers and reads sample answers', () => {
  const t = getAllTests()[0];
  const empty = evaluateWritingTest(t, { 1: '', 2: '' });
  assert.equal(empty.band, 0);
  const short = evaluateWritingTest(t, { 1: 'The chart shows some data.', 2: 'I agree with this statement.' });
  assert.ok(short.band <= 2.5);
  assert.equal(countWords('one two three four'), 4);
  assert.ok(WRITING[1].tasks[0].sample.text.split(/\s+/).length >= 150);
  assert.ok(WRITING[1].tasks[1].sample.text.split(/\s+/).length >= 250);
  const sampleEval = evaluateWritingTest(t, { 1: WRITING[1].tasks[0].sample.text, 2: WRITING[1].tasks[1].sample.text });
  assert.ok(sampleEval.band >= 5.5 && sampleEval.band <= 7.5);
  assert.equal(sampleEval.tasks[1].underLength, false);
  assert.equal(sampleEval.tasks[2].underLength, false);
});

test('all tests expose four sections and the expected timing metadata', () => {
  const tests = getAllTests();
  assert.equal(tests.length, 4);
  for (const t of tests) {
    assert.deepEqual(SECTION_ORDER, ['listening', 'reading', 'writing', 'speaking']);
    assert.equal(t.listening.parts.length, 4);
    assert.equal(t.reading.passages.length, 3);
    assert.equal(t.writing.tasks.length, 2);
    assert.equal(t.speaking.parts.length, 3);
    assert.ok(t.listening.durationSec > 1500 && t.listening.durationSec < 2200);
    assert.equal(t.reading.durationSec, 3600);
    assert.equal(t.writing.durationSec, 3600);
  }
});

import { getTestByBook, BOOK_IDS } from '../src/data/tests.js';
import { buildPaperItems, scorePaper, countPaperAnswered } from '../src/lib/paperScoring.js';

test('Cambridge 20 & 21 keys cover 1-40 and all-correct answers score 40/40', () => {
  for (const book of [20, 21]) {
    for (const tid of [1, 2, 3, 4]) {
      const t = getTestByBook(book, tid);
      assert.ok(t, `book ${book} test ${tid}`);
      assert.equal(t.mode, 'paper');
      if (book === 20) assert.deepEqual(t.availableSections, ['listening', 'reading']);
      else assert.deepEqual(t.availableSections, ['listening', 'reading', 'writing', 'speaking']);
      for (const section of ['listening', 'reading']) {
        for (let q = 1; q <= 40; q += 1) assert.ok(t.answers[section][q], `C${book} T${tid} ${section} q${q}`);
        const answers = {};
        for (const item of buildPaperItems(t, section, 1, 40)) {
          answers[item.from] = item.kind === 'multi' ? item.correctSet.join(',') : item.kind === 'gap' ? acceptedVariants(item.key)[0] : item.key;
        }
        const r = scorePaper(t, section, answers, 1, 40);
        assert.equal(r.raw, 40, `C${book} T${tid} ${section}`);
        assert.equal(r.total, 40);
        assert.equal(countPaperAnswered(t, section, answers, 1, 40), 40);
      }
    }
  }
});

test('paper scoring handles part ranges, TFNG/YNNG and two-letter either order', () => {
  const t = getTestByBook(20, 1);
  assert.equal(scorePaper(t, 'listening', { 1: 'fish', 2: 'roof' }, 1, 10).raw, 2);
  // Q17-18 are A,E in either order
  const either = scorePaper(t, 'listening', { 17: 'E,A' }, 11, 20);
  assert.equal(either.raw, 2);
  const partial = scorePaper(t, 'listening', { 17: 'E,C' }, 11, 20);
  assert.equal(partial.raw, 1);
  // Reading Test 1 q4 is NOT GIVEN
  const r = scorePaper(t, 'reading', { 4: 'NOT GIVEN' }, 1, 13);
  assert.equal(r.raw, 1);
  assert.ok(getTestByBook(21, 1).writing.tasks.every((task) => task.samplePages.length > 0));
  assert.ok(BOOK_IDS.includes(20));
});
