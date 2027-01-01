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

test('every section and every part has sticky notes and flashcards', () => {
  assert.deepEqual(TIPS_SECTION_ORDER, ['listening', 'reading', 'writing', 'speaking', 'vocabulary']);
  assert.equal(VIDEO_TIPS_SOURCE.videoId, 'xGtKdsVxV8A');
  for (const section of TIPS_SECTION_ORDER) {
    const sec = EXAM_TIPS[section];
    const vocab = section === 'vocabulary';
    assert.ok(sec, `missing ${section}`);
    assert.ok(sec.overview.notes.length >= 6, `${section} overview needs notes`);
    assert.ok(sec.overview.cards.length >= (vocab ? 6 : 8), `${section} overview needs cards`);
    assert.deepEqual(Object.keys(sec.parts).sort(), [...EXPECTED_PARTS[section]].sort());
    for (const partKey of EXPECTED_PARTS[section]) {
      const part = sec.parts[partKey];
      assert.ok(part.label, `${section} part ${partKey} label`);
      assert.ok(part.notes.length >= (vocab ? 3 : 6), `${section} part ${partKey} needs notes`);
      assert.ok(part.cards.length >= (vocab ? 4 : 8), `${section} part ${partKey} needs cards`);
    }
  }
});

test('preparation guide sticky notes are present across every section', () => {
  for (const section of TIPS_SECTION_ORDER) {
    const sec = EXAM_TIPS[section];
    const guideNotes = sec.overview.notes.filter((n) => n.source === 'guide');
    const guideCards = sec.overview.cards.filter((c) => c.source === 'guide');
    assert.ok(guideNotes.length + guideCards.length > 0, `${section} is missing preparation-guide items`);
    const all = [sec.overview, ...Object.values(sec.parts)];
    for (const deck of all) {
      for (const item of [...deck.notes, ...deck.cards]) {
        if (item.source === 'guide') {
          assert.match(item.ref, /^Guide · Slide \d+$/, `guide ref ${item.id}: ${item.ref}`);
          const slide = Number(item.ref.replace('Guide · Slide ', ''));
          assert.ok(slide >= 3 && slide <= 237, `guide slide out of range ${item.id}: ${slide}`);
        }
      }
    }
  }
  const totalGuideItems = allDecks().reduce((sum, { deck }) => sum + [...deck.notes, ...deck.cards].filter((x) => x.source === 'guide').length, 0);
  assert.ok(totalGuideItems > 150, `expected comprehensive guide coverage, got ${totalGuideItems}`);
});

test('flashcard and note ids are unique, well-formed and sources/kinds are valid', () => {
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
    for (const card of deck.cards) {
      assert.ok(card.id && !ids.has(card.id), `duplicate/missing id ${card.id} in ${name}`);
      ids.add(card.id);
      assert.ok(card.front.trim().length > 0, `card front ${card.id}`);
      assert.ok(card.back.trim().length > 0, `card back ${card.id}`);
      assert.ok(KINDS.has(card.kind), `card kind ${card.id}: ${card.kind}`);
      assert.ok(SOURCES.has(card.source), `card source ${card.id}: ${card.source}`);
    }
  }
  assert.ok(ids.size > 500, 'expected a comprehensive deck');
});

test('video timestamps referenced by cards/notes exist within the video length', () => {
  const maxSeconds = 11 * 3600 + 24 * 60 + 26; // video length 11:24:26
  for (const { name, deck } of allDecks()) {
    for (const item of [...deck.notes, ...deck.cards]) {
      const match = String(item.ref || '').match(/(\d\d):(\d\d):(\d\d)/);
      if (match) {
        const seconds = Number(match[1]) * 3600 + Number(match[2]) * 60 + Number(match[3]);
        assert.ok(seconds <= maxSeconds, `ref out of range ${item.id} (${name}): ${item.ref}`);
        const url = videoTimeUrl(item.ref);
        assert.ok(url.startsWith('https://youtu.be/xGtKdsVxV8A?t='), `videoTimeUrl ${item.id}`);
      }
      if (item.source === 'exam-essentials') {
        assert.ok(item.ref === '' || !/\d\d:\d\d:\d\d/.test(item.ref), `exam-essentials must not cite a video timestamp: ${item.id}`);
      }
    }
  }
});

test('Writing Task 1 is clearly marked as exam essentials, not attributed to the video', () => {
  const task1 = EXAM_TIPS.writing.parts['1'];
  assert.equal(task1.coverage, 'exam-essentials');
  for (const item of [...task1.notes, ...task1.cards]) {
    assert.equal(item.source, 'exam-essentials', `${item.id} should be exam-essentials`);
  }
  assert.equal(EXAM_TIPS.writing.parts['2'].coverage, 'mixed');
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
