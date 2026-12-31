// Objective test scoring and band conversion.

export function expandOptional(part) {
  const m = part.match(/\(([^)]+)\)/);
  if (!m) return [part];
  const without = part.replace(m[0], '');
  const withText = part.replace(m[0], m[1]);
  return [...expandOptional(without), ...expandOptional(withText)];
}

export function normalizeGap(value) {
  return String(value ?? '')
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[–—−]/g, '-')
    .replace(/½/g, ' half ')
    .replace(/1\s*\/\s*2/g, ' half ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

export function acceptedVariants(raw) {
  if (raw == null) return [];
  const text = String(raw);
  const out = new Set();
  for (const alt of text.split(/\s*\/\s*/)) {
    for (const v of expandOptional(alt)) {
      const n = normalizeGap(v);
      if (n) out.add(n);
    }
  }
  // An optional suffix written at the end of the key, e.g. "11 / eleven (am)",
  // applies to every alternative, so accept "11 am" as well as "eleven am".
  const suffix = text.match(/\((am|pm|s)\)\s*$/i);
  if (suffix) {
    const tail = suffix[1].toLowerCase();
    for (const v of [...out]) {
      if (!v.endsWith(` ${tail}`) && !v.endsWith(tail)) {
        out.add(tail === 's' ? `${v}s` : `${v} ${tail}`);
      }
    }
  }
  return [...out];
}

export function normalizeLetter(value) {
  return String(value ?? '').trim().toUpperCase();
}

export function getMultiCorrect(raw) {
  return normalizeLetter(raw)
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

export function getMultiSelected(answers, group) {
  const raw = answers?.[group.from] || '';
  return normalizeLetter(raw)
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .filter((v, i, arr) => arr.indexOf(v) === i)
    .slice(0, group.to - group.from + 1);
}

export function setMultiSelected(answers, group, selected) {
  return { ...answers, [group.from]: selected.join(',') };
}

export function isAnswered(group, q, answers) {
  if (group.kind === 'multi') {
    const selected = getMultiSelected(answers, group).length;
    return q - group.from < selected;
  }
  return String(answers?.[q] ?? '').trim().length > 0;
}

export function isCorrectAnswer(kind, rawKey, userAnswer) {
  if (userAnswer == null || String(userAnswer).trim() === '') return false;
  if (kind === 'multi') return false;
  if (kind === 'notes' || kind === 'table') {
    const u = normalizeGap(userAnswer);
    const variants = acceptedVariants(rawKey);
    if (variants.includes(u)) return true;
    // Be forgiving when the stem already supplies am/pm (e.g. "3.30 pm").
    return variants.includes(u.replace(/\s+(am|pm)$/, ''));
  }
  return normalizeLetter(userAnswer) === normalizeLetter(rawKey);
}

export function scoreObjective(section, test, answers = {}) {
  const groups = section === 'listening'
    ? test.listening.parts.flatMap((p) => p.groups.map((g) => ({ ...g, part: p.id })))
    : test.reading.groups;
  const key = test.answers[section];
  const results = [];
  let raw = 0;

  for (const group of groups) {
    if (group.kind === 'multi') {
      const correctSet = getMultiCorrect(key[group.from]);
      const selected = getMultiSelected(answers, group);
      const matched = selected.filter((l) => correctSet.includes(l));
      const extras = selected.filter((l) => !correctSet.includes(l));
      const total = group.to - group.from + 1;
      for (let i = 0; i < total; i += 1) {
        const q = group.from + i;
        const isRight = i < matched.length;
        if (isRight) raw += 1;
        results.push({
          q,
          groupId: group.id,
          type: 'multi',
          user: selected[i] || '',
          correct: isRight,
          expected: correctSet.join(' or ') + ' (either order)',
          wrongExtras: extras,
        });
      }
      continue;
    }

    for (let q = group.from; q <= group.to; q += 1) {
      const user = answers[q] ?? '';
      const right = isCorrectAnswer(group.kind, key[q], user);
      if (right) raw += 1;
      results.push({
        q,
        groupId: group.id,
        type: group.kind,
        user: String(user).trim(),
        correct: right,
        expected: section === 'listening' && group.kind === 'notes' ? key[q] : key[q],
      });
    }
  }

  results.sort((a, b) => a.q - b.q);
  return { raw, total: 40, results };
}

export function getPartBreakdown(section, test, answers) {
  if (section === 'listening') {
    return test.listening.parts.map((part) => {
      let raw = 0;
      let total = 0;
      for (const g of part.groups) {
        if (g.kind === 'multi') {
          const correctSet = getMultiCorrect(test.answers.listening[g.from]);
          const selected = getMultiSelected(answers, g);
          raw += selected.filter((l) => correctSet.includes(l)).length;
          total += g.to - g.from + 1;
        } else {
          for (let q = g.from; q <= g.to; q += 1) {
            total += 1;
            if (isCorrectAnswer(g.kind, test.answers.listening[q], answers[q])) raw += 1;
          }
        }
      }
      return { id: part.id, label: part.label, raw, total };
    });
  }
  return [1, 2, 3].map((pid) => {
    let raw = 0;
    let total = 0;
    for (const g of test.reading.groups.filter((x) => x.passage === pid)) {
      if (g.kind === 'multi') {
        const correctSet = getMultiCorrect(test.answers.reading[g.from]);
        const selected = getMultiSelected(answers, g);
        raw += selected.filter((l) => correctSet.includes(l)).length;
        total += g.to - g.from + 1;
      } else {
        for (let q = g.from; q <= g.to; q += 1) {
          total += 1;
          if (isCorrectAnswer(g.kind, test.answers.reading[q], answers[q])) raw += 1;
        }
      }
    }
    return { id: `passage${pid}`, label: `Passage ${pid}`, raw, total };
  });
}

export function countAnsweredInGroups(groups, answers = {}) {
  let n = 0;
  for (const g of groups) {
    if (g.kind === 'multi') {
      n += getMultiSelected(answers, g).length;
    } else {
      for (let q = g.from; q <= g.to; q += 1) {
        if (String(answers[q] ?? '').trim()) n += 1;
      }
    }
  }
  return n;
}

export function countAnswered(section, test, answers = {}) {
  const groups = section === 'listening'
    ? test.listening.parts.flatMap((p) => p.groups)
    : test.reading.groups;
  return countAnsweredInGroups(groups, answers);
}
