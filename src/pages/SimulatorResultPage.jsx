import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, Headphones, KeyRound, Loader2, Mic, Play, RefreshCw,
  Settings, Sparkles, Target, Trash2, TriangleAlert, Video,
} from 'lucide-react';
import BandRing from '../components/BandRing.jsx';
import Modal from '../components/Modal.jsx';
import { getSimulatorVideo } from '../data/speakingSimulator.js';
import { CRITERIA_SHORT } from '../lib/labels.js';
import { bandColor, formatDateTime } from '../lib/format.js';
import { getBandDescriptor } from '../lib/band.js';
import { deleteSimulatorAttempt, getSimulatorAttempt } from '../lib/simulatorStorage.js';
import { loadSpeakingAudio } from '../lib/speakingAudio.js';
import { useSimulatorGrading } from '../lib/useSimulatorGrading.js';

function mmss(sec) {
  const s = Math.max(0, Math.round(Number(sec) || 0));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function sourceLabel(source) {
  if (source === 'youtube-captions') return 'YouTube captions';
  if (source === 'whisper-base.en') return 'AI transcription of video audio';
  return 'Examiner transcript unavailable';
}

function ExaminerTranscript({ attempt, video }) {
  const segs = attempt.examinerSegments?.length ? attempt.examinerSegments : (video?.segments || []);
  const text = attempt.examinerTranscript || video?.transcript || '';
  if (segs.length) {
    return (
      <div className="sim-examiner-lines">
        {segs.map((s, i) => (
          <p key={`${s.t}-${i}`}><span>{mmss(s.t)}</span>{s.text}</p>
        ))}
      </div>
    );
  }
  if (text) return <p className="sim-transcript-text">{text}</p>;
  return <p className="muted-note">No examiner transcript is available for this video. The AI analysis focuses on your recorded answers.</p>;
}

function RecordedAnswers({ recordings, audioUrls }) {
  if (!recordings.length) {
    return <p className="muted-note">No voice answers were recorded for this session.</p>;
  }
  return (
    <div className="sim-segment-list">
      {recordings.map((r) => (
        <div className="sim-segment-item" key={r.id}>
          <div className="sim-segment-head">
            <span className="sim-segment-num"><Play size={12} fill="currentColor" /></span>
            <div>
              <strong>{r.label || 'Answer'}</strong>
              <small>at {mmss(r.startSec)} · {Math.round(r.seconds || 0)}s</small>
            </div>
          </div>
          {audioUrls[r.id]
            ? <audio controls src={audioUrls[r.id]} preload="metadata" />
            : <small className="muted-note">Playback is unavailable for this recording.</small>}
        </div>
      ))}
    </div>
  );
}

function AiAnalysisBanner({ attempt, state, onRegrade }) {
  const status = state?.status || 'idle';
  const ai = state?.ai;
  const recs = attempt.speaking?.recordingsCount || 0;
  const model = ai?.model || attempt.ai?.model || 'OpenRouter model';

  if (status === 'disabled') {
    return (
      <div className="ai-banner ai-disabled">
        <span className="ai-banner-icon"><KeyRound size={19} /></span>
        <div className="ai-banner-main">
          <strong>AI analysis is off</strong>
          <span>Add your OpenRouter API key in Settings to have the AI examiner analyse both sides of this session (examiner questions + your {recs} recorded answer{recs === 1 ? '' : 's'}) and grade your Speaking. Your recordings are saved on this device until then.</span>
        </div>
        <Link to="/settings" className="btn btn-outline btn-sm"><Settings size={14} /> AI settings</Link>
      </div>
    );
  }
  if (status === 'idle') {
    return (
      <div className="ai-banner ai-idle">
        <span className="ai-banner-icon"><Sparkles size={19} /></span>
        <div className="ai-banner-main">
          <strong>Grade this Speaking Simulator session with AI</strong>
          <span>Send the examiner transcript and your {recs} recorded answer{recs === 1 ? '' : 's'} to <code>{model}</code> on OpenRouter. AI will analyse both sides of the conversation, transcribe your speech and score the four IELTS criteria.</span>
        </div>
        <button type="button" className="btn btn-accent btn-sm" onClick={() => onRegrade?.()}><Sparkles size={14} /> Grade with AI</button>
      </div>
    );
  }
  if (status === 'running' || status === 'pending') {
    return (
      <div className="ai-banner ai-running" role="status" aria-live="polite">
        <span className="ai-banner-icon"><Loader2 size={20} className="ai-spin" /></span>
        <div className="ai-banner-main">
          <strong>AI examiner is analysing both sides of the conversation…</strong>
          <span>Reading the examiner’s questions and listening to your recorded answers to grade Fluency &amp; Coherence, Lexical Resource, Grammar and Pronunciation. This usually takes 20–60 seconds. Model: <code>{model}</code></span>
        </div>
      </div>
    );
  }
  if (status === 'error') {
    const message = state?.error || attempt.ai?.error || 'AI analysis failed.';
    return (
      <div className="ai-banner ai-error" role="alert">
        <span className="ai-banner-icon"><TriangleAlert size={20} /></span>
        <div className="ai-banner-main">
          <strong>AI analysis failed</strong>
          <span>{message}</span>
          <small>Your recorded answers are still saved on this device, so you can retry.</small>
        </div>
        <div className="ai-banner-actions">
          <button type="button" className="btn btn-accent btn-sm" onClick={() => onRegrade?.()}><RefreshCw size={14} /> Retry AI grading</button>
          <Link to="/settings" className="btn btn-outline btn-sm"><Settings size={14} /> Settings</Link>
        </div>
      </div>
    );
  }
  if (status === 'done' && ai) {
    return (
      <div className="ai-banner ai-done">
        <span className="ai-banner-icon"><CheckCircle2 size={20} /></span>
        <div className="ai-banner-main">
          <strong>AI graded · Band {Number(ai.band).toFixed(1)} <small className="ai-model-pill">{ai.model}</small></strong>
          <span>
            Analysed both sides — examiner transcript + {ai.audio?.recordings || recs} recorded answer{(ai.audio?.recordings || recs) === 1 ? '' : 's'}{ai.audio?.seconds ? ` (~${Math.round(ai.audio.seconds)}s spoken)` : ''}
            {ai.audio?.truncated ? ` · ${ai.audio.skipped} recording(s) shortened/omitted for upload size` : ''}
            {' '}· {formatDateTime(ai.gradedAt)} · <strong>AI practice estimate, not an official IELTS score.</strong>
          </span>
        </div>
        <div className="ai-banner-actions">
          <button type="button" className="btn btn-outline btn-sm" onClick={() => onRegrade?.()}><RefreshCw size={14} /> Regrade</button>
        </div>
      </div>
    );
  }
  return null;
}

export default function SimulatorResultPage() {
  const { attemptId } = useParams();
  const navigate = useNavigate();
  const [attempt, setAttempt] = useState(() => getSimulatorAttempt(attemptId));
  useEffect(() => { setAttempt(getSimulatorAttempt(attemptId)); }, [attemptId]);
  const grade = useSimulatorGrading(attempt, setAttempt);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [audioUrls, setAudioUrls] = useState({});

  useEffect(() => {
    let cancelled = false;
    const urls = [];
    loadSpeakingAudio(attemptId).then((items) => {
      if (cancelled) return;
      const map = {};
      (items || []).forEach((it) => {
        if (it?.blob) {
          const url = URL.createObjectURL(it.blob);
          urls.push(url);
          map[it.id] = url;
        }
      });
      setAudioUrls(map);
    }).catch(() => {});
    return () => {
      cancelled = true;
      urls.forEach((u) => { try { URL.revokeObjectURL(u); } catch { /* ignore */ } });
    };
  }, [attemptId]);

  const video = attempt ? getSimulatorVideo(attempt.videoId) : null;
  if (!attempt) {
    return (
      <div className="empty-state">
        <div className="empty-icon"><Video size={26} /></div>
        <h2>Simulator result not found</h2>
        <p>This session may have been deleted or was saved in another browser.</p>
        <Link to="/speaking-simulator" className="btn btn-primary">Back to Speaking Simulator</Link>
      </div>
    );
  }

  const ai = attempt.ai?.status === 'done' && attempt.ai.kind === 'simulator' ? attempt.ai : null;
  const recordings = attempt.speaking?.recordings || [];
  const recCount = recordings.length;
  const speechSec = Math.round(attempt.speaking?.totalSpeechSec || 0);
  const source = attempt.transcriptSource || video?.transcriptSource || 'none';

  const handleDelete = () => {
    deleteSimulatorAttempt(attempt.id);
    setDeleteOpen(false);
    navigate('/speaking-simulator', { replace: true });
  };

  return (
    <div className="result-page sim-result-page">
      <div className="result-topline">
        <Link to="/speaking-simulator" className="back-link"><ArrowLeft size={15} /> Speaking Simulator</Link>
        <div className="result-topline-actions">
          <span className="result-section-chip"><Mic size={14} /> Speaking Simulator · {attempt.videoTitle}</span>
          <button type="button" className="result-delete-btn" onClick={() => setDeleteOpen(true)}><Trash2 size={14} /> Delete result</button>
        </div>
      </div>

      <AiAnalysisBanner attempt={attempt} state={grade.state} onRegrade={grade.run} />

      <section className="result-hero speaking-hero sim-result-hero">
        <div className="result-hero-copy">
          <div className="eyebrow">Speaking Simulator · AI analyses both sides</div>
          <h1>{ai ? 'Session analysed.' : 'Session recorded.'}</h1>
          <p className="result-sub">
            {attempt.videoTitle} · {formatDateTime(attempt.date)} · {recCount} recorded answer{recCount === 1 ? '' : 's'} · {speechSec}s spoken
            {ai ? ` · AI graded by ${ai.model}` : ''}
          </p>
          {ai ? (
            <div className="result-score-line">
              {CRITERIA_SHORT.map((c) => (
                <div key={c.key}><strong>{Number(ai.criteria[c.key]).toFixed(1)}</strong><span>{c.label}</span></div>
              ))}
              <div><strong>{getBandDescriptor(attempt.band)}</strong><span>AI descriptor</span></div>
            </div>
          ) : (
            <div className="result-score-line">
              <div><strong>{recCount}</strong><span>recorded answers</span></div>
              <div><strong>{speechSec}s</strong><span>voice captured</span></div>
              <div><strong>{mmss(attempt.durationSec)}</strong><span>video session</span></div>
            </div>
          )}
          <div className="readiness-box subtle">
            {ai ? <Sparkles size={17} /> : <Headphones size={17} />}
            <div>
              <strong>{ai ? 'AI-graded practice band — not an official IELTS score' : 'Recorded — waiting for AI analysis'}</strong>
              <span>{ai
                ? `Graded by ${ai.model} on ${formatDateTime(ai.gradedAt)}. The AI model compared the examiner’s questions from the video with your ${ai.audio?.recordings || recCount} recorded answer${(ai.audio?.recordings || recCount) === 1 ? '' : 's'} and scored Fluency & Coherence, Lexical Resource, Grammar and Pronunciation.`
                : 'Your voice was captured automatically while you spoke. Once AI grading runs, this page shows the analysis of both the examiner and your answers, the four criterion scores, a question-by-question breakdown and your transcript.'}</span>
            </div>
          </div>
          <div className="hero-actions">
            <Link to="/speaking-simulator" className="btn btn-ghost-dark"><ArrowLeft size={16} /> Speaking Simulator</Link>
            <Link to={`/speaking-simulator/${attempt.videoId}`} className="btn btn-light"><RefreshCw size={16} /> Retake this video</Link>
            <a href={attempt.videoUrl || video?.url} target="_blank" rel="noreferrer" className="btn btn-ghost-dark"><ExternalLink size={16} /> Watch on YouTube</a>
          </div>
        </div>
        <div className="result-hero-ring">
          <BandRing value={attempt.band} size={210} stroke={13} label="speaking band" sublabel={ai ? 'AI graded' : 'awaiting AI'} color="#87d8ff" track="rgba(255,255,255,.13)" />
          <span className="ring-caption">{ai ? 'AI examiner · both sides analysed' : 'AI grade appears after analysis'}</span>
        </div>
      </section>

      {ai && (
        <>
          <section className="panel sim-interaction-panel">
            <div className="panel-head">
              <div>
                <div className="eyebrow"><Sparkles size={14} /> Both sides analysed</div>
                <h2>Examiner ↔ You · interaction analysis</h2>
              </div>
            </div>
            {ai.interactionAnalysis && (
              <div className="sim-interaction-callout">
                <strong>How the conversation went</strong>
                <p>{ai.interactionAnalysis}</p>
              </div>
            )}
            {ai.feedback && <p className="ai-feedback-summary">{ai.feedback}</p>}
            <div className="feedback-grid">
              <div className="feedback-col good">
                <h4><CheckCircle2 size={16} /> Strengths · AI examiner</h4>
                <ul>{(ai.strengths || []).map((s, i) => <li key={i}>{s}</li>)}</ul>
              </div>
              <div className="feedback-col improve">
                <h4><Target size={16} /> How to raise it</h4>
                <ul>{(ai.improvements || []).map((s, i) => <li key={i}>{s}</li>)}</ul>
              </div>
            </div>
          </section>

          <div className="result-grid">
            <section className="panel">
              <div className="panel-head"><div><div className="eyebrow">AI examiner scores</div><h2>Speaking criterion breakdown</h2></div></div>
              <div className="speaking-rating-list">
                {CRITERIA_SHORT.map((c) => (
                  <div className="speaking-rating-row" key={c.key}>
                    <div className="speaking-rating-head"><div><strong>{c.label}</strong><span>{c.hint}</span></div><b>{Number(ai.criteria[c.key]).toFixed(1)}</b></div>
                    <div className="bar-track"><div className="bar-fill" style={{ width: `${(ai.criteria[c.key] / 9) * 100}%`, background: 'var(--sky)' }} /></div>
                  </div>
                ))}
              </div>
            </section>
            <section className="panel">
              <div className="panel-head"><div><div className="eyebrow">Your side</div><h2>Recorded answers</h2></div></div>
              <RecordedAnswers recordings={recordings} audioUrls={audioUrls} />
            </section>
          </div>

          <section className="panel sim-qb-panel">
            <div className="panel-head">
              <div>
                <div className="eyebrow"><Sparkles size={14} /> Question-by-question</div>
                <h2>What the examiner asked vs what you said</h2>
              </div>
            </div>
            {(ai.questionBreakdown || []).length === 0 ? (
              <p className="muted-note">The AI model did not return a per-question breakdown for this session. See the interaction analysis and transcripts below.</p>
            ) : (
              <div className="sim-qb-list">
                {ai.questionBreakdown.map((item, i) => (
                  <div className="sim-qb-card" key={i}>
                    {item.examiner && <div className="sim-qb-row examiner"><span className="sim-qb-tag">Examiner</span><p>{item.examiner}</p></div>}
                    {item.candidate && <div className="sim-qb-row candidate"><span className="sim-qb-tag">You</span><p>{item.candidate}</p></div>}
                    {item.comment && <div className="sim-qb-row comment"><span className="sim-qb-tag">AI analysis</span><p>{item.comment}</p></div>}
                  </div>
                ))}
              </div>
            )}
          </section>

          <div className="sim-transcripts-grid">
            <section className="panel">
              <div className="panel-head">
                <div><div className="eyebrow">Examiner side · video</div><h2>What the examiner said</h2></div>
                <span className="sim-source-pill">{sourceLabel(source)}</span>
              </div>
              <div className="sim-transcript-box">
                <ExaminerTranscript attempt={attempt} video={video} />
              </div>
            </section>
            <section className="panel">
              <div className="panel-head">
                <div><div className="eyebrow">Your side · AI transcription</div><h2>What you said</h2></div>
                <span className="sim-source-pill">From your recordings</span>
              </div>
              <div className="sim-transcript-box">
                {ai.transcript ? <p className="sim-transcript-text">{ai.transcript}</p> : <p className="muted-note">The AI model did not return a transcript. Listen to your recordings above.</p>}
              </div>
            </section>
          </div>
        </>
      )}

      {!ai && (
        <div className="result-grid">
          <section className="panel">
            <div className="panel-head">
              <div><div className="eyebrow">Examiner side · video</div><h2>What the examiner asked</h2></div>
              <span className="sim-source-pill">{sourceLabel(source)}</span>
            </div>
            <div className="sim-transcript-box">
              <ExaminerTranscript attempt={attempt} video={video} />
            </div>
          </section>
          <section className="panel">
            <div className="panel-head"><div><div className="eyebrow">Your side</div><h2>Recorded answers</h2></div></div>
            <RecordedAnswers recordings={recordings} audioUrls={audioUrls} />
            <p className="sim-awaiting-note"><Sparkles size={15} /> AI analysis of both sides, your transcript and your band will appear here after grading.</p>
          </section>
        </div>
      )}

      <Modal
        open={deleteOpen}
        title="Delete this simulator result?"
        onClose={() => setDeleteOpen(false)}
        footer={(
          <>
            <button type="button" className="btn btn-outline" onClick={() => setDeleteOpen(false)}>Cancel</button>
            <button type="button" className="btn btn-danger" onClick={handleDelete}><Trash2 size={15} /> Delete result</button>
          </>
        )}
      >
        <p className="modal-lead">This permanently removes this Speaking Simulator session, its AI analysis, transcript and recorded answers. Cambridge book results are not affected.</p>
        <div className="delete-result-summary">
          <strong>{attempt.videoTitle}</strong>
          <span>{formatDateTime(attempt.date)}{attempt.band != null ? ` · Band ${Number(attempt.band).toFixed(1)}` : ''}</span>
        </div>
      </Modal>
    </div>
  );
}
