const LABELS = { listening: 'Listening', reading: 'Reading', writing: 'Writing', speaking: 'Speaking' };
const PART_WORDS = { listening: 'Part', reading: 'Passage', writing: 'Task', speaking: 'Part' };

export function attemptLabel(attempt) {
  const base = LABELS[attempt.section] || attempt.section;
  if (attempt.scope === 'part' && attempt.partNo) {
    return `${base} ${PART_WORDS[attempt.section]} ${attempt.partNo} · Test ${attempt.testId}`;
  }
  return `${base} · Test ${attempt.testId}`;
}

export function partUnitLabel(section, partNo) {
  return `${PART_WORDS[section]} ${partNo}`;
}

export const CRITERIA_SHORT = [
  { key: 'fluency', label: 'Fluency & Coherence', hint: 'Speaking at length, logically and without undue hesitation.' },
  { key: 'lexis', label: 'Lexical Resource', hint: 'Range, precision and flexibility of vocabulary.' },
  { key: 'grammar', label: 'Grammatical Range & Accuracy', hint: 'Variety of structures and control of grammar.' },
  { key: 'pronunciation', label: 'Pronunciation', hint: 'Clarity, stress, rhythm and intonation.' },
];
