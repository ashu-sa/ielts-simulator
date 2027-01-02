import test from 'node:test';
import assert from 'node:assert/strict';
import { SPEAKING } from '../src/data/speaking.js';
import { PAPER_BOOKS } from '../src/data/paperBooks.js';
import { SPEAKING_WARM_UP, buildSpeakingPrompts, speakingStageForPart } from '../src/lib/speakingPrompts.js';

const c19 = (testId) => SPEAKING[testId].parts;
const c21 = (testId) => PAPER_BOOKS[21].books[testId].speaking.parts;

test('Part 1 simulation starts with the examiner warm-up then the book topic questions', () => {
  for (const parts of [c19(1), c21(2)]) {
    const queue = buildSpeakingPrompts(parts, 'part1');
    assert.ok(queue.length > SPEAKING_WARM_UP.length);
    assert.deepEqual(queue.slice(0, SPEAKING_WARM_UP.length).map((p) => p.text), SPEAKING_WARM_UP);
    const bookQuestions = parts[0].topics.flatMap((t) => t.questions);
    for (const q of bookQuestions) {
      assert.ok(queue.some((p) => p.text === q), `missing book question: ${q}`);
    }
    // Each topic gets an examiner lead-in line before its first question.
    assert.ok(queue.some((p) => p.lead && p.text.startsWith('Let’s talk about')));
    assert.ok(queue.every((p) => p.part === 1));
    const ids = queue.map((p) => p.id);
    assert.equal(new Set(ids).size, ids.length, 'prompt ids unique');
  }
});

test('Part 3 simulation has an examiner transition, topic lead-ins and every discussion question', () => {
  const parts = c19(3);
  const queue = buildSpeakingPrompts(parts, 'part3');
  assert.equal(queue[0].id, 'p3-intro');
  assert.match(queue[0].text, /more general questions/);
  const bookQuestions = parts[2].topics.flatMap((t) => t.questions);
  for (const q of bookQuestions) assert.ok(queue.some((p) => p.text === q));
  assert.ok(queue.some((p) => p.lead && p.text.startsWith('Let’s consider')));
  assert.ok(queue.every((p) => p.part === 3));
});

test('Part 2 cue prompt reads the cue card, bullets and final prompt', () => {
  const parts = c21(1);
  const cue = parts[1];
  const queue = buildSpeakingPrompts(parts, 'part2-prep');
  assert.equal(queue.length, 1);
  assert.equal(queue[0].part, 2);
  for (const bullet of cue.bullets) assert.ok(queue[0].text.includes(bullet));
  assert.ok(queue[0].text.includes(cue.cueTitle));
  assert.ok(queue[0].text.includes(cue.finalPrompt));
  assert.match(queue[0].text, /one minute/);
});

test('Part practice maps to the right simulation stage and never mixes parts', () => {
  assert.equal(speakingStageForPart(1), 'part1');
  assert.equal(speakingStageForPart(2), 'part2-prep');
  assert.equal(speakingStageForPart(3), 'part3');
  const parts = c19(2);
  const p1 = buildSpeakingPrompts(parts, 'part1');
  const p3 = buildSpeakingPrompts(parts, 'part3');
  assert.ok(p1.every((p) => p.part === 1));
  assert.ok(p3.every((p) => p.part === 3));
  assert.equal(buildSpeakingPrompts(parts, 'unknown-stage').length, 0);
});
