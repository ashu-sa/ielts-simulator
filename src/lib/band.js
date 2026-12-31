// IELTS band conversion tables (Academic Reading) and overall band rounding.

const LISTENING_BANDS = [
  [39, 9.0], [37, 8.5], [35, 8.0], [32, 7.5], [30, 7.0], [26, 6.5], [23, 6.0],
  [18, 5.5], [16, 5.0], [13, 4.5], [11, 4.0], [8, 3.5], [6, 3.0], [4, 2.5], [3, 2.0], [2, 1.5], [1, 1.0], [0, 0],
];

const READING_BANDS = [
  [39, 9.0], [37, 8.5], [35, 8.0], [33, 7.5], [30, 7.0], [27, 6.5], [23, 6.0],
  [19, 5.5], [15, 5.0], [13, 4.5], [10, 4.0], [8, 3.5], [6, 3.0], [4, 2.5], [2, 2.0], [1, 1.0], [0, 0],
];

export function rawToBand(section, raw) {
  const table = section === 'listening' ? LISTENING_BANDS : READING_BANDS;
  const n = Math.max(0, Math.min(40, Number(raw) || 0));
  for (const [min, band] of table) {
    if (n >= min) return band;
  }
  return 0;
}

// For a single part / passage, scale its raw score to the 40-question
// section equivalent so learners get a familiar indicative band.
export function partBandEquivalent(section, raw, total) {
  if (!total) return 0;
  if (total === 40) return rawToBand(section, raw);
  return rawToBand(section, Math.min(40, Math.max(0, Math.round((raw / total) * 40))));
}

export function roundHalf(n) {
  return Math.round((Number(n) + Number.EPSILON) * 2) / 2;
}

export function overallBand(scores = {}) {
  const vals = Object.values(scores).filter((v) => typeof v === 'number' && Number.isFinite(v));
  if (!vals.length) return null;
  return roundHalf(vals.reduce((a, b) => a + b, 0) / vals.length);
}

export function getBandDescriptor(band) {
  if (band == null) return 'Not enough evidence yet';
  if (band >= 8.5) return 'Expert / Very good user';
  if (band >= 7.5) return 'Very good user';
  if (band >= 7.0) return 'Good user';
  if (band >= 6.0) return 'Competent user';
  if (band >= 5.0) return 'Modest user';
  if (band >= 4.0) return 'Limited user';
  if (band >= 3.0) return 'Extremely limited user';
  return 'Intermittent user';
}

// The book's own broad readiness guide (pp. 120–127) alongside the band estimate.
export const READINESS_GUIDES = {
  1: { listening: [19, 29], reading: [19, 28] },
  2: { listening: [21, 30], reading: [19, 27] },
  3: { listening: [18, 28], reading: [18, 27] },
  4: { listening: [20, 29], reading: [19, 28] },
};

export function readinessLabel(testId, section, raw) {
  const guide = READINESS_GUIDES[testId]?.[section];
  if (!guide) return null;
  const [mid, top] = guide;
  if (raw >= top) return 'Likely to get an acceptable score';
  if (raw >= mid) return 'May get an acceptable score — more practice recommended';
  return 'Unlikely to get an acceptable score yet — keep practising';
}
