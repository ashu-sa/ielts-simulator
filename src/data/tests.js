import { LISTENING, LISTENING_DURATIONS } from './listening.js';
import { READING } from './reading.js';
import { WRITING } from './writing.js';
import { SPEAKING } from './speaking.js';
import { ANSWER_KEYS } from './answers.js';
import { PAPER_BOOKS } from './paperBooks.js';
import { PAPER_READING_PASSAGES } from './paperReadingPassages.js';
import { PAPER_READING_QUESTIONS } from './paperReadingQuestions.js';
import { PAPER_LISTENING } from './paperListening.js';

export { ANSWER_KEYS };

export const BOOK_IDS = [19, 20, 21];
export const DEFAULT_BOOK = 19;
const BOOK_KEY = 'ielts19.book.v1';

export function getSelectedBook() {
  try {
    const n = Number(localStorage.getItem(BOOK_KEY));
    return BOOK_IDS.includes(n) ? n : DEFAULT_BOOK;
  } catch {
    return DEFAULT_BOOK;
  }
}

export function saveSelectedBook(book) {
  try {
    localStorage.setItem(BOOK_KEY, String(BOOK_IDS.includes(Number(book)) ? Number(book) : DEFAULT_BOOK));
  } catch {
    // ignore
  }
}

export const BOOK_META = {
  19: {
    id: 19, label: 'Cambridge 19', short: 'C19', edition: 'Cambridge IELTS 19 Academic',
    note: 'All four skills, official answer keys and sample Writing answers from Cambridge IELTS 19 Academic.',
    paper: false, writingAvailable: true,
  },
  20: {
    id: 20, label: 'Cambridge 20', short: 'C20', edition: 'Cambridge IELTS 20 Academic',
    note: PAPER_BOOKS[20].note, paper: true, writingAvailable: false,
    answerKeyPages: PAPER_BOOKS[20].answerKeyPages, writingSamplePages: [],
    speakingBank: null,
  },
  21: {
    id: 21, label: 'Cambridge 21', short: 'C21', edition: 'Cambridge IELTS 21 Academic',
    note: PAPER_BOOKS[21].note, paper: true, writingAvailable: true,
    answerKeyPages: PAPER_BOOKS[21].answerKeyPages, writingSamplePages: PAPER_BOOKS[21].writingSamplePages,
    speakingBank: PAPER_BOOKS[21].speakingBank, writingTasks: PAPER_BOOKS[21].writingTasks,
  },
};

export function getBookInfo(book) {
  return BOOK_META[Number(book)] || BOOK_META[DEFAULT_BOOK];
}

export function getTestMetaList(book) {
  const b = Number(book);
  if (b === 19) return TEST_META;
  return PAPER_BOOKS[b]?.meta || [];
}

export const TEST_META = [
  { id: 1, label: 'Test 1', theme: 'Everyday life & society', blurb: 'Country parks, prehistoric Ireland and the information age.', accent: '#d7f06a', topics: ['Hinchingbrooke Country Park', 'Céide Fields', 'Misinformation'] },
  { id: 2, label: 'Test 2', theme: 'Change & performance', blurb: 'Music lessons, the Industrial Revolution and the psychology of sport.', accent: '#ffb36b', topics: ['Guitar Group', 'Industrial Revolution', 'Athletes and stress'] },
  { id: 3, label: 'Test 3', theme: 'Science & connection', blurb: 'Local food, wetlands, microplastics and the future of translation.', accent: '#87d8ff', topics: ['Local food shops', 'Wetlands', 'Speech translation'] },
  { id: 4, label: 'Test 4', theme: 'Nature & human nature', blurb: 'Tree planting, climate and butterflies, deep-sea mining and cooperation.', accent: '#e7a7ff', topics: ['Tree planting', 'Butterflies', 'The Unselfish Gene'] },
];

export const SECTION_META = {
  listening: { label: 'Listening', durationLabel: '≈ 30 min + 2 min review', questions: 40, short: '4 recordings, played once' },
  reading: { label: 'Reading', durationLabel: '60 minutes', questions: 40, short: '3 passages, 40 questions' },
  writing: { label: 'Writing', durationLabel: '60 minutes', questions: 2, short: 'Task 1 + Task 2' },
  speaking: { label: 'Speaking', durationLabel: '11–14 minutes', questions: 3, short: '3 parts with recording' },
};

export const SECTION_ORDER = ['listening', 'reading', 'writing', 'speaking'];

export function getTest(id) {
  const tid = Number(id);
  const meta = TEST_META.find((t) => t.id === tid);
  if (!meta) return null;
  const lDur = LISTENING_DURATIONS[tid];
  return {
    ...meta,
    book: 19,
    mode: 'structured',
    availableSections: SECTION_ORDER,
    unavailableNote: null,
    listening: {
      durationSec: Math.round(lDur.reduce((a, b) => a + b, 0) + 120),
      durations: lDur,
      reviewSec: 120,
      parts: LISTENING[tid].parts,
    },
    reading: {
      durationSec: 3600,
      passages: READING[tid].passages,
      groups: READING[tid].groups,
    },
    writing: {
      durationSec: 3600,
      tasks: WRITING[tid].tasks,
    },
    speaking: {
      parts: SPEAKING[tid].parts,
    },
    answers: ANSWER_KEYS[tid],
  };
}

export function getTestByBook(book, id) {
  const b = Number(book);
  if (b === 19) return getTest(id);
  const paper = PAPER_BOOKS[b]?.books[Number(id)] || null;
  if (!paper) return null;
  // Cambridge 20 & 21 Reading now uses structured passages + question groups
  // (same layout as Cambridge 19: passage left, real question forms right).
  const listeningParts = PAPER_LISTENING[b]?.[id]?.parts;
  const passages = PAPER_READING_PASSAGES[b]?.[id];
  const groups = PAPER_READING_QUESTIONS[b]?.[id];
  const withListening = listeningParts
    ? { ...paper, listening: { ...paper.listening, structured: true, parts: listeningParts } }
    : paper;
  if (passages && groups) {
    return {
      ...withListening,
      reading: { ...withListening.reading, structured: true, passages, groups },
    };
  }
  return withListening;
}

export function getAvailableSections(book, testId) {
  const t = getTestByBook(book, testId);
  return t?.availableSections || [];
}

export function getAllTests() {
  return TEST_META.map((t) => getTest(t.id));
}

export function getTotalQuestions(test) {
  return {
    listening: 40,
    reading: 40,
    writing: 2,
    speaking: 3,
  };
}
