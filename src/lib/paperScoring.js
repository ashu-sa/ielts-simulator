// Answer-sheet logic for paper-mode books (Cambridge 20 & 21).
// Question types are inferred from the official answer key, so no separate
// per-question metadata is needed.

import { acceptedVariants, normalizeGap, normalizeLetter } from './scoring.js';

const LETTER = /^[A-I]$/;
const MULTI = /^[A-I]\s*,\s*[A-I]$/;

export function questionKind(rawKey) {
  const key = String(rawKey ?? '').trim();
  const up = key.toUpperCase();
  if (MULTI.test(up)) return 'multi';
  if (['TRUE', 'FALSE', 'NOT GIVEN'].includes(up)) return 'tfng';
  if (['YES', 'NO', 'NOT GIVEN'].includes(up)) return 'ynng';
  if (LETTER.test(up)) return 'letter';
  return 'gap';
}

export function paperRange(test, section, practicePart = null) {
  if (!practicePart) return { from: 1, to: 40 };
  if (section === 'listening') {
    const n = Number(practicePart);
    return { from: (n - 1) * 10 + 1, to: n * 10 };
  }
  if (section === 'reading') {
    const p = test.reading.passages[Number(practicePart) - 1];
    return p ? { from: p.from, to: p.to } : { from: 1, to: 40 };
  }
  return { from: 1, to: 40 };
}

// Build answer-sheet rows for a range. Two-letter "choose TWO" pairs collapse
// into one row (e.g. 17–18) that stores its selection on answers[from].
export function buildPaperItems(test, section, from = 1, to = 40) {
  const key = test.answers[section];
  const items = [];
  let q = from;
  while (q <= to) {
    const raw = key[q];
    const kind = questionKind(raw);
    if (kind === 'multi' && q + 1 <= to && questionKind(key[q + 1]) === 'multi' && normalizeLetter(key[q + 1]) === normalizeLetter(raw)) {
      items.push({ from: q, to: q + 1, label: `${q}–${q + 1}`, kind: 'multi', key: raw, correctSet: normalizeLetter(raw).split(',').map((s) => s.trim()) });
      q += 2;
    } else {
      items.push({ from: q, to: q, label: String(q), kind, key: raw });
      q += 1;
    }
  }
  return items;
}

export function getMultiPicked(answers, item) {
  const raw = answers?.[item.from] ?? '';
  const letters = normalizeLetter(raw).split(',').map((s) => s.trim()).filter(Boolean);
  return [...new Set(letters)].slice(0, item.to - item.from + 1);
}

function gapMatches(rawKey, user) {
  const u = normalizeGap(user);
  if (!u) return false;
  const variants = acceptedVariants(rawKey);
  return variants.includes(u) || variants.includes(u.replace(/\s+(am|pm)$/, ''));
}

export function isPaperCorrect(item, answers) {
  if (item.kind === 'multi') {
    const picked = getMultiPicked(answers, item);
    return picked.length === item.correctSet.length && item.correctSet.every((l) => picked.includes(l));
  }
  const user = answers?.[item.from];
  if (user == null || String(user).trim() === '') return false;
  if (item.kind === 'gap') return gapMatches(item.key, user);
  return normalizeLetter(user) === normalizeLetter(item.key);
}

export function countPaperAnswered(test, section, answers, from = 1, to = 40) {
  let n = 0;
  for (const item of buildPaperItems(test, section, from, to)) {
    if (item.kind === 'multi') {
      n += getMultiPicked(answers, item).length;
    } else if (String(answers?.[item.from] ?? '').trim()) {
      n += 1;
    }
  }
  return n;
}

// Returns { raw, total, results: [{q,user,correct,expected,groupId}], items }.
export function scorePaper(test, section, answers = {}, from = 1, to = 40) {
  const items = buildPaperItems(test, section, from, to);
  const results = [];
  let raw = 0;
  let total = 0;
  for (const item of items) {
    if (item.kind === 'multi') {
      const picked = getMultiPicked(answers, item);
      const matched = picked.filter((l) => item.correctSet.includes(l));
      raw += matched.length;
      for (let i = 0; i < item.to - item.from + 1; i += 1) {
        total += 1;
        results.push({
          q: item.from + i,
          groupId: `paper-${section}-${item.from}`,
          type: 'multi',
          user: picked[i] || '',
          correct: i < matched.length,
          expected: item.correctSet.join(' or ') + ' (either order)',
        });
      }
      continue;
    }
    total += 1;
    const user = String(answers?.[item.from] ?? '').trim();
    const correct = isPaperCorrect(item, answers);
    if (correct) raw += 1;
    results.push({
      q: item.from,
      groupId: `paper-${section}-${item.from}`,
      type: item.kind,
      user,
      correct,
      expected: item.key,
    });
  }
  return { raw, total, results, items };
}
