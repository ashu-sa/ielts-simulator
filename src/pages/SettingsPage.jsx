import React, { useState } from 'react';
import {
  Bot, CheckCircle2, Eye, EyeOff, KeyRound, Loader2, RefreshCw, Save, ShieldCheck, Sparkles, Trash2, TriangleAlert,
} from 'lucide-react';
import {
  AI_MODEL_PRESETS, DEFAULT_AI_MODEL, getAiSettings, isAiConfigured, saveAiSettings, testAiConnection,
} from '../lib/ai.js';

export default function SettingsPage() {
  const initial = getAiSettings();
  const [apiKey, setApiKey] = useState(initial.apiKey);
  const [model, setModel] = useState(initial.model);
  const [auto, setAuto] = useState(initial.auto !== false);
  const [enabled, setEnabled] = useState(initial.enabled !== false);
  const [showKey, setShowKey] = useState(false);
  const [saved, setSaved] = useState(initial);
  const [notice, setNotice] = useState(null);
  const [testState, setTestState] = useState({ status: 'idle', message: '' });

  const dirty = apiKey.trim() !== saved.apiKey || model.trim() !== saved.model || auto !== saved.auto || enabled !== saved.enabled;
  const configured = isAiConfigured({ apiKey: apiKey.trim(), model: model.trim() || DEFAULT_AI_MODEL, auto, enabled });

  const handleSave = () => {
    const next = saveAiSettings({ apiKey, model, auto, enabled });
    setSaved(next);
    setApiKey(next.apiKey);
    setModel(next.model);
    setNotice({ type: 'success', text: next.apiKey ? 'AI settings saved on this device.' : 'AI settings saved. Add an API key to enable AI grading.' });
    setTestState({ status: 'idle', message: '' });
  };

  const handleTest = async () => {
    setNotice(null);
    if (!apiKey.trim()) {
      setTestState({ status: 'error', message: 'Enter your OpenRouter API key first.' });
      return;
    }
    setTestState({ status: 'loading', message: 'Contacting OpenRouter…' });
    try {
      const res = await testAiConnection({ apiKey: apiKey.trim(), model: model.trim() || DEFAULT_AI_MODEL });
      setTestState({ status: 'success', message: `Connection works — ${res.model} replied “${res.reply || 'OK'}”.` });
    } catch (err) {
      setTestState({ status: 'error', message: err?.message || 'Connection test failed.' });
    }
  };

  const handleRemoveKey = () => {
    const next = saveAiSettings({ apiKey: '' });
    setSaved(next);
    setApiKey('');
    setNotice({ type: 'success', text: 'API key removed from this device.' });
    setTestState({ status: 'idle', message: '' });
  };

  return (
    <div className="settings-page">
      <div className="page-head">
        <div>
          <div className="eyebrow">AI examiner</div>
          <h1>AI grading settings</h1>
          <p className="page-sub">Connect your own OpenRouter API key so an AI model can grade your IELTS Writing and Speaking. Everything runs from this device.</p>
        </div>
        <div className={`settings-status ${configured && enabled ? 'on' : 'off'}`}>
          <span className="live-dot" />
          {configured && enabled ? 'AI grading ready' : 'AI grading off'}
        </div>
      </div>

      {notice && (
        <div className={`settings-notice ${notice.type === 'error' ? 'error' : 'success'}`} role="status">
          {notice.type === 'error' ? <TriangleAlert size={16} /> : <CheckCircle2 size={16} />}
          <span>{notice.text}</span>
        </div>
      )}

      <div className="settings-grid">
        <section className="panel settings-card">
          <div className="panel-head">
            <div>
              <div className="eyebrow">Connection</div>
              <h2>OpenRouter API key</h2>
            </div>
            <span className="settings-provider-pill"><Bot size={15} /> OpenRouter</span>
          </div>

          <label className="settings-field" htmlFor="ai-key">
            <span>API key</span>
            <div className="settings-key-row">
              <div className="settings-key-input">
                <KeyRound size={16} />
                <input
                  id="ai-key"
                  type={showKey ? 'text' : 'password'}
                  value={apiKey}
                  onChange={(e) => { setApiKey(e.target.value); setTestState({ status: 'idle', message: '' }); }}
                  placeholder="sk-or-v1-…"
                  autoComplete="off"
                  spellCheck="false"
                  aria-describedby="ai-key-help"
                />
                <button type="button" className="icon-btn" onClick={() => setShowKey((s) => !s)} aria-label={showKey ? 'Hide API key' : 'Show API key'} title={showKey ? 'Hide key' : 'Show key'}>
                  {showKey ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
              {saved.apiKey ? (
                <button type="button" className="btn btn-outline btn-sm" onClick={handleRemoveKey}><Trash2 size={14} /> Remove key</button>
              ) : null}
            </div>
            <small id="ai-key-help">Create a key at openrouter.ai/keys and paste it here. The key is stored only in this browser’s local storage (not on GitHub and not in your results).</small>
          </label>

          <label className="settings-field" htmlFor="ai-model">
            <span>Model</span>
            <input
              id="ai-model"
              className="settings-text-input"
              value={model}
              onChange={(e) => { setModel(e.target.value); setTestState({ status: 'idle', message: '' }); }}
              list="ai-model-presets"
              placeholder={DEFAULT_AI_MODEL}
              autoComplete="off"
              spellCheck="false"
            />
            <datalist id="ai-model-presets">
              {AI_MODEL_PRESETS.map((p) => <option key={p.id} value={p.id}>{p.label} — {p.note}</option>)}
            </datalist>
            <div className="settings-model-presets">
              {AI_MODEL_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className={`settings-preset ${model.trim() === p.id ? 'active' : ''}`}
                  onClick={() => { setModel(p.id); setTestState({ status: 'idle', message: '' }); }}
                  title={p.id}
                >
                  <strong>{p.label}</strong>
                  <small>{p.note}</small>
                </button>
              ))}
            </div>
            <small>The model must support <strong>audio input</strong> for Speaking grading and <strong>image input</strong> for Writing Task 1. Gemini 2.5 Flash is the recommended default; you can paste any OpenRouter model ID.</small>
          </label>

          <div className="settings-toggles">
            <label className="settings-toggle">
              <input type="checkbox" checked={enabled} onChange={(e) => setEnabled(e.target.checked)} />
              <span>
                <strong>Enable AI grading</strong>
                <small>Use the AI examiner for Writing and Speaking results.</small>
              </span>
            </label>
            <label className="settings-toggle">
              <input type="checkbox" checked={auto} onChange={(e) => setAuto(e.target.checked)} />
              <span>
                <strong>Grade automatically after submit</strong>
                <small>When enabled, a saved Writing or Speaking result is sent for AI grading as soon as you open its result page. Turn off to grade only when you click “Grade with AI”.</small>
              </span>
            </label>
          </div>

          <div className="settings-actions">
            <button type="button" className="btn btn-accent" onClick={handleSave} disabled={!dirty}>
              <Save size={15} /> {dirty ? 'Save settings' : 'Saved'}
            </button>
            <button type="button" className="btn btn-outline" onClick={handleTest} disabled={testState.status === 'loading' || !apiKey.trim()}>
              {testState.status === 'loading' ? <Loader2 size={15} className="ai-spin" /> : <RefreshCw size={15} />}
              {testState.status === 'loading' ? 'Testing…' : 'Test connection'}
            </button>
          </div>
          {testState.message && (
            <div className={`settings-test-result ${testState.status}`} role="status">
              {testState.status === 'success' ? <CheckCircle2 size={16} /> : testState.status === 'error' ? <TriangleAlert size={16} /> : <Loader2 size={16} className="ai-spin" />}
              <span>{testState.message}</span>
            </div>
          )}
        </section>

        <aside className="settings-side">
          <section className="panel settings-card">
            <div className="eyebrow">How it grades</div>
            <h2><Sparkles size={18} /> AI examiner workflow</h2>
            <ul className="settings-list">
              <li><strong>Writing:</strong> each task is graded on Task Achievement/Response, Coherence &amp; Cohesion, Lexical Resource and Grammatical Range &amp; Accuracy. The Task 1 chart is sent with your answer. Task 1 counts ⅓ and Task 2 counts ⅔.</li>
              <li><strong>Speaking:</strong> your recordings are converted to WAV in the browser and sent with the questions and your Part 2 notes. The AI model transcribes your speech and grades Fluency &amp; Coherence, Lexical Resource, Grammar and Pronunciation.</li>
              <li><strong>Results:</strong> AI grades replace the practice band for that attempt, so best bands, part aggregation and mock reports update automatically. The offline Writing estimate / Speaking self-rating stays as a fallback and comparison.</li>
              <li><strong>No recording:</strong> AI Speaking grading needs audio. Part 2 starts recording automatically once microphone access is granted; use the Record button in Part 1 or Part 3 too.</li>
            </ul>
          </section>

          <section className="panel settings-card">
            <div className="eyebrow">Privacy &amp; costs</div>
            <h2><ShieldCheck size={18} /> Local key, direct requests</h2>
            <ul className="settings-list">
              <li>Your API key stays in this browser and is sent only to <code>openrouter.ai</code> with your grading requests.</li>
              <li>Writing answers (and Task 1 image) and Speaking recordings are sent to OpenRouter only when a grade is requested. Audio blobs are deleted from local storage after a successful grade.</li>
              <li>Usage is billed to your own OpenRouter account. Grading a full Writing test makes two requests; Speaking makes one multimodal request.</li>
              <li>AI bands are practice estimates, not official IELTS scores. AI models can make mistakes — always compare with the official descriptors and sample answers.</li>
              <li>Only share this device/browser with people you trust: anyone using it can spend your OpenRouter credits.</li>
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}
