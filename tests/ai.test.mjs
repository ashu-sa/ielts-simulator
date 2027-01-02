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

test('AI settings are stored locally and can be enabled/disabled', () => {
  localStorage.clear();
  let s = ai.getAiSettings();
  assert.equal(s.provider, 'openrouter');
  assert.equal(s.model, ai.DEFAULT_AI_MODEL);
  assert.equal(ai.isAiConfigured(s), false);
  s = ai.saveAiSettings({ apiKey: '  sk-or-test  ', model: 'google/gemini-2.5-flash', auto: false });
  assert.equal(s.apiKey, 'sk-or-test');
  assert.equal(s.auto, false);
  assert.equal(ai.isAiConfigured(ai.getAiSettings()), true);
  ai.saveAiSettings({ enabled: false });
  assert.equal(ai.isAiConfigured(ai.getAiSettings()), false);
  ai.saveAiSettings({ enabled: true, apiKey: '' });
  assert.equal(ai.isAiConfigured(ai.getAiSettings()), false);
});

test('parseAiJson handles plain JSON, fenced JSON and rejects invalid output', () => {
  assert.deepEqual(ai.parseAiJson('{"band": 6.5}'), { band: 6.5 });
  assert.deepEqual(ai.parseAiJson('```json\n{"band": 7}\n```'), { band: 7 });
  assert.deepEqual(ai.parseAiJson('Here is the result: {"band": 6} thanks'), { band: 6 });
  assert.throws(() => ai.parseAiJson('no json here'), /not valid JSON/);
  assert.throws(() => ai.parseAiJson('[1,2,3]'), /not valid JSON/);
});

test('Writing AI normalisation computes the task band from the four criteria (half-band rounding)', () => {
  const r = ai.normalizeWritingTaskAi({
    band: 9,
    criteria: { task: 6.5, coherence: 6.0, lexis: 6.5, grammar: 6.5 },
    strengths: ['Clear overview', 'Good data references'],
    improvements: ['Proofread articles', 'Vary linking'],
    feedback: 'A solid response.',
  }, { taskNo: 1, wordCount: 160, minWords: 150 });
  assert.equal(r.band, 6.5);
  assert.equal(r.criteriaLabels.task, 'Task Achievement');
  assert.equal(r.underLength, false);
  assert.equal(r.source, 'ai');
  assert.deepEqual(r.improvements, ['Proofread articles', 'Vary linking']);

  const bandOnly = ai.normalizeWritingTaskAi({ band: 6, feedback: 'ok' }, { taskNo: 2, wordCount: 270 });
  assert.deepEqual(bandOnly.criteria, { task: 6, coherence: 6, lexis: 6, grammar: 6 });
  assert.equal(bandOnly.criteriaLabels.task, 'Task Response');

  const clamped = ai.normalizeWritingTaskAi({ criteria: { task: 12, coherence: -1, lexis: '7.3', grammar: 6.2 } }, { taskNo: 2, wordCount: 100 });
  assert.equal(clamped.criteria.task, 9);
  assert.equal(clamped.criteria.coherence, 0);
  assert.equal(clamped.criteria.lexis, 7.5);
  assert.equal(clamped.criteria.grammar, 6);
  assert.throws(() => ai.normalizeWritingTaskAi({ feedback: 'no scores' }), /did not include Writing band scores/);
});

test('Writing band weighting: Task 1 × 1/3 + Task 2 × 2/3 rounded to nearest 0.5', () => {
  assert.equal(ai.combineWritingBands(6, 7), 6.5); // 6.666… → 6.5
  assert.equal(ai.combineWritingBands(5.5, 6.5), 6); // 6.166… → 6.0
  assert.equal(ai.combineWritingBands(7, 7), 7);
});

test('Speaking AI normalisation averages the four criteria and keeps transcript', () => {
  const r = ai.normalizeSpeakingAi({
    band: 9,
    criteria: { fluency: 6.5, lexis: 7.0, grammar: 6.5, pronunciation: 7.5 },
    strengths: ['Good topic vocabulary'],
    improvements: ['Reduce hesitation'],
    feedback: 'Fluent and clear.',
    transcript: 'Part 1: I live in a city…',
  });
  assert.equal(r.band, 7); // 27.5 / 4 = 6.875 → 7.0
  assert.equal(r.kind, 'speaking');
  assert.equal(r.transcript, 'Part 1: I live in a city…');
  assert.equal(r.criteria.pronunciation, 7.5);
  assert.throws(() => ai.normalizeSpeakingAi({ criteria: null, band: null }), /did not include Speaking band scores/);
});

test('callOpenRouter sends the expected request and maps common HTTP errors', async () => {
  let captured = null;
  const okFetch = async (url, init) => {
    captured = { url, init };
    return new Response(JSON.stringify({
      model: 'google/gemini-3.1-flash-lite',
      choices: [{ message: { content: '{"band": 6.5}' } }],
      usage: { total_tokens: 42 },
    }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  };
  const res = await ai.callOpenRouter({
    apiKey: 'sk-or-test', model: ai.DEFAULT_AI_MODEL, messages: [{ role: 'user', content: 'hi' }],
    reasoning: { effort: 'high' }, responseFormat: { type: 'json_object' }, fetchImpl: okFetch,
  });
  assert.equal(ai.DEFAULT_AI_MODEL, 'google/gemini-3.1-flash-lite');
  assert.equal(captured.url, ai.OPENROUTER_CHAT_URL);
  assert.equal(captured.init.headers.Authorization, 'Bearer sk-or-test');
  const sent = JSON.parse(captured.init.body);
  assert.equal(sent.model, 'google/gemini-3.1-flash-lite');
  assert.deepEqual(sent.reasoning, { effort: 'high' });
  assert.deepEqual(sent.response_format, { type: 'json_object' });
  assert.equal(res.text, '{"band": 6.5}');
  assert.equal(res.usage.total_tokens, 42);

  const errFetch = (status, body) => async () => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
  await assert.rejects(() => ai.callOpenRouter({ apiKey: 'k', messages: [], fetchImpl: errFetch(401, { error: { message: 'bad key' } }) }), /rejected the API key \(401\)/);
  await assert.rejects(() => ai.callOpenRouter({ apiKey: 'k', messages: [], fetchImpl: errFetch(402, { error: { message: 'credits' } }) }), /insufficient credits \(402\)/);
  await assert.rejects(() => ai.callOpenRouter({ apiKey: 'k', model: 'bad/model', messages: [], fetchImpl: errFetch(404, { error: { message: 'not found' } }) }), /bad\/model.*not found/);
  await assert.rejects(() => ai.callOpenRouter({ apiKey: '', messages: [] }), /API key is missing/);
});

test('gradeWritingAttempt grades both tasks, keeps the 1/3–2/3 weight and handles empty tasks without an API call', async () => {
  const testData = {
    writing: {
      tasks: [
        { id: 1, prompt: 'The chart shows…', instructions: ['Summarise…'], image: '/img/t1.png', minWords: 150 },
        { id: 2, prompt: 'Some people think…', instructions: [], minWords: 250 },
      ],
    },
  };
  const longText = 'This is a full practice answer with enough words to be assessed by the model for the writing task. '.repeat(4);
  const attempt = { scope: undefined, writing: { responses: { 1: longText, 2: longText } } };
  const calls = [];
  const mockChat = async ({ messages, reasoning, responseFormat, maxTokens }) => {
    const text = messages[1].content[0].text;
    calls.push({ text, content: messages[1].content, reasoning, responseFormat, maxTokens });
    if (text.includes('Writing Task 1')) {
      return { text: JSON.stringify({ criteria: { task: 6, coherence: 6, lexis: 6.5, grammar: 6 }, strengths: ['s1'], improvements: ['i1'], feedback: 't1 feedback' }), model: 'mock-model' };
    }
    return { text: JSON.stringify({ criteria: { task: 7, coherence: 7, lexis: 7, grammar: 7 }, strengths: ['s2'], improvements: ['i2'], feedback: 't2 feedback' }), usage: { total_tokens: 10 } };
  };
  const failedImageFetch = async () => ({ ok: false, status: 404 });
  const res = await ai.gradeWritingAttempt(testData, attempt, { apiKey: 'k', model: 'mock-model' }, { callChat: mockChat, fetchImpl: failedImageFetch });
  assert.equal(calls.length, 2);
  assert.deepEqual(calls[0].reasoning, { effort: 'high' });
  assert.deepEqual(calls[0].responseFormat, { type: 'json_object' });
  assert.ok(calls[0].maxTokens >= 6000);
  assert.equal(res.kind, 'writing');
  assert.equal(res.tasks[1].band, 6);
  assert.equal(res.tasks[2].band, 7);
  assert.equal(res.band, 6.5); // 6/3 + 7*2/3 = 6.667 → 6.5
  assert.match(calls[0].text, /Task 1 image could not be loaded/i);
  assert.equal(res.feedback, 't1 feedback t2 feedback');

  // Single-task practice only grades that task.
  calls.length = 0;
  const partAttempt = { scope: 'part', partNo: 2, writing: { responses: { 2: longText } } };
  const partRes = await ai.gradeWritingAttempt(testData, partAttempt, { apiKey: 'k', model: 'mock-model' }, { callChat: mockChat });
  assert.equal(calls.length, 1);
  assert.match(calls[0].text, /Writing Task 2/);
  assert.equal(partRes.band, 7);
  assert.deepEqual(Object.keys(partRes.tasks), ['2']);

  // Empty Task 2 returns Band 0 and does not call the model.
  calls.length = 0;
  const emptyAttempt = { writing: { responses: { 1: longText, 2: '' } } };
  const emptyRes = await ai.gradeWritingAttempt(testData, emptyAttempt, { apiKey: 'k', model: 'mock-model' }, { callChat: mockChat, fetchImpl: failedImageFetch });
  assert.equal(calls.length, 1);
  assert.equal(emptyRes.tasks[2].band, 0);
  assert.equal(emptyRes.band, ai.combineWritingBands(6, 0));
});

test('gradeSpeakingAttempt builds multimodal audio messages and returns criteria + transcript', async () => {
  const testData = {
    speaking: {
      parts: [
        { id: 'part1', label: 'Part 1', subtitle: 'Interview', topics: [{ title: 'Food', questions: ['What food do you like?'] }] },
        { id: 'part2', label: 'Part 2', subtitle: 'Long turn', cueTitle: 'Describe a law.', bullets: ['what it was', 'why it was good'], finalPrompt: 'and explain why.' },
        { id: 'part3', label: 'Part 3', subtitle: 'Discussion', topics: [{ title: 'Rules', questions: ['Are rules important?'] }] },
      ],
    },
  };
  const attempt = { scope: 'part', partNo: 2, speaking: { notes: 'good law, safety' } };
  const audio = [{ label: 'Part 2 · long turn', blob: new Blob(['fake-audio'], { type: 'audio/webm' }) }];
  let captured = null;
  const mockChat = async (payload) => {
    captured = payload;
    return {
      text: JSON.stringify({
        criteria: { fluency: 6.5, lexis: 7, grammar: 6.5, pronunciation: 7 },
        strengths: ['Clear structure'],
        improvements: ['More linking'],
        feedback: 'Good long turn.',
        transcript: 'I want to talk about a law…',
      }),
      model: 'mock-model',
    };
  };
  const fakeEncode = async () => ({ base64: 'UklGRg==', bytes: new Uint8Array(128 * 1024), seconds: 42 });
  const res = await ai.gradeSpeakingAttempt(testData, attempt, audio, { apiKey: 'k', model: 'mock-model' }, { callChat: mockChat, encodeAudio: fakeEncode });
  assert.equal(res.kind, 'speaking');
  assert.equal(res.band, 7); // (6.5 + 7 + 6.5 + 7) / 4 = 6.75 → 7.0
  assert.equal(res.criteria.fluency, 6.5);
  assert.equal(res.transcript, 'I want to talk about a law…');
  assert.equal(res.audio.recordings, 1);
  assert.match(captured.messages[1].content[0].text, /Describe a law/);
  assert.match(captured.messages[1].content[0].text, /good law, safety/);
  const audioPart = captured.messages[1].content.find((p) => p.type === 'input_audio');
  assert.equal(audioPart.input_audio.format, 'wav');
  assert.equal(audioPart.input_audio.data, 'UklGRg==');

  await assert.rejects(() => ai.gradeSpeakingAttempt(testData, attempt, [], { apiKey: 'k', model: 'm' }, { callChat: mockChat }), /No audio recording/);
});

test('getAiSettings defaults to OpenRouter when no build key is embedded (test environment)', () => {
  localStorage.clear();
  const s = ai.getAiSettings();
  assert.equal(s.provider, 'openrouter');
  assert.equal(s.embedded, false);
  assert.equal(ai.isAiConfigured(s), false);
});

test('callGemini translates system, image and audio parts into generateContent and parses thought-free text', async () => {
  let captured = null;
  const fetchMock = async (url, init) => {
    captured = { url, init };
    return new Response(JSON.stringify({
      modelVersion: 'gemini-3.1-flash-lite',
      candidates: [{
        finishReason: 'STOP',
        content: { parts: [
          { text: 'hidden reasoning', thought: true },
          { text: '{"band": 7.5, "criteria": {"fluency": 7.5}}' },
        ] },
      }],
      usageMetadata: { promptTokenCount: 120, candidatesTokenCount: 30, thoughtsTokenCount: 200, totalTokenCount: 350 },
    }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  };
  const res = await ai.callGemini({
    apiKey: 'gem-key',
    model: ai.DEFAULT_GEMINI_MODEL,
    maxTokens: 8000,
    temperature: 0.1,
    reasoning: { effort: 'high' },
    responseFormat: { type: 'json_object' },
    messages: [
      { role: 'system', content: 'You are an IELTS examiner.' },
      { role: 'user', content: [
        { type: 'text', text: 'Grade this.' },
        { type: 'image_url', image_url: { url: 'data:image/png;base64,QUJD' } },
        { type: 'input_audio', input_audio: { data: 'UklGRg==', format: 'wav' } },
      ] },
    ],
    fetchImpl: fetchMock,
  });
  assert.equal(captured.url, `${ai.GEMINI_API_BASE}/${ai.DEFAULT_GEMINI_MODEL}:generateContent`);
  assert.equal(captured.init.headers['x-goog-api-key'], 'gem-key');
  const body = JSON.parse(captured.init.body);
  assert.equal(body.systemInstruction.parts[0].text, 'You are an IELTS examiner.');
  assert.equal(body.contents.length, 1);
  assert.equal(body.contents[0].role, 'user');
  assert.deepEqual(body.contents[0].parts[0], { text: 'Grade this.' });
  assert.deepEqual(body.contents[0].parts[1], { inline_data: { mime_type: 'image/png', data: 'QUJD' } });
  assert.deepEqual(body.contents[0].parts[2], { inline_data: { mime_type: 'audio/wav', data: 'UklGRg==' } });
  assert.equal(body.generationConfig.responseMimeType, 'application/json');
  assert.equal(body.generationConfig.maxOutputTokens, 8000);
  assert.deepEqual(body.generationConfig.thinkingConfig, { thinkingLevel: 'high' });
  assert.equal(res.text, '{"band": 7.5, "criteria": {"fluency": 7.5}}');
  assert.equal(res.provider, 'google');
  assert.equal(res.model, 'gemini-3.1-flash-lite');
  assert.equal(res.usage.total_tokens, 350);
  assert.equal(res.usage.reasoning_tokens, 200);
});

test('callGemini maps errors and empty responses', async () => {
  const err = (status, body) => async () => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
  await assert.rejects(() => ai.callGemini({ apiKey: 'k', messages: [], fetchImpl: err(400, { error: { code: 400, message: 'API key not valid. Please pass a valid API key.', status: 'INVALID_ARGUMENT' } }) }), /rejected the API key \(400\)/);
  await assert.rejects(() => ai.callGemini({ apiKey: 'k', messages: [], fetchImpl: err(403, { error: { code: 403, message: 'quota exceeded', status: 'PERMISSION_DENIED' } }) }), /quota or billing limit reached/);
  await assert.rejects(() => ai.callGemini({ apiKey: 'k', messages: [], fetchImpl: err(429, { error: { code: 429, message: 'Resource exhausted' } }) }), /rate-limited|quota is exhausted \(429\)/);
  await assert.rejects(() => ai.callGemini({ apiKey: 'k', model: 'gemini-404', messages: [], fetchImpl: err(404, { error: { code: 404, message: 'not found' } }) }), /gemini-404.*not found/);
  const maxTokens = async () => new Response(JSON.stringify({ candidates: [{ finishReason: 'MAX_TOKENS', content: { parts: [{ text: 'thinking...', thought: true }] } }] }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  await assert.rejects(() => ai.callGemini({ apiKey: 'k', messages: [], fetchImpl: maxTokens }), /ran out of output tokens/);
  const blocked = async () => new Response(JSON.stringify({ promptFeedback: { blockReason: 'SAFETY' } }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  await assert.rejects(() => ai.callGemini({ apiKey: 'k', messages: [], fetchImpl: blocked }), /blocked this request \(SAFETY\)/);
  await assert.rejects(() => ai.callGemini({ apiKey: '', messages: [] }), /API key is missing/);
});

test('callAiChat routes by provider: google → Gemini, openrouter → OpenRouter', async () => {
  const calls = [];
  const fetchMock = async (url, init) => {
    calls.push({ url, init });
    if (url.includes('generativelanguage.googleapis.com')) {
      return new Response(JSON.stringify({ candidates: [{ finishReason: 'STOP', content: { parts: [{ text: '{"ok": true}' }] } }] }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
    return new Response(JSON.stringify({ choices: [{ message: { content: '{"ok": false}' } }] }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  };
  const g = await ai.callAiChat({ provider: 'google', apiKey: 'gem', model: 'gemini-3.1-flash-lite', messages: [{ role: 'user', content: 'hi' }], fetchImpl: fetchMock });
  assert.equal(g.provider, 'google');
  assert.match(calls[0].url, /generativelanguage\.googleapis\.com/);
  const o = await ai.callAiChat({ provider: 'openrouter', apiKey: 'or', model: 'google/gemini-3.1-flash-lite', messages: [{ role: 'user', content: 'hi' }], fetchImpl: fetchMock });
  assert.equal(o.provider, 'openrouter');
  assert.match(calls[1].url, /openrouter\.ai/);
});
