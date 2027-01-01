import test from 'node:test';
import assert from 'node:assert/strict';
import {
  EXAM_TIPS, TIPS_SECTION_ORDER, VIDEO_TIPS_SOURCE, getExamTips, getPreExamTips, videoTimeUrl,
} from '../src/data/examTips.js';

const EXPECTED_PARTS = {
  listening: ['1', '2', '3', '4'],
  reading: ['1', '2', '3'],
  writing: ['1', '2'],
  speaking: ['1', '2', '3'],
  vocabulary: ['1', '2', '3'],
};
const KINDS = new Set(['strategy', 'trap', 'timing', 'language', 'structure', 'checklist', 'mindset']);
const SOURCES = new Set(['video', 'guide', 'applied', 'exam-essentials']);

const allDecks = () => {
  const decks = [];
  for (const section of TIPS_SECTION_ORDER) {
    const sec = EXAM_TIPS[section];
    decks.push({ name: `${section}:overview`, deck: sec.overview });
    for (const [partKey, part] of Object.entries(sec.parts)) {
      decks.push({ name: `${section}:${partKey}`, deck: part });
    }
  }
  return decks;
};

test('sticky notes exist for every section and every part, with no flashcard decks left', () => {
  assert.deepEqual(TIPS_SECTION_ORDER, ['listening', 'reading', 'writing', 'speaking', 'vocabulary']);
  assert.equal(VIDEO_TIPS_SOURCE.videoId, 'xGtKdsVxV8A');
  for (const section of TIPS_SECTION_ORDER) {
    const sec = EXAM_TIPS[section];
    const vocab = section === 'vocabulary';
    assert.ok(sec, `missing ${section}`);
    assert.ok(sec.overview.notes.length >= 6, `${section} overview needs notes`);
    assert.equal('cards' in sec.overview, false, `${section} overview should not contain cards`);
    assert.deepEqual(Object.keys(sec.parts).sort(), [...EXPECTED_PARTS[section]].sort());
    for (const partKey of EXPECTED_PARTS[section]) {
      const part = sec.parts[partKey];
      assert.ok(part.label, `${section} part ${partKey} label`);
      assert.ok(part.notes.length >= (vocab ? 3 : 6), `${section} part ${partKey} needs notes`);
      assert.equal('cards' in part, false, `${section} part ${partKey} should not contain cards`);
    }
  }
});

test('sticky note ids are unique and fields are valid', () => {
  const ids = new Set();
  for (const { name, deck } of allDecks()) {
    for (const note of deck.notes) {
      assert.ok(note.id && !ids.has(note.id), `duplicate/missing id ${note.id} in ${name}`);
      ids.add(note.id);
      assert.ok(note.title.trim().length > 0, `note title ${note.id}`);
      assert.ok(note.text.trim().length > 0, `note text ${note.id}`);
      assert.ok(KINDS.has(note.kind), `note kind ${note.id}: ${note.kind}`);
      assert.ok(SOURCES.has(note.source), `note source ${note.id}: ${note.source}`);
    }
  }
  assert.ok(ids.size >= 280, `expected a comprehensive notes deck, got ${ids.size}`);
});

test('preparation guide sticky notes are present across every section with valid slide references', () => {
  for (const section of TIPS_SECTION_ORDER) {
    const sec = EXAM_TIPS[section];
    const guideNotes = sec.overview.notes.filter((n) => n.source === 'guide');
    assert.ok(guideNotes.length > 0, `${section} is missing preparation-guide items`);
    for (const deck of [sec.overview, ...Object.values(sec.parts)]) {
      for (const note of deck.notes) {
        if (note.source === 'guide') {
          assert.match(note.ref, /^Guide · Slide \d+$/, `guide ref ${note.id}: ${note.ref}`);
          const slide = Number(note.ref.replace('Guide · Slide ', ''));
          assert.ok(slide >= 3 && slide <= 237, `guide slide out of range ${note.id}: ${slide}`);
        }
      }
    }
  }
  const totalGuideNotes = allDecks().reduce(
    (sum, { deck }) => sum + deck.notes.filter((n) => n.source === 'guide').length,
    0,
  );
  assert.ok(totalGuideNotes >= 110, `expected comprehensive guide coverage, got ${totalGuideNotes}`);
});

test('video timestamps referenced by notes exist within the video length', () => {
  const maxSeconds = 11 * 3600 + 24 * 60 + 26; // video length 11:24:26
  for (const { name, deck } of allDecks()) {
    for (const note of deck.notes) {
      const match = String(note.ref || '').match(/(\d\d):(\d\d):(\d\d)/);
      if (match) {
        const seconds = Number(match[1]) * 3600 + Number(match[2]) * 60 + Number(match[3]);
        assert.ok(seconds <= maxSeconds, `ref out of range ${note.id} (${name}): ${note.ref}`);
        const url = videoTimeUrl(note.ref);
        assert.ok(url.startsWith('https://youtu.be/xGtKdsVxV8A?t='), `videoTimeUrl ${note.id}`);
      }
      if (note.source === 'exam-essentials') {
        assert.ok(note.ref === '' || !/\d\d:\d\d:\d\d/.test(note.ref), `exam-essentials must not cite a video timestamp: ${note.id}`);
      }
    }
  }
});

test('Writing Task 1 is marked as exam essentials, not attributed to the video or guide', () => {
  const task1 = EXAM_TIPS.writing.parts['1'];
  const task2 = EXAM_TIPS.writing.parts['2'];
  assert.equal(task1.coverage, 'exam-essentials');
  for (const note of task1.notes) {
    assert.equal(note.source, 'exam-essentials', `${note.id} should be exam-essentials`);
  }
  assert.equal(task2.coverage, 'mixed');
  assert.ok(task2.notes.some((n) => n.source === 'video'), 'Task 2 should retain video notes');
  assert.ok(task2.notes.some((n) => n.source === 'guide'), 'Task 2 should include guide notes');
});

test('pre-exam helpers return section overview and the requested part', () => {
  const writePart1 = getPreExamTips('writing', 1);
  assert.equal(writePart1.partKey, '1');
  assert.equal(writePart1.part.label, 'Task 1');
  assert.ok(writePart1.overview.notes.length > 0);

  const listenFull = getPreExamTips('listening', null);
  assert.equal(listenFull.part, null);
  assert.equal(Object.keys(listenFull.sec.parts).length, 4);

  assert.equal(getExamTips('unknown'), null);
  assert.equal(getPreExamTips('unknown', 1), null);
});
