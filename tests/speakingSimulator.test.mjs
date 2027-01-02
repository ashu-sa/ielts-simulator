import test from 'node:test';
import assert from 'node:assert/strict';

function makeStorage() {
  const store = new Map();
  return {
    get length() { return store.size; },
    key(i) { return [...store.keys()][i] ?? null; },
    getItem(k) { return store.has(k) ? store.get(k) : null; },
    setItem(k, v) { store.set(k, String(v)); },
    removeItem(k) { store.delete(k); },
    clear() { store.clear(); },
  };
}
globalThis.localStorage = makeStorage();

const ai = await import('../src/lib/ai.js');
const simStorage = await import('../src/lib/simulatorStorage.js');
const storage = await import('../src/lib/storage.js');
const vad = await import('../src/lib/speechVad.js');
const { SPEAKING_SIMULATOR_PLAYLIST, SPEAKING_SIMULATOR_VIDEOS, getSimulatorVideo } = await import('../src/data/speakingSimulator.js');

test('Speaking Simulator playlist data contains all unique videos with examiner transcripts', () => {
  assert.equal(SPEAKING_SIMULATOR_PLAYLIST.id, 'PLwKcPOoWwawyayaq8w8TVZ1oprCRonnCO');
  assert.equal(SPEAKING_SIMULATOR_VIDEOS.length, 59);
  const ids = new Set(SPEAKING_SIMULATOR_VIDEOS.map((v) => v.id));
  assert.equal(ids.size, 59);
  for (const v of SPEAKING_SIMULATOR_VIDEOS) {
    assert.ok(v.id && v.title && v.url.includes(v.id));
    assert.ok(v.duration > 100);
    assert.ok(Number.isInteger(v.playlistIndex) && v.playlistIndex >= 1);
    assert.ok(v.transcript && v.transcript.split(/\s+/).length > 80, `${v.id} transcript missing`);
    assert.ok(['youtube-captions', 'whisper-base.en'].includes(v.transcriptSource));
    if (v.transcriptSource === 'youtube-captions') {
      assert.ok(v.segments.length > 0);
      for (let i = 1; i < v.segments.length; i += 1) assert.ok(v.segments[i].t >= v.segments[i - 1].t, 'segments sorted');
    }
  }
  assert.equal(getSimulatorVideo('fAtk-hLCSLs')?.number, 60);
  assert.equal(getSimulatorVideo('does-not-exist'), null);
});

test('Simulator AI normalisation averages four criteria and sanitises the two-sided analysis', () => {
  const raw = {
    band: 8,
    criteria: { fluency: 6.5, lexis: 7, grammar: 6.5, pronunciation: 7 },
    strengths: ['Answered directly', 'Good examples'],
    improvements: ['Extend Part 3 answers'],
    feedback: 'Clear and relevant answers.',
    interactionAnalysis: 'The examiner asked about home and history; the candidate answered both but missed one prompt.',
    questionBreakdown: [
      { examiner: 'Where do you live?', candidate: 'I live in a flat.', comment: 'Relevant and fluent.' },
      { examiner: '', candidate: 'extra', comment: '' },
      null,
    ],
    transcript: 'Answer 1: I live in a flat…',
  };
  const res = ai.normalizeSimulatorAi(raw);
  assert.equal(res.kind, 'simulator');
  assert.equal(res.band, 7); // (6.5+7+6.5+7)/4 = 6.75 → 7.0
  assert.equal(res.criteria.pronunciation, 7);
  assert.equal(res.questionBreakdown.length, 2);
  assert.deepEqual(res.questionBreakdown[0], { examiner: 'Where do you live?', candidate: 'I live in a flat.', comment: 'Relevant and fluent.' });
  assert.equal(res.interactionAnalysis, raw.interactionAnalysis);
  assert.throws(() => ai.normalizeSimulatorAi({ feedback: 'nothing' }), /did not include Speaking band scores/);
});

test('Simulator prompt includes examiner timestamps, candidate labels and asks for both-sides analysis', () => {
  const video = {
    title: 'IELTS Speaking Simulator 60',
    source: 'youtube',
    segments: [{ t: 1.7, text: 'Hello, my name is Anfisa.' }, { t: 8.3, text: 'What is your full name?' }],
    transcript: 'Hello, my name is Anfisa. What is your full name?',
  };
  const prompt = ai.buildSimulatorUserPrompt(video, {}, 2, [
    { label: 'Answer 1', startSec: 25, seconds: 12 },
    { label: 'Answer 2', startSec: 70, seconds: 18 },
  ]);
  assert.match(prompt, /\[0:02\] Hello, my name is Anfisa\./);
  assert.match(prompt, /\[0:08\] What is your full name\?/);
  assert.match(prompt, /Answer 1 \(recorded around 0:25, ~12s\)/);
  assert.match(prompt, /interactionAnalysis/);
  assert.match(prompt, /questionBreakdown/);
  assert.match(prompt, /Analyse both sides/i);
  // Fallback when no examiner transcript exists.
  const noTranscript = ai.buildSimulatorUserPrompt({ title: 'Old video', transcript: '', segments: [] }, {}, 1, []);
  assert.match(noTranscript, /Examiner transcript is unavailable/);
  assert.equal(ai.formatExaminerTranscript({ segments: [] , transcript: 'Plain transcript.' }), 'Plain transcript.');
});

test('gradeSimulatorAttempt sends examiner context + candidate audio and returns the AI analysis', async () => {
  const video = { title: 'IELTS Speaking Simulator 60', segments: [{ t: 2, text: 'What is your full name?' }], transcript: 'What is your full name?' };
  const attempt = { id: 'sim_1', speaking: { recordings: [{ label: 'Answer 1', startSec: 18, seconds: 9 }] } };
  const audio = [{ id: 'seg1', label: 'Answer 1', startSec: 18, seconds: 9, blob: new Blob(['fake'], { type: 'audio/wav' }) }];
  let captured = null;
  const mockChat = async (payload) => {
    captured = payload;
    return {
      model: 'mock-model',
      text: JSON.stringify({
        criteria: { fluency: 7, lexis: 7, grammar: 6.5, pronunciation: 7.5 },
        strengths: ['s'], improvements: ['i'], feedback: 'Good interaction.',
        interactionAnalysis: 'Examiner asked name; candidate answered fully.',
        questionBreakdown: [{ examiner: 'What is your full name?', candidate: 'My name is Sam.', comment: 'Direct answer.' }],
        transcript: 'My name is Sam.',
      }),
    };
  };
  const fakeEncode = async () => ({ base64: 'UklGRg==', bytes: new Uint8Array(96 * 1024), seconds: 9 });
  const res = await ai.gradeSimulatorAttempt(video, attempt, audio, { apiKey: 'k', model: 'mock-model' }, { callChat: mockChat, encodeAudio: fakeEncode });
  assert.equal(res.status, 'done');
  assert.equal(res.kind, 'simulator');
  assert.equal(res.band, 7); // (7+7+6.5+7.5)/4 = 7.0
  assert.equal(res.interactionAnalysis, 'Examiner asked name; candidate answered fully.');
  assert.equal(res.questionBreakdown[0].examiner, 'What is your full name?');
  assert.equal(res.transcript, 'My name is Sam.');
  assert.equal(res.audio.recordings, 1);
  const content = captured.messages[1].content;
  assert.match(content[0].text, /\[0:02\] What is your full name\?/);
  assert.match(content[0].text, /Answer 1 \(recorded around 0:18, ~9s\)/);
  assert.ok(content.some((p) => typeof p.text === 'string' && p.text.includes('Answer 1 (at 0:18, ~9s)')), 'audio segment label includes timestamp');
  const audioPart = content.find((p) => p.type === 'input_audio');
  assert.equal(audioPart.input_audio.format, 'wav');
  assert.equal(audioPart.input_audio.data, 'UklGRg==');

  await assert.rejects(() => ai.gradeSimulatorAttempt(video, attempt, [], { apiKey: 'k', model: 'm' }, { callChat: mockChat }), /No voice recording was captured/);
});

test('Simulator attempts live in a separate store and never appear in Cambridge book attempts', () => {
  localStorage.clear();
  const saved = simStorage.saveSimulatorAttempt({
    id: 'sim_test_1', videoId: 'fAtk-hLCSLs', videoTitle: 'IELTS Speaking Simulator 60',
    date: '2027-01-02T10:00:00Z', band: null, speaking: { recordingsCount: 2, totalSpeechSec: 30 },
  });
  assert.equal(saved.simulator, true);
  assert.equal(simStorage.getSimulatorAttempt('sim_test_1')?.videoTitle, 'IELTS Speaking Simulator 60');
  assert.equal(storage.getAttempts().length, 0);
  assert.equal(storage.getAttempts(19).length, 0);
  assert.equal(storage.getAttempts(20).length, 0);
  assert.equal(storage.getAttempts(21).length, 0);
  const updated = simStorage.updateSimulatorAttempt('sim_test_1', (cur) => ({ ...cur, band: 7.5, ai: { status: 'done', kind: 'simulator', band: 7.5 } }));
  assert.equal(updated.band, 7.5);
  assert.equal(simStorage.getSimulatorAttempts().length, 1);
  assert.equal(simStorage.deleteSimulatorAttempt('sim_test_1'), true);
  assert.equal(simStorage.getSimulatorAttempt('sim_test_1'), null);
  assert.equal(simStorage.deleteSimulatorAttempt('missing'), false);
});

test('Voice-activity helpers downsample, measure level and concatenate correctly', () => {
  const input = new Float32Array([0, 1, 0, -1, 0, 1, 0, -1]);
  const down = vad.downsampleFloat32(input, 32000, 16000);
  assert.equal(down.length, 4);
  assert.ok(Math.abs(down[1] - 0) < 0.01 || Math.abs(down[1] - 0.5) < 0.6);
  assert.equal(vad.downsampleFloat32(input, 16000, 16000).length, 8);
  assert.equal(vad.computeRms(new Float32Array([0, 0, 0, 0])), 0);
  assert.ok(Math.abs(vad.computeRms(new Float32Array([1, -1, 1, -1])) - 1) < 1e-6);
  const joined = vad.concatFloat32([new Float32Array([1, 2]), new Float32Array([3])]);
  assert.deepEqual(Array.from(joined), [1, 2, 3]);
});
