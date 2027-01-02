import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft, ArrowRight, CheckCircle2, Clock3, Headphones, Loader2, Mic, MicOff, Play, RotateCcw, Sparkles,
  Square, Volume2, VolumeX, Waves,
} from 'lucide-react';
import ExamIntro from '../components/ExamIntro.jsx';
import ExamTopBar from '../components/ExamTopBar.jsx';
import { formatClock } from '../lib/format.js';
import { roundHalf } from '../lib/band.js';
import { clearSession, loadSession, makeId, recordMockAttempt, saveAttempt, saveSession } from '../lib/storage.js';
import { useCountdown, useNow } from '../lib/hooks.js';
import { getAiSettings, gradeSpeakingAttempt, isAiConfigured } from '../lib/ai.js';
import { SpeechVadRecorder } from '../lib/speechVad.js';
import { isExaminerVoiceSupported, speakExaminer, stopExaminerSpeech } from '../lib/examinerVoice.js';
import { buildSpeakingPrompts, speakingStageForPart } from '../lib/speakingPrompts.js';

const CRITERIA = [
  { key: 'fluency', label: 'Fluency & Coherence', hint: 'Could you speak at length, organise ideas logically and link them without unnatural pauses or repetition?' },
  { key: 'lexis', label: 'Lexical Resource', hint: 'Did you use a wide range of vocabulary, including less common and topic-specific words, flexibly and precisely?' },
  { key: 'grammar', label: 'Grammatical Range & Accuracy', hint: 'Did you use a range of complex structures with a good level of accuracy?' },
  { key: 'pronunciation', label: 'Pronunciation', hint: 'Were you easy to understand throughout, with appropriate stress, rhythm and intonation?' },
];

function ExaminerAvatar() {
  return <span className="examiner-avatar" aria-hidden="true">A</span>;
}

function AnswerPlayer({ url }) {
  if (!url) return null;
  return <audio controls src={url} preload="metadata" className="voice-answer-audio" />;
}

export default function SpeakingExam({ testId, test, mockId, practicePart = null, book = 19 }) {
  const navigate = useNavigate();
  const isPart = Boolean(practicePart);
  const partNo = isPart ? Number(practicePart) : null;
  const parts = test.speaking.parts;
  const part2 = parts[1];
  const baseSession = isPart ? `speaking.p${partNo}` : 'speaking';
  const sessionName = mockId && !isPart ? `${baseSession}@${mockId}` : baseSession;
  const saved = useMemo(() => loadSession(book, testId, sessionName), [book, testId, sessionName]);

  const initialStage = isPart ? speakingStageForPart(partNo) : 'part1';
  const [phase, setPhase] = useState(saved ? 'exam' : 'intro');
  const [stage, setStage] = useState(saved?.stage && saved.stage !== 'assessment' ? saved.stage : initialStage);
  const [promptIndex, setPromptIndex] = useState(saved?.promptIndex ?? 0);
  const [stageStartedAt, setStageStartedAt] = useState(() => Date.now() - (Number(saved?.elapsed) || 0) * 1000);
  const [prepDeadline, setPrepDeadline] = useState(saved?.prepDeadline ?? null);
  const [talkDeadline, setTalkDeadline] = useState(saved?.talkDeadline ?? null);
  const [notes, setNotes] = useState(saved?.notes ?? '');
  const [feed, setFeed] = useState([]);
  const [segments, setSegments] = useState([]);
  const [speaking, setSpeaking] = useState(false);
  const [level, setLevel] = useState(0);
  const [micError, setMicError] = useState('');
  const [voiceMuted, setVoiceMuted] = useState(false);
  const [grading, setGrading] = useState({ status: 'idle', error: '' });
  const [ratings, setRatings] = useState({ fluency: 0, lexis: 0, grammar: 0, pronunciation: 0 });
  const [saving, setSaving] = useState(false);
  const [examinerSpeaking, setExaminerSpeaking] = useState(false);

  const recorderRef = useRef(null);
  const segmentsRef = useRef([]);
  const urlsRef = useRef([]);
  const startedAtRef = useRef(saved?.startedAt ?? Date.now());
  const promptRef = useRef(null);
  const advanceTimerRef = useRef(null);
  const speakingRef = useRef(false);
  const voiceMutedRef = useRef(voiceMuted);
  const feedRef = useRef(null);
  const noteRef = useRef(null);
  const gradingStartedRef = useRef(false);
  const runningGradingRef = useRef(false);
  const stageRef = useRef(stage);
  const advanceRef = useRef(null);
  const nextStageRef = useRef(null);
  const settings = useMemo(() => getAiSettings(), []);
  const aiReady = isAiConfigured(settings);

  const prompts = useMemo(() => buildSpeakingPrompts(parts, stage), [parts, stage]);
  const currentPrompt = prompts[Math.min(promptIndex, Math.max(0, prompts.length - 1))] || null;

  promptRef.current = currentPrompt ? { text: currentPrompt.text, part: currentPrompt.part, id: currentPrompt.id } : null;
  segmentsRef.current = segments;
  speakingRef.current = speaking;
  voiceMutedRef.current = voiceMuted;

  /* ---------- examiner voice ---------- */
  const say = useCallback(async (text) => {
    if (voiceMutedRef.current) return;
    setExaminerSpeaking(true);
    await speakExaminer(text, { onEnd: () => setExaminerSpeaking(false) });
    setExaminerSpeaking(false);
  }, []);

  const pushExaminer = useCallback((text) => {
    setFeed((prev) => [...prev, { id: makeId('msg'), role: 'examiner', text, at: Date.now() }]);
  }, []);

  const ask = useCallback((prompt) => {
    if (!prompt) return;
    pushExaminer(prompt.text);
    say(prompt.text);
  }, [pushExaminer, say]);

  /* ---------- recording ---------- */
  const startRecorder = async () => {
    if (recorderRef.current) return true;
    setMicError('');
    const recorder = new SpeechVadRecorder({
      getTime: () => Math.max(0, Math.floor((Date.now() - startedAtRef.current) / 1000)),
      onLevel: (rms) => setLevel(rms),
      onStateChange: (sp) => {
        setSpeaking(sp);
        if (sp && advanceTimerRef.current) {
          clearTimeout(advanceTimerRef.current);
          advanceTimerRef.current = null;
        }
      },
      onSegment: (seg) => {
        const url = URL.createObjectURL(seg.blob);
        urlsRef.current.push(url);
        const prompt = promptRef.current || {};
        const partLabel = prompt.part === 2 ? 'Part 2 · long turn' : prompt.part === 3 ? 'Part 3' : 'Part 1';
        const item = {
          ...seg,
          url,
          part: prompt.part || 1,
          prompt: prompt.text || '',
          label: `${partLabel} · answer ${prompt.part === 2 ? '1' : (segmentsRef.current.filter((s) => s.part === (prompt.part || 1)).length + 1)}`,
        };
        setSegments((prev) => [...prev, item]);
        setFeed((prev) => [...prev, {
          id: seg.id,
          role: 'you',
          text: 'Answer recorded',
          seconds: Math.round(seg.seconds),
          url,
          at: Date.now(),
        }]);
        // Move to the next examiner question after a natural pause.
        if (stageRef.current === 'part1' || stageRef.current === 'part3') {
          if (advanceTimerRef.current) clearTimeout(advanceTimerRef.current);
          advanceTimerRef.current = window.setTimeout(() => {
            advanceTimerRef.current = null;
            if (!speakingRef.current) advanceRef.current?.();
          }, 2200);
        }
      },
      onError: (msg) => setMicError(msg || 'Microphone processing error.'),
    });
    try {
      await recorder.start();
      recorderRef.current = recorder;
      return true;
    } catch (err) {
      setMicError(err?.message || 'Could not start the microphone.');
      return false;
    }
  };

  const stopRecorder = () => {
    const rec = recorderRef.current;
    recorderRef.current = null;
    try { return rec ? rec.stop() : segmentsRef.current; } catch { return segmentsRef.current; }
  };

  /* ---------- stage navigation ---------- */
  stageRef.current = stage;

  const advancePrompt = useCallback(() => {
    const total = buildSpeakingPrompts(parts, stageRef.current).length;
    if (promptIndex + 1 < total) {
      const next = promptIndex + 1;
      setPromptIndex(next);
      ask(buildSpeakingPrompts(parts, stageRef.current)[next]);
      return;
    }
    nextStageRef.current?.();
  }, [promptIndex, parts, ask]);

  advanceRef.current = advancePrompt;

  const goToStage = useCallback((next) => {
    stopExaminerSpeech();
    if (advanceTimerRef.current) { clearTimeout(advanceTimerRef.current); advanceTimerRef.current = null; }
    setStage(next);
    stageRef.current = next;
    setPromptIndex(0);
    setStageStartedAt(Date.now());
    if (next === 'part2-prep') {
      setPrepDeadline(Date.now() + (Number(part2?.prepSec) || 60) * 1000);
      const queue = buildSpeakingPrompts(parts, 'part2-prep');
      pushExaminer(queue[0]?.text || '');
      say(queue[0]?.text || '');
    } else if (next === 'part3') {
      const queue = buildSpeakingPrompts(parts, 'part3');
      setPromptIndex(0);
      if (queue[0]) {
        pushExaminer(queue[0].text);
        say(queue[0].text);
      }
    }
  }, [part2, parts, pushExaminer, say]);

  const finishExam = useCallback(() => {
    if (advanceTimerRef.current) clearTimeout(advanceTimerRef.current);
    stopExaminerSpeech();
    const captured = stopRecorder();
    setSpeaking(false);
    setLevel(0);
    clearSession(book, testId, sessionName);
    if (!aiReady) {
      setPhase('assessment');
      return;
    }
    setPhase('grading');
    setGrading({ status: 'running', error: '' });
    gradingStartedRef.current = false;
    void captured;
  }, [aiReady, book, testId, sessionName]);

  nextStageRef.current = useCallback(() => {
    if (stageRef.current === 'part1') {
      if (isPart && partNo === 1) finishExam();
      else goToStage('part2-prep');
      return;
    }
    if (stageRef.current === 'part3') { finishExam(); return; }
    if (stageRef.current === 'part2-talk') {
      if (isPart && partNo === 2) finishExam();
      else goToStage('part3');
    }
  }, [finishExam, goToStage, isPart, partNo]);

  const beginTalk = useCallback(() => {
    setStage('part2-talk');
    stageRef.current = 'part2-talk';
    setStageStartedAt(Date.now());
    setTalkDeadline(Date.now() + (Number(part2?.speakSec) || 120) * 1000);
    pushExaminer('All right. Now speak for one to two minutes. I’ll stop you when your time is up.');
    say('All right. Now speak for one to two minutes. I will stop you when your time is up.');
  }, [part2, pushExaminer, say]);

  const prepLeft = useCountdown(prepDeadline, () => beginTalk(), stage === 'part2-prep');
  const talkLeft = useCountdown(talkDeadline, () => nextStageRef.current?.(), stage === 'part2-talk');

  const nowMs = useNow(500);
  const elapsed = Math.max(0, Math.floor((nowMs - stageStartedAt) / 1000));

  /* ---------- start / resume ---------- */
  const startExam = async () => {
    startedAtRef.current = Date.now();
    setFeed([]);
    setSegments([]);
    setPromptIndex(0);
    setStageStartedAt(Date.now());
    const stageToUse = initialStage;
    setStage(stageToUse);
    stageRef.current = stageToUse;
    setPhase('exam');
    await startRecorder();
    if (stageToUse === 'part2-prep') {
      setPrepDeadline(Date.now() + (Number(part2?.prepSec) || 60) * 1000);
      const queue = buildSpeakingPrompts(parts, 'part2-prep');
      pushExaminer(queue[0]?.text || '');
      say(queue[0]?.text || '');
      return;
    }
    const queue = buildSpeakingPrompts(parts, stageToUse);
    if (queue[0]) {
      pushExaminer(queue[0].text);
      say(queue[0].text);
    }
  };

  const resumeExam = async () => {
    setPhase('exam');
    await startRecorder();
    const queue = buildSpeakingPrompts(parts, stageRef.current);
    const idx = Math.min(promptIndex, Math.max(0, queue.length - 1));
    if (queue[idx]) {
      pushExaminer(queue[idx].text);
      say(queue[idx].text);
    }
  };

  /* ---------- persistence & cleanup ---------- */
  useEffect(() => {
    if (phase !== 'exam') return;
    saveSession(book, testId, sessionName, {
      phase: 'exam', section: 'speaking', book,
      stage, elapsed: Math.max(0, Math.floor((Date.now() - stageStartedAt) / 1000)),
      prepDeadline, talkDeadline, notes, promptIndex, startedAt: startedAtRef.current,
    });
  }, [phase, stage, prepDeadline, talkDeadline, notes, promptIndex, stageStartedAt, book, testId, sessionName]);

  useEffect(() => {
    const handler = (e) => { if (phase === 'exam') { e.preventDefault(); e.returnValue = ''; } };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, [phase]);

  useEffect(() => () => {
    stopExaminerSpeech();
    try { recorderRef.current?.stop(); } catch { /* ignore */ }
    urlsRef.current.forEach((u) => { try { URL.revokeObjectURL(u); } catch { /* ignore */ } });
  }, []);

  useEffect(() => {
    const el = feedRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [feed, speaking]);

  const totalSeconds = segments.reduce((sum, s) => sum + (Number(s.seconds) || 0), 0);

  /* ---------- AI grading ---------- */
  const buildAttempt = () => {
    const id = makeId('att');
    return {
      id,
      testId,
      section: 'speaking', book,
      ...(isPart ? { scope: 'part', partNo } : {}),
      date: new Date().toISOString(),
      raw: null,
      total: isPart ? 1 : 3,
      band: null,
      speaking: {
        notes,
        recordingsCount: segments.length,
        recordings: segments.map((s) => ({
          id: s.id, label: s.label, part: s.part, seconds: s.seconds, startSec: s.startSec, size: s.size,
          prompt: s.prompt,
        })),
        totalSpeechSec: Math.round(totalSeconds),
        selfAssessed: false,
      },
      mockId: isPart ? null : (mockId || null),
      readiness: null,
      aiRequested: true,
      durationSec: startedAtRef.current ? Math.round((Date.now() - startedAtRef.current) / 1000) : null,
    };
  };

  const persistAttempt = (attempt, ai) => {
    const ratingsFromAi = {
      fluency: ai.criteria.fluency, lexis: ai.criteria.lexis, grammar: ai.criteria.grammar, pronunciation: ai.criteria.pronunciation,
    };
    const finalAttempt = {
      ...attempt,
      band: ai.band,
      ai,
      speaking: { ...attempt.speaking, ratings: ratingsFromAi, band: ai.band },
    };
    saveAttempt(finalAttempt);
    if (mockId && !isPart) recordMockAttempt(mockId, 'speaking', finalAttempt.id);
    navigate(`/result/${finalAttempt.id}`, { replace: true });
  };

  const runGrading = async () => {
    if (runningGradingRef.current) return;
    runningGradingRef.current = true;
    setGrading({ status: 'running', error: '' });
    const attempt = buildAttempt();
    try {
      const ai = await gradeSpeakingAttempt(test, attempt, segments, settings);
      persistAttempt(attempt, ai);
      runningGradingRef.current = false;
    } catch (err) {
      runningGradingRef.current = false;
      setGrading({ status: 'error', error: err?.message || 'AI grading failed.' });
      setPhase('grading');
    }
  };

  useEffect(() => {
    if (phase !== 'grading' || gradingStartedRef.current) return;
    gradingStartedRef.current = true;
    runGrading();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  /* ---------- manual self-assessment fallback ---------- */
  const allRated = CRITERIA.every((c) => ratings[c.key] > 0);
  const selfBand = allRated ? roundHalf(CRITERIA.reduce((sum, c) => sum + ratings[c.key], 0) / CRITERIA.length) : null;
  const saveSpeakingSelf = () => {
    if (!allRated || saving) return;
    setSaving(true);
    stopExaminerSpeech();
    const attempt = {
      id: makeId('att'),
      testId,
      section: 'speaking', book,
      ...(isPart ? { scope: 'part', partNo } : {}),
      date: new Date().toISOString(),
      raw: null,
      total: isPart ? 1 : 3,
      band: selfBand,
      speaking: {
        ratings: { ...ratings },
        band: selfBand,
        notes,
        recordingsCount: segments.length,
        recordings: segments.map((s) => ({ id: s.id, label: s.label, part: s.part, seconds: s.seconds, startSec: s.startSec, size: s.size, prompt: s.prompt })),
        totalSpeechSec: Math.round(totalSeconds),
        selfAssessed: true,
      },
      mockId: isPart ? null : (mockId || null),
      readiness: null,
      durationSec: startedAtRef.current ? Math.round((Date.now() - startedAtRef.current) / 1000) : null,
    };
    saveAttempt(attempt);
    clearSession(book, testId, sessionName);
    if (mockId && !isPart) recordMockAttempt(mockId, 'speaking', attempt.id);
    navigate(`/result/${attempt.id}`, { replace: true });
  };

  /* ---------- intro ---------- */
  if (phase === 'intro') {
    const introRules = isPart
      ? (partNo === 2 ? [
        'The examiner speaks the cue card aloud, then you get one minute to prepare.',
        'The long turn starts automatically at 00:00; speak for one to two minutes.',
        'Your microphone records automatically whenever you speak — silence is skipped.',
        aiReady ? 'When you finish, an AI examiner listens to your answers and grades the four criteria.' : 'When you finish, rate yourself on the four criteria for a practice band.',
      ] : [
        `The examiner asks the Part ${partNo} questions aloud, one at a time.`,
        'Answer naturally: your microphone records only while you are speaking, and it moves on when you pause.',
        'You can repeat a question or skip to the next one at any time.',
        aiReady ? 'When you finish, an AI examiner grades your recorded answers on the four official criteria.' : 'When you finish, rate yourself on the four criteria for a practice band.',
      ])
      : [
        'Parts 1–3 run as a live conversation: the examiner speaks each question, you answer aloud, and the next question follows automatically.',
        'Recording starts by itself whenever your voice is detected — pauses while the examiner speaks are skipped.',
        'Part 2 gives you one minute to prepare notes, then a one-to-two-minute long turn.',
        aiReady ? 'At the end, an AI examiner listens to every answer and grades you on the four official criteria.' : 'At the end, rate yourself on the four criteria for a practice band.',
      ];
    return (
      <ExamIntro
        testId={testId}
        test={test}
        sectionLabel="Speaking"
        eyebrow={isPart ? `Speaking Part ${partNo} · voice simulation · Test ${testId}` : `Speaking · voice simulation · Test ${testId}`}
        title={isPart ? (partNo === 1 ? 'The examiner is ready.' : partNo === 2 ? 'One cue card. One minute to think.' : 'The discussion starts here.') : 'A real conversation, out loud.'}
        intro={isPart
          ? 'Answer the examiner aloud as if they were in the room. Your voice is recorded automatically and graded by AI.'
          : 'The examiner asks each question aloud, you answer, and the conversation moves on — then AI grades your speaking.'}
        duration={isPart ? (partNo === 2 ? '1 min prep + 1–2 min speaking' : '4–5 minutes') : '11–14 minutes'}
        icon={Mic}
        tone="sky"
        rules={introRules}
        resume={saved ? `You have Speaking ${isPart ? `Part ${partNo}` : 'in progress'}. Resume to continue the conversation.` : null}
        onStart={saved ? resumeExam : startExam}
        startLabel={saved ? 'Resume conversation' : isPart ? `Start Part ${partNo} conversation` : 'Start voice simulation'}
        tipsSection="speaking"
        tipsPart={isPart ? partNo : null}
      />
    );
  }

  /* ---------- AI grading screen ---------- */
  if (phase === 'grading') {
    const error = grading.status === 'error';
    return (
      <div className="exam-shell speaking-exam voice-grading-shell">
        <div className="voice-grading-card">
          <span className={`voice-grading-icon ${error ? 'error' : ''}`}>
            {error ? <MicOff size={26} /> : <Loader2 size={26} className="ai-spin" />}
          </span>
          <div className="eyebrow">AI examiner</div>
          <h1>{error ? 'The AI examiner could not finish' : 'Grading your speaking…'}</h1>
          <p>
            {error
              ? grading.error
              : `Listening to your ${segments.length} recorded answer${segments.length === 1 ? '' : 's'} (${Math.round(totalSeconds)}s of speech), transcribing them and scoring the four IELTS criteria. This usually takes 20–90 seconds.`}
          </p>
          {!error && (
            <div className="voice-grading-steps">
              <span className="done"><CheckCircle2 size={15} /> Conversation recorded</span>
              <span className="active"><Sparkles size={15} /> AI examiner analysing both sides</span>
              <span><ArrowRight size={15} /> Result page</span>
            </div>
          )}
          {error && (
            <div className="voice-grading-actions">
              <button type="button" className="btn btn-accent" onClick={() => { runningGradingRef.current = false; setGrading({ status: 'running', error: '' }); gradingStartedRef.current = true; runGrading(); }}>
                <RotateCcw size={16} /> Retry AI grading
              </button>
              <button type="button" className="btn btn-outline" onClick={() => setPhase('assessment')}>Rate myself instead</button>
              <Link to={`/test/${testId}`} className="btn btn-ghost-dark">Back to test</Link>
            </div>
          )}
          {!error && <p className="voice-grading-note">Keep this screen open. Your answers stay on this device until grading finishes.</p>}
        </div>
      </div>
    );
  }

  /* ---------- self-assessment fallback ---------- */
  if (phase === 'assessment') {
    return (
      <div className="exam-shell speaking-exam assessment-shell">
        <header className="exam-topbar">
          <div className="exam-top-left">
            <Link to={`/test/${testId}`} className="exam-logo">
              <span className="logo-mark small"><i /><i /><i /></span>
              <span className="exam-logo-text"><strong>IELTS Simulator</strong><small>Test {testId} · Speaking</small></span>
            </Link>
          </div>
          <div className="exam-timer plain"><Mic size={17} /><span className="timer-label">Self-assessment</span></div>
          <div className="exam-top-right"><span className="exam-lock-note"><Clock3 size={14} /> {formatClock(Math.round((Date.now() - (startedAtRef.current || Date.now())) / 1000))} total</span></div>
        </header>
        <main className="assessment-main">
          <div className="assessment-head">
            <div className="eyebrow">{isPart ? `Speaking Part ${partNo} · Test ${testId}` : `Speaking · Test ${testId}`}</div>
            <h1>AI grading is unavailable — rate yourself.</h1>
            <p>Listen back to your answers, then give yourself an honest band from 1 to 9 for each criterion. In the real test a trained examiner scores these four criteria equally.</p>
          </div>
          <div className="assessment-grid">
            <section className="rubric-card">
              {CRITERIA.map((c) => (
                <div className="rubric-row" key={c.key}>
                  <div className="rubric-top">
                    <div><strong>{c.label}</strong><p>{c.hint}</p></div>
                    <span className={`rubric-value ${ratings[c.key] > 0 ? 'set' : ''}`}>{ratings[c.key] > 0 ? Number(ratings[c.key]).toFixed(1) : '—'}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="9"
                    step="0.5"
                    value={ratings[c.key]}
                    onChange={(e) => setRatings((prev) => ({ ...prev, [c.key]: Number(e.target.value) }))}
                    aria-label={`${c.label} band`}
                    style={{ '--fill': `${(ratings[c.key] / 9) * 100}%` }}
                  />
                  <div className="rubric-scale"><span>0 · did not attempt</span><span>5 · modest</span><span>7 · good</span><span>9 · expert</span></div>
                </div>
              ))}
              <div className="assessment-actions">
                <div className="estimated-speaking">
                  <span>Estimated Speaking band</span>
                  <strong>{selfBand == null ? '—' : selfBand.toFixed(1)}</strong>
                  <small>{allRated ? 'Average of your four criterion ratings, rounded to the nearest 0.5' : 'Rate all four criteria to continue'}</small>
                </div>
                <button type="button" className="btn btn-accent btn-lg" disabled={!allRated || saving} onClick={saveSpeakingSelf}>
                  Save Speaking result <ArrowRight size={18} />
                </button>
              </div>
            </section>
            <aside className="assessment-aside">
              <div className="notes-review">
                <h3>Your Part 2 notes</h3>
                <p>{notes.trim() || 'You did not make any notes during the preparation minute.'}</p>
              </div>
              <div className="recordings-review">
                <h3>Your recordings</h3>
                {segments.length === 0 ? (
                  <p className="muted-note">No recordings were captured. You can still rate yourself from how the conversation felt.</p>
                ) : segments.map((r) => (
                  <div className="recording-item" key={r.id}>
                    <span className="recording-label"><Play size={12} /> {r.label}</span>
                    <audio controls src={r.url} preload="metadata" />
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </main>
      </div>
    );
  }

  /* ---------- live conversation ---------- */
  const isPrep = stage === 'part2-prep';
  const isTalk = stage === 'part2-talk';
  const partTitle = isPrep || isTalk
    ? `Part 2 · ${isPrep ? 'preparation' : 'long turn'}`
    : stage === 'part3' ? 'Part 3 · discussion' : 'Part 1 · interview';
  const totalQuestions = prompts.length;
  const durationLabel = isPrep || isTalk ? '1–2 min' : stage === 'part3' ? '4–5 min' : '4–5 min';

  return (
    <div className="exam-shell speaking-exam voice-exam">
      <ExamTopBar
        section={isPart ? `Speaking Part ${partNo}` : 'Speaking'}
        testId={testId}
        secondsLeft={isPrep ? prepLeft : isTalk ? talkLeft : elapsed}
        answered={segments.length}
        total={isPart ? undefined : 3}
        timerHint={isPrep ? 'preparation time' : isTalk ? 'long turn' : 'elapsed · examiner in session'}
        warnAt={isPrep ? 15 : isTalk ? 20 : -1}
      />

      <div className="voice-layout">
        <section className="voice-stage">
          <header className="voice-stage-head">
            <div>
              <div className="eyebrow">{isPart ? `Speaking Part ${partNo}` : 'Examiner-in-the-room simulation'}</div>
              <h1>{partTitle}</h1>
            </div>
            <div className="voice-stage-tools">
              <button type="button" className={`icon-chip ${voiceMuted ? 'off' : ''}`} onClick={() => { setVoiceMuted((m) => !m); if (!voiceMuted) stopExaminerSpeech(); }} title={voiceMuted ? 'Examiner voice off' : 'Examiner voice on'}>
                {voiceMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                <span>{voiceMuted ? 'Voice off' : isExaminerVoiceSupported() ? 'Examiner voice on' : 'Text only'}</span>
              </button>
              {currentPrompt && stage !== 'part2-prep' && (
                <button type="button" className="btn btn-outline btn-sm" onClick={() => say(currentPrompt.text)} disabled={examinerSpeaking}>
                  <RotateCcw size={14} /> Repeat question
                </button>
              )}
            </div>
          </header>

          {isPrep ? (
            <div className="voice-cue">
              <div className="cue-card">
                <div className="eyebrow">Your topic</div>
                <h2>{part2?.cueTitle}</h2>
                <p className="cue-lead">You should say:</p>
                <ul>{(part2?.bullets || []).map((b, i) => <li key={i}>{b}</li>)}</ul>
                <p className="cue-final">{part2?.finalPrompt}</p>
              </div>
              <div className="cue-timer-card">
                <span>Preparation time</span>
                <strong>{formatClock(prepLeft)}</strong>
                <small>The long turn starts automatically at 00:00.</small>
                <button type="button" className="btn btn-primary btn-sm" onClick={beginTalk}>Start speaking now</button>
              </div>
              <label className="notes-label" htmlFor="cue-notes">Your notes <small>only sent to the AI examiner for context</small></label>
              <textarea id="cue-notes" ref={noteRef} className="cue-notes" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Jot down a few keywords…" />
            </div>
          ) : (
            <>
              <div className={`voice-question-card ${examinerSpeaking ? 'is-asking' : ''}`}>
                <div className="voice-question-top">
                  <ExaminerAvatar />
                  <div className="voice-question-main">
                    <span className="voice-question-meta">
                      Examiner {examinerSpeaking ? '· speaking now' : ''}
                      {stage === 'part2-talk' ? ' · long turn' : ` · question ${Math.min(promptIndex + 1, totalQuestions)} of ${totalQuestions}`}
                    </span>
                    <p>{isTalk ? 'Speak for one to two minutes. Cover every bullet on the cue card.' : currentPrompt?.text || '…'}</p>
                  </div>
                  {isTalk && <span className="voice-talk-timer"><Clock3 size={14} /> {formatClock(talkLeft)}</span>}
                </div>
                {!isTalk && (
                  <div className="voice-wave" aria-hidden="true">
                    {Array.from({ length: 22 }).map((_, i) => (
                      <i key={i} className={examinerSpeaking ? 'live' : ''} style={{ animationDelay: `${(i % 7) * 90}ms` }} />
                    ))}
                  </div>
                )}
              </div>

              <div className="voice-answer-status">
                <div className={`voice-mic ${speaking ? 'on' : examinerSpeaking ? 'wait' : 'ready'}`}>
                  {speaking ? <Mic size={18} /> : examinerSpeaking ? <Headphones size={18} /> : <Mic size={18} />}
                </div>
                <div className="voice-answer-text">
                  <strong>{speaking ? 'Recording your answer…' : examinerSpeaking ? 'Listen to the question…' : 'Your turn — answer aloud.'}</strong>
                  <small>{speaking ? 'Speak naturally; recording stops after about a second of silence, then the next question follows.' : examinerSpeaking ? 'The examiner is asking. Your microphone is listening.' : 'The examiner will move on automatically after your answer, or use Next question.'}</small>
                </div>
                <div className="voice-level" aria-hidden="true"><span style={{ width: `${Math.min(100, Math.round(level * 450))}%` }} /></div>
              </div>

              {micError && <div className="voice-mic-error"><MicOff size={15} /> {micError}</div>}

              <div className="voice-actions">
                <button type="button" className="btn btn-outline" onClick={() => nextStageRef.current?.()}>
                  {stage === 'part1' ? (isPart ? 'Finish Part 1' : 'Continue to Part 2') : stage === 'part2-talk' ? (isPart ? 'Finish long turn' : 'Continue to Part 3') : 'Finish Speaking'}
                </button>
                <button type="button" className="btn btn-accent" onClick={advancePrompt} disabled={isTalk}>
                  Next question <ArrowRight size={16} />
                </button>
                <button type="button" className="btn btn-outline voice-end-btn" onClick={finishExam}>
                  <Square size={13} fill="currentColor" /> End &amp; grade now
                </button>
              </div>
            </>
          )}
        </section>

        <aside className="voice-side">
          <div className="voice-journey panel">
            <div className="panel-head"><div><div className="eyebrow">Session</div><h2>Your test so far</h2></div></div>
            <div className="voice-journey-list">
              {(isPart ? [partNo] : [1, 2, 3]).map((n) => {
                const s = speakingStageForPart(n);
                const done = isPart ? false : (n === 1 ? stage !== 'part1' : n === 2 ? stage === 'part3' : false);
                const active = isPart ? true : (n === 1 ? stage === 'part1' : n === 2 ? stage === 'part2-prep' || stage === 'part2-talk' : stage === 'part3');
                const answered = segments.filter((x) => x.part === n).length;
                return (
                  <div className={`voice-journey-row ${active ? 'active' : done ? 'done' : ''}`} key={n}>
                    <span className="voice-journey-num">{done ? <CheckCircle2 size={15} /> : n}</span>
                    <div>
                      <strong>{`Part ${n}`}</strong>
                      <small>{n === 2 ? 'Cue card + long turn' : n === 1 ? 'Interview' : 'Discussion'}{answered ? ` · ${answered} answer${answered === 1 ? '' : 's'}` : ''}</small>
                    </div>
                    <span className="voice-journey-state">{done ? 'Done' : active ? 'Live' : 'Next'}</span>
                  </div>
                );
              })}
            </div>
            <div className="voice-journey-stats">
              <div><strong>{segments.length}</strong><span>answers</span></div>
              <div><strong>{Math.round(totalSeconds)}s</strong><span>recorded</span></div>
              <div><strong>{durationLabel}</strong><span>this part</span></div>
            </div>
          </div>

          <div className="voice-answers panel">
            <div className="panel-head"><div><div className="eyebrow">Your voice</div><h2>Recorded answers</h2></div></div>
            {segments.length === 0 ? (
              <p className="muted-note">Nothing recorded yet. Each answer is saved automatically when you speak.</p>
            ) : (
              <div className="voice-answer-list">
                {segments.map((r, i) => (
                  <div className="voice-answer-item" key={r.id}>
                    <div className="voice-answer-head">
                      <span className="voice-answer-num">{i + 1}</span>
                      <div><strong>{r.label}</strong><small>{Math.round(r.seconds)}s · {r.prompt ? `${r.prompt.slice(0, 46)}${r.prompt.length > 46 ? '…' : ''}` : 'answer'}</small></div>
                    </div>
                    <AnswerPlayer url={r.url} />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="voice-tip">
            <strong>{isTalk ? 'Long turn tip' : 'Speak, don’t read'}</strong>
            <p>{isTalk ? 'Cover each bullet, add one example, and keep going until the examiner stops you.' : 'Give a full answer with a reason or example — one or two sentences minimum, not one word.'}</p>
          </div>
          <div className="voice-ai-note">
            <Sparkles size={15} />
            <p>{aiReady ? `When you finish, the AI examiner listens to all ${segments.length || 'your'} recorded answers, transcribes them and scores the four criteria.` : 'When you finish, you can rate yourself on the four criteria for a practice band.'}</p>
          </div>
        </aside>

        <section className="voice-conversation panel">
          <div className="panel-head">
            <div><div className="eyebrow">Conversation</div><h2>You &amp; the examiner</h2></div>
            <span className="voice-feed-count"><MessageIcon /> {segments.length} answer{segments.length === 1 ? '' : 's'}</span>
          </div>
          <div className="voice-feed" ref={feedRef} role="log" aria-live="polite">
            {feed.length === 0 ? (
              <p className="muted-note">The conversation will appear here as the examiner speaks and you answer.</p>
            ) : feed.map((m) => (
              m.role === 'examiner' ? (
                <div className="voice-msg examiner" key={m.id}>
                  <ExaminerAvatar />
                  <div className="voice-bubble"><span>Examiner</span><p>{m.text}</p></div>
                </div>
              ) : (
                <div className="voice-msg you" key={m.id}>
                  <span className="voice-you-avatar">You</span>
                  <div className="voice-bubble you">
                    <span>You {m.seconds ? `· ${m.seconds}s` : ''}</span>
                    <p>{m.text}</p>
                    <AnswerPlayer url={m.url} />
                  </div>
                </div>
              )
            ))}
            {speaking && (
              <div className="voice-msg you listening">
                <span className="voice-you-avatar">You</span>
                <div className="voice-bubble you"><span>You</span><p className="voice-listening"><Waves size={15} /> speaking…</p></div>
              </div>
            )}
          </div>
          <div className="voice-feed-foot">
            <span><Mic size={13} /> {segments.length} answers · {Math.round(totalSeconds)}s recorded</span>
            <span>{aiReady ? <><Sparkles size={13} /> AI graded at the end</> : 'Self-assessment at the end'}</span>
          </div>
        </section>
      </div>
    </div>
  );
}

function MessageIcon() {
  return <span aria-hidden="true" className="voice-feed-dot" />;
}
