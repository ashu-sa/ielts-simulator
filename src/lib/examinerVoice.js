// Examiner voice for the interactive Speaking exam.
// Uses the browser/Android speech-synthesis engine so the examiner "asks" the
// questions aloud while the candidate answers. Degrades to text-only when the
// device has no English voice.

let cachedVoice = null;
let voicesPromise = null;
let currentUtterance = null;

const prefers = [
  /google uk english female/i,
  /google uk english/i,
  /microsoft (sonia|libby|hazel)/i,
  /en[-_]gb/i,
  /google us english/i,
  /samantha/i,
  /microsoft (aria|jenny|zira)/i,
  /en[-_]us/i,
  /^en/i,
];

export function isExaminerVoiceSupported() {
  return typeof window !== 'undefined' && typeof window.speechSynthesis !== 'undefined' && typeof window.SpeechSynthesisUtterance !== 'undefined';
}

function pickVoice(voices) {
  const english = voices.filter((v) => /^en/i.test(v.lang || '') || /english/i.test(v.name || ''));
  for (const pattern of prefers) {
    const match = english.find((v) => pattern.test(v.name || '') || pattern.test(v.lang || ''));
    if (match) return match;
  }
  return english[0] || null;
}

export function loadExaminerVoice() {
  if (!isExaminerVoiceSupported()) return Promise.resolve(null);
  if (cachedVoice) return Promise.resolve(cachedVoice);
  if (voicesPromise) return voicesPromise;
  voicesPromise = new Promise((resolve) => {
    const synth = window.speechSynthesis;
    const finish = () => {
      const voices = synth.getVoices?.() || [];
      if (voices.length) {
        cachedVoice = pickVoice(voices);
        resolve(cachedVoice);
      }
    };
    const existing = synth.getVoices?.() || [];
    if (existing.length) {
      cachedVoice = pickVoice(existing);
      resolve(cachedVoice);
      return;
    }
    finish();
    try { synth.addEventListener('voiceschanged', finish, { once: true }); } catch { /* ignore */ }
    setTimeout(() => resolve(cachedVoice), 2500);
  });
  return voicesPromise;
}

/** Stop anything the examiner is currently saying. */
export function stopExaminerSpeech() {
  if (!isExaminerVoiceSupported()) return;
  try { window.speechSynthesis.cancel(); } catch { /* ignore */ }
  currentUtterance = null;
}

/**
 * Speak one examiner turn. Returns a promise that resolves when the utterance
 * ends, is cancelled, or speech synthesis is unavailable.
 */
export async function speakExaminer(text, { rate = 0.95, pitch = 1.02, onStart, onEnd } = {}) {
  const clean = String(text || '').trim();
  if (!clean || !isExaminerVoiceSupported()) { onEnd?.(); return; }
  const voice = await loadExaminerVoice();
  return new Promise((resolve) => {
    try {
      window.speechSynthesis.cancel();
    } catch { /* ignore */ }
    const utter = new window.SpeechSynthesisUtterance(clean);
    if (voice) { utter.voice = voice; utter.lang = voice.lang || 'en-GB'; }
    utter.rate = rate;
    utter.pitch = pitch;
    utter.volume = 1;
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      currentUtterance = null;
      onEnd?.();
      resolve();
    };
    utter.onstart = () => onStart?.();
    utter.onend = finish;
    utter.onerror = finish;
    currentUtterance = utter;
    try {
      window.speechSynthesis.speak(utter);
    } catch {
      finish();
    }
    // Safety net for engines that never fire onend (Android WebView quirk).
    const estimate = Math.max(4000, clean.split(/\s+/).length * 420) + 4000;
    setTimeout(() => finish(), estimate);
  });
}

export function pauseExaminerSpeech() {
  if (!isExaminerVoiceSupported()) return;
  try { window.speechSynthesis.pause(); } catch { /* ignore */ }
}

export function resumeExaminerSpeech() {
  if (!isExaminerVoiceSupported()) return;
  try { window.speechSynthesis.resume(); } catch { /* ignore */ }
}

export function examinerVoiceName() {
  return cachedVoice?.name || null;
}
