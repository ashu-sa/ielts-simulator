// Heuristic, offline Writing evaluation for practice feedback.
// It is deliberately transparent and is NOT an official IELTS assessment.

import { roundHalf } from './band.js';

const STOP = new Set('the a an and or but if so of to in on at for with from by as is are was were be been being am do does did have has had this that these those it its they them their there here we our you your he she his her i me my not no nor can could would should will shall may might must than then so such very more most much many some any all each every other into over under about between during before after while when where who whom which what how why also just only even still both either neither one two three first second'.split(' '));

const LINK_PATTERNS = [
  'however', 'therefore', 'moreover', 'furthermore', 'in addition', 'additionally', 'for example', 'for instance',
  'such as', 'on the other hand', 'in contrast', 'whereas', 'although', 'while', 'nevertheless', 'nonetheless',
  'consequently', 'as a result', 'firstly', 'first of all', 'secondly', 'finally', 'in conclusion', 'to conclude',
  'to sum up', 'overall', 'in summary', 'meanwhile', 'besides', 'in particular', 'not only', 'despite', 'because of',
  'due to', 'instead of', 'in my opinion', 'in my view', 'from my perspective', 'for one thing', 'another reason',
  'on balance', 'in general', 'specifically', 'unlike', 'compared with', 'compared to',
];

const COMPLEX_MARKERS = ['which', 'although', 'though', 'because', 'since', 'while', 'whereas', 'if', 'unless', 'despite', 'when', 'who', 'whose', 'that', 'so that', 'not only', 'rather than', 'in order to'];

const MISSPELLINGS = /\b(alot|definately|defiantly|recieve|seperate|occured|untill|wich|becuase|thier|goverment|enviroment|succesful|neccessary|accomodation|beleive|concious|publically|realy|freind|peice|begining|writting|studing|childs|childrens|womens|peoples|gooder|more better|most easiest)\b/gi;

const GRAMMAR_ERRORS = [
  /\b(people is|people was|there is many|there are much|can able to|discuss about|according to me|one of the most important thing|in nowadays|on the other hand side)\b/gi,
  /\b(a|an)\s+(apple|hour|honest|university|European|one|useful|unique|umbrella|island|idea|orange|interesting)\b/gi,
];

function clamp(n, lo, hi) {
  return Math.max(lo, Math.min(hi, n));
}

function countMatches(text, regex) {
  const m = text.match(regex);
  return m ? m.length : 0;
}

function wordList(text) {
  return (text.toLowerCase().match(/[a-z][a-z'’-]*/g) || []).map((w) => w.replace(/[’]/g, "'"));
}

function splitSentences(text) {
  return text
    .replace(/\s+/g, ' ')
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => (s.match(/[A-Za-z0-9]+/g) || []).length >= 2);
}

function splitParagraphs(text) {
  return text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter((p) => p.length > 0);
}

function findLinks(text) {
  const lower = text.toLowerCase();
  return LINK_PATTERNS.filter((p) => lower.includes(p));
}

function stdDev(nums) {
  if (!nums.length) return 0;
  const mean = nums.reduce((a, b) => a + b, 0) / nums.length;
  return Math.sqrt(nums.reduce((a, b) => a + (b - mean) ** 2, 0) / nums.length);
}

export function evaluateTask(task, rawText = '', taskNoOverride) {
  const taskNo = taskNoOverride || task.id;
  const text = String(rawText || '').replace(/\r\n/g, '\n').trim();
  const words = wordList(text);
  const wordCount = words.length;
  const lower = text.toLowerCase();
  const isTask1 = taskNo === 1;
  const minWords = isTask1 ? 150 : 250;
  const criteriaLabels = isTask1
    ? { task: 'Task Achievement', coherence: 'Coherence & Cohesion', lexis: 'Lexical Resource', grammar: 'Grammatical Range & Accuracy' }
    : { task: 'Task Response', coherence: 'Coherence & Cohesion', lexis: 'Lexical Resource', grammar: 'Grammatical Range & Accuracy' };

  if (wordCount < 20) {
    return {
      taskNo,
      band: 0,
      criteria: { task: 0, coherence: 0, lexis: 0, grammar: 0 },
      criteriaLabels,
      wordCount,
      minWords,
      underLength: true,
      strengths: [],
      improvements: ['Write a full answer before submitting. Both tasks need developed paragraphs that address every part of the prompt.'],
      stats: { sentences: 0, paragraphs: 0, uniqueRatio: 0, links: 0 },
    };
  }

  const sentences = splitSentences(text);
  const sentLens = sentences.map((s) => (s.match(/[A-Za-z0-9]+(?:['’][A-Za-z]+)?/g) || []).length).filter(Boolean);
  const avgSentence = sentLens.length ? sentLens.reduce((a, b) => a + b, 0) / sentLens.length : 0;
  const sentenceVariation = stdDev(sentLens);
  let paragraphs = splitParagraphs(text).length;
  if (paragraphs === 1 && wordCount > 140) paragraphs = 1;
  const contentWords = words.filter((w) => w.length > 2 && !STOP.has(w));
  const uniqueContent = new Set(contentWords);
  const uniqueRatio = contentWords.length ? uniqueContent.size / contentWords.length : 0;
  const longWords = words.filter((w) => w.length >= 8);
  const longWordRatio = wordCount ? longWords.length / wordCount : 0;
  const links = findLinks(text);
  const complex = COMPLEX_MARKERS.filter((m) => new RegExp(`\\b${m}\\b`, 'i').test(text));

  // ---------- Task achievement / response ----------
  let taskScore = 4.3;
  let hasOverview = false;
  let hasPosition = false;
  let hasBothSides = false;
  let hasExamples = false;
  let hasConclusion = false;
  let dataRefs = 0;
  let comparisons = 0;

  if (isTask1) {
    hasOverview = /\b(overall|in summary|in general|the main trend|main trends|it is clear that|it can be seen that|in conclusion)\b/i.test(text);
    dataRefs = countMatches(text, /\b\d+(?:\.\d+)?\s*(?:%|per cent|percent|million|thousand|participants|students|people|hours|days|years)?\b/g);
    // Only count meaningful numeric detail, not every incidental number.
    dataRefs = Math.max(0, dataRefs - countMatches(text, /\b(?:19|20)\d{2}\b/g) * 0.3);
    comparisons = countMatches(text, /\b(higher|lower|more than|less than|compared|whereas|while|in contrast|unlike|similar|both|respectively|the most|the least|increased|decreased|rose|fell|remained|fluctuated|peaked|dropped|doubled|tripled)\b/gi);
    if (wordCount >= minWords) taskScore += 0.9;
    if (wordCount >= minWords + 30) taskScore += 0.2;
    if (hasOverview) taskScore += 0.65;
    taskScore += clamp(dataRefs * 0.16, 0, 1.0);
    taskScore += clamp(comparisons * 0.1, 0, 0.65);
    if (dataRefs < 2) taskScore -= 0.7;
    if (comparisons < 1) taskScore -= 0.35;
    if (wordCount > 380) taskScore -= 0.25;
    if (wordCount < minWords) taskScore = Math.min(taskScore, 5.0);
    if (wordCount < 100) taskScore = Math.min(taskScore, 3.5);
  } else {
    hasPosition = /\b(i (?:strongly |firmly |completely |totally |largely |partly )?(?:agree|disagree|believe|think|feel|am convinced|would argue)|in my (?:opinion|view)|from my (?:perspective|point of view)|i (?:would )?argue|my view is|this essay (?:will )?argue)\b/i.test(text);
    const promptLower = String(task.prompt || '').toLowerCase();
    const asksBoth = /discuss both|both these views|both views/.test(promptLower);
    const asksStance = /agree or disagree|to what extent|positive or negative|do you think/.test(promptLower);
    hasBothSides = countMatches(text, /\b(on the other hand|however,? others|others (?:believe|think|argue)|opponents|critics|some people (?:believe|think|argue)|while some|whereas others|one view|the first view|proponents|advocates)\b/gi) >= 1;
    hasExamples = /\b(for example|for instance|such as|to illustrate|a case in point|take .+ as an example|in my (?:own )?(?:experience|country))\b/i.test(text);
    hasConclusion = /\b(in conclusion|to conclude|to sum up|in summary|overall|on balance|all in all)\b/i.test(text);
    if (wordCount >= minWords) taskScore += 0.9;
    if (wordCount >= minWords + 50) taskScore += 0.2;
    if (hasPosition) taskScore += 0.55;
    if (asksBoth) {
      if (hasBothSides) taskScore += 0.55;
      else taskScore -= 0.45;
    }
    if (asksStance && !hasPosition) taskScore -= 0.45;
    if (hasExamples) taskScore += 0.4;
    if (hasConclusion) taskScore += 0.35;
    if (paragraphs >= 3) taskScore += 0.25;
    if (!hasExamples) taskScore -= 0.2;
    if (wordCount > 450) taskScore -= 0.25;
    if (wordCount < minWords) taskScore = Math.min(taskScore, 5.0);
    if (wordCount < 160) taskScore = Math.min(taskScore, 3.5);
  }
  taskScore = clamp(taskScore, 1, 9);

  // ---------- Coherence & cohesion ----------
  let ccScore = 4.0;
  if (paragraphs >= 2) ccScore += 0.55;
  if (paragraphs >= 3) ccScore += 0.5;
  if (paragraphs >= 4) ccScore += 0.45;
  if (paragraphs >= 5) ccScore += 0.25;
  if (paragraphs === 1 && wordCount > 120) ccScore -= 0.9;
  ccScore += clamp(links.length * 0.22, 0, 2.0);
  if (links.length >= 6) ccScore += 0.2;
  if (paragraphs >= 3 && links.length >= 3) ccScore += 0.25;
  const repeatedOpeners = countMatches(text, /(^|\.\s+)(Firstly|Secondly|First of all|Moreover|Furthermore|In addition|Also),?/g);
  if (paragraphs >= 3 && repeatedOpeners < 2) ccScore += 0.15;
  if (words.length && contentWords.length / words.length < 0.38) ccScore -= 0.2;
  ccScore = clamp(ccScore, 1, 9);

  // ---------- Lexical resource ----------
  let lexisScore = 4.6;
  lexisScore += clamp((uniqueRatio - 0.42) * 5, -0.6, 1.7);
  lexisScore += clamp(longWordRatio * 2.6, -0.35, 1.35);
  if (wordCount >= 180) lexisScore += 0.25;
  const longSophisticated = words.filter((w) => w.length >= 10);
  const sophisticatedUnique = new Set(longSophisticated).size;
  if (sophisticatedUnique >= 6) lexisScore += 0.3;
  if (sophisticatedUnique >= 12) lexisScore += 0.2;
  const contentFreq = {};
  for (const w of contentWords) contentFreq[w] = (contentFreq[w] || 0) + 1;
  const topFreq = Math.max(0, ...Object.values(contentFreq));
  if (wordCount > 80 && topFreq / wordCount > 0.055) lexisScore -= 0.45;
  else if (wordCount > 80 && topFreq / wordCount > 0.04) lexisScore -= 0.2;
  const misspellCount = countMatches(text, MISSPELLINGS);
  lexisScore -= Math.min(0.8, misspellCount * 0.15);
  if (uniqueRatio < 0.4 && wordCount > 120) lexisScore -= 0.35;
  lexisScore = clamp(lexisScore, 1, 9);

  // ---------- Grammatical range & accuracy ----------
  let graScore = 4.5;
  if (avgSentence >= 13 && avgSentence <= 25) graScore += 0.6;
  else if (avgSentence >= 10 && avgSentence <= 31) graScore += 0.25;
  else graScore -= 0.3;
  if (sentences.length >= 6) graScore += 0.3;
  if (sentences.length >= 10) graScore += 0.2;
  if (sentences.length >= 14) graScore += 0.15;
  graScore += clamp(complex.length * 0.14, 0, 1.2);
  const commas = countMatches(text, /,/g);
  if (sentences.length && commas / sentences.length >= 0.45) graScore += 0.3;
  if (/[;:]/.test(text)) graScore += 0.15;
  if (sentenceVariation >= 5) graScore += 0.35;
  if (sentenceVariation >= 8) graScore += 0.15;
  if (avgSentence > 33) graScore -= 0.5;
  if (sentences.length && sentences.length < 4) graScore -= 0.4;

  let errorCount = 0;
  errorCount += countMatches(text, /\bi\b(?=[^.!?]*\b(?:think|believe|agree|disagree|am|have|would)\b)/g) * 0.7;
  errorCount += countMatches(text, MISSPELLINGS);
  for (const re of GRAMMAR_ERRORS) errorCount += countMatches(text, re);
  errorCount += countMatches(text, /\b(\w+)\s+\1\b/gi) * 0.5;
  errorCount += countMatches(text, /[.!?]\s*[a-z]/g) * 0.3;
  errorCount += countMatches(text, /\s[,.;:!?]/g) * 0.2;
  const errorRate = wordCount ? (errorCount / wordCount) * 100 : 0;
  graScore -= Math.min(1.8, errorRate * 0.55);
  graScore = clamp(graScore, 1, 9);

  let band = roundHalf((taskScore + ccScore + lexisScore + graScore) / 4);
  if (wordCount < minWords) band = Math.min(band, 5.5);
  if (wordCount < minWords * 0.6) band = Math.min(band, 4.5);
  if (paragraphs === 1 && wordCount > minWords && !isTask1) band = Math.min(band, 6.0);
  // Do not let a heuristic model award a perfect score.
  band = clamp(band, 1, 8.5);
  taskScore = roundHalf(clamp(taskScore, 1, 8.5));
  ccScore = roundHalf(clamp(ccScore, 1, 8.5));
  lexisScore = roundHalf(clamp(lexisScore, 1, 8.5));
  graScore = roundHalf(clamp(graScore, 1, 8.5));

  const strengths = [];
  const improvements = [];
  if (taskScore >= 6.5) strengths.push(isTask1 ? 'Covers the main features and identifies an overall trend.' : 'Addresses the task, makes a position clear and supports it with relevant ideas.');
  else improvements.push(isTask1 ? 'Include a clear overview of the main trends and support it with specific data and comparisons.' : 'Answer every part of the question explicitly, make your position clear throughout, and develop each main idea with an example.');
  if (ccScore >= 6.5) strengths.push('Ideas are arranged in paragraphs with a range of linking devices.');
  else {
    if (paragraphs < 3) improvements.push('Organise the answer into clear paragraphs (introduction, body paragraphs and a conclusion).');
    if (links.length < 4) improvements.push('Use a wider variety of linking words, and make sure each one expresses the right logical relationship.');
    if (paragraphs >= 3 && links.length >= 4) improvements.push('Make the progression between sentences smoother so each paragraph has one clear central idea.');
  }
  if (lexisScore >= 6.5) strengths.push('Shows a good range of vocabulary with some precise, topic-specific word choices.');
  else improvements.push('Replace repeated general words with precise topic vocabulary and less common collocations.');
  if (graScore >= 6.5) strengths.push('Uses a variety of sentence structures with generally good control of grammar.');
  else improvements.push('Vary sentence length and structure, and proofread for articles, plurals, subject–verb agreement and punctuation.');
  if (misspellCount > 0) improvements.push('Proofread for common spelling errors — a few slips lower the Lexical Resource score.');
  if (wordCount < minWords) improvements.push(`You wrote ${wordCount} words — the minimum is ${minWords}. Under-length answers are penalised.`);

  return {
    taskNo,
    band,
    criteria: { task: taskScore, coherence: ccScore, lexis: lexisScore, grammar: graScore },
    criteriaLabels,
    wordCount,
    minWords,
    underLength: wordCount < minWords,
    strengths: strengths.slice(0, 3),
    improvements: [...new Set(improvements)].slice(0, 4),
    stats: {
      sentences: sentences.length,
      paragraphs,
      avgSentence: Math.round(avgSentence * 10) / 10,
      uniqueRatio: Math.round(uniqueRatio * 100) / 100,
      links: links.length,
      longWordRatio: Math.round(longWordRatio * 100) / 100,
    },
  };
}

export function evaluateWritingTest(test, responses = {}) {
  const t1 = evaluateTask(test.writing.tasks[0], responses[1] ?? '', 1);
  const t2 = evaluateTask(test.writing.tasks[1], responses[2] ?? '', 2);
  // Task 2 carries twice the weight of Task 1.
  const band = roundHalf(t1.band * (1 / 3) + t2.band * (2 / 3));
  return { tasks: { 1: t1, 2: t2 }, band, wordCount: t1.wordCount + t2.wordCount };
}

export function countWords(text = '') {
  return wordList(String(text || '')).length;
}
