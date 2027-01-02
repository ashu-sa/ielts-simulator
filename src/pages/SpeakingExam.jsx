import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock3, Mic, MicOff, Play, Square, Volume2 } from 'lucide-react';
import ExamIntro from '../components/ExamIntro.jsx';
import ExamTopBar from '../components/ExamTopBar.jsx';
import { formatClock } from '../lib/format.js';
import { roundHalf } from '../lib/band.js';
import { clearSession, loadSession, makeId, recordMockAttempt, saveAttempt, saveSession } from '../lib/storage.js';
import { useCountdown, useNow } from '../lib/hooks.js';
import { isAiConfigured } from '../lib/ai.js';
import { saveSpeakingAudio } from '../lib/speakingAudio.js';

const CRITERIA = [
  { key: 'fluency', label: 'Fluency & Coherence', hint: 'Could you speak at length, organise ideas logically and link them without unnatural pauses or repetition?' },
  { key: 'lexis', label: 'Lexical Resource', hint: 'Did you use a wide range of vocabulary, including less common and topic-specific words, flexibly and precisely?' },
  { key: 'grammar', label: 'Grammatical Range & Accuracy', hint: 'Did you use a range of complex structures with a good level of accuracy?' },
  { key: 'pronunciation', label: 'Pronunciation', hint: 'Were you easy to understand throughout, with appropriate stress, rhythm and intonation?' },
];

function RecorderBar({ recording, micError, onStart, onStop, recordings, currentLabel }) {
  return (
    <div className="recorder-panel">
      <div className="recorder-main">
        <button
          type="button"
          className={`record-btn ${recording ? 'recording' : ''}`}
          onClick={recording ? onStop : onStart}
        >
          {recording ? <Square size={17} fill="currentColor" /> : <Mic size={18} />}
          {recording ? 'Stop recording' : currentLabel ? `Record ${currentLabel}` : 'Record answer'}
        </button>
        <div className="recorder-status">
          {recording ? (
            <>
              <span className="rec-dot" /> <strong>Recording</strong>
              <span className="rec-wave" aria-hidden="true"><i /><i /><i /><i /><i /></span>
              <small>Your voice stays on this device.</small>
            </>
          ) : micError ? (
            <><MicOff size={15} /> <span>{micError} You can still practise aloud — the timers work without a microphone.</span></>
          ) : (
            <><Volume2 size={15} /><span>Recording is optional. Speak aloud as if the examiner is in the room.</span></>
          )}
        </div>
      </div>
      {recordings.length > 0 && (
        <div className="recordings-list">
          {recordings.map((r) => (
            <div className="recording-item" key={r.id}>
              <span className="recording-label"><Play size={12} /> {r.label}</span>
              <audio controls src={r.url} preload="metadata" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function SpeakingExam({ testId, test, mockId, practicePart = null, book = 19 }) {
  const navigate = useNavigate();
  const isPart = Boolean(practicePart);
  const partNo = isPart ? Number(practicePart) : null;
  const parts = test.speaking.parts;
  const part1 = parts[0];
  const part2 = parts[1];
  const part3 = parts[2];
  const baseSession = isPart ? `speaking.p${partNo}` : 'speaking';
  const sessionName = mockId && !isPart ? `${baseSession}@${mockId}` : baseSession;
  const saved = useMemo(() => loadSession(book, testId, sessionName), [book, testId, sessionName]);

  const [phase, setPhase] = useState(saved ? 'exam' : 'intro');
  const [stage, setStage] = useState(saved?.stage || 'part1'); // part1 | part2-prep | part2-talk | part3 | assessment
  const [stageStartedAt, setStageStartedAt] = useState(() => Date.now() - (Number(saved?.elapsed) || 0) * 1000);
  const [prepDeadline, setPrepDeadline] = useState(saved?.prepDeadline ?? null);
  const [talkDeadline, setTalkDeadline] = useState(saved?.talkDeadline ?? null);
  const [notes, setNotes] = useState(saved?.notes ?? '');
  const [recordings, setRecordings] = useState([]);
  const [recording, setRecording] = useState(null);
  const [micError, setMicError] = useState('');
  const [ratings, setRatings] = useState(saved?.ratings ?? { fluency: 0, lexis: 0, grammar: 0, pronunciation: 0 });
  const [showNotes, setShowNotes] = useState(saved?.showNotes ?? true);
  const [saving, setSaving] = useState(false);
  const aiOn = isAiConfigured();

  const streamRef = useRef(null);
  const recorderRef = useRef(null);
  const chunksRef = useRef([]);
  const recordingRef = useRef(null);
  const startedAtRef = useRef(saved?.startedAt ?? null);
  const recordingsRef = useRef([]);
  const noteRef = useRef(null);

  recordingRef.current = recording;
  recordingsRef.current = recordings;
  const now = useNow(500);

  useEffect(() => () => {
    try { recorderRef.current?.stop(); } catch { /* ignore */ }
    streamRef.current?.getTracks().forEach((t) => t.stop());
    recordingsRef.current.forEach((r) => URL.revokeObjectURL(r.url));
  }, []);

  const acquireMic = async () => {
    if (streamRef.current) return streamRef.current;
    if (!navigator.mediaDevices?.getUserMedia) {
      setMicError('Microphone recording is not supported in this browser.');
      return null;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      setMicError('');
      return stream;
    } catch {
      setMicError('Microphone access was blocked or no microphone was found.');
      return null;
    }
  };

  // Persist every stage, note and rating so an interrupted Speaking session
  // (full mock or single part) can be resumed later. Recordings stay in memory only.
  useEffect(() => {
    if (phase !== 'exam') return;
    const elapsed = Math.max(0, Math.floor((Date.now() - stageStartedAt) / 1000));
    saveSession(book, testId, sessionName, {
      phase: 'exam',
      section: 'speaking', book,
      stage,
      elapsed,
      prepDeadline,
      talkDeadline,
      notes,
      ratings,
      showNotes,
      startedAt: startedAtRef.current,
    });
  }, [phase, stage, prepDeadline, talkDeadline, notes, ratings, showNotes, stageStartedAt, book, testId, sessionName]);

  useEffect(() => {
    const handler = (e) => {
      if (phase === 'exam') {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, [phase]);

  useEffect(() => {
    if (saved && stage !== 'assessment') acquireMic();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const startRecording = async (label) => {
    if (recorderRef.current && recorderRef.current.state !== 'inactive') return;
    const stream = await acquireMic();
    if (!stream) return;
    try {
      const rec = new MediaRecorder(stream);
      chunksRef.current = [];
      rec.ondataavailable = (e) => { if (e.data.size > 0) chunksRef.current.push(e.data); };
      rec.onstop = () => {
        const mimeType = rec.mimeType || 'audio/webm';
        const blob = new Blob(chunksRef.current, { type: mimeType });
        if (blob.size > 0) {
          const url = URL.createObjectURL(blob);
          setRecordings((prev) => [...prev, { id: makeId('rec'), label, url, blob, mimeType }]);
        }
        recorderRef.current = null;
        setRecording(null);
      };
      rec.start();
      recorderRef.current = rec;
      setRecording({ label, startedAt: Date.now() });
    } catch {
      setMicError('Recording could not start in this browser.');
    }
  };

  const stopRecording = () => {
    try {
      if (recorderRef.current && recorderRef.current.state !== 'inactive') recorderRef.current.stop();
    } catch { /* ignore */ }
  };

  const stopMic = () => {
    stopRecording();
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
  };

  const beginTalk = () => {
    setStage('part2-talk');
    setStageStartedAt(Date.now());
    setTalkDeadline(Date.now() + part2.speakSec * 1000);
    startRecording('Part 2 · long turn');
  };

  const prepLeft = useCountdown(prepDeadline, () => beginTalk(), stage === 'part2-prep');
  const talkLeft = useCountdown(talkDeadline, () => {
    stopRecording();
    if (isPart && partNo === 2) {
      setStage('assessment');
      return;
    }
    setStage('part3');
    setStageStartedAt(Date.now());
  }, stage === 'part2-talk');

  const startExam = () => {
    const nowMs = Date.now();
    startedAtRef.current = nowMs;
    setPhase('exam');
    const firstStage = isPart ? (partNo === 1 ? 'part1' : partNo === 2 ? 'part2-prep' : 'part3') : 'part1';
    setStage(firstStage);
    setStageStartedAt(nowMs);
    if (isPart && partNo === 2) {
      setPrepDeadline(nowMs + part2.prepSec * 1000);
      setShowNotes(true);
    }
    setNotes('');
    setRecordings([]);
    setRatings({ fluency: 0, lexis: 0, grammar: 0, pronunciation: 0 });
    acquireMic();
  };

  const goPrep = () => {
    stopRecording();
    setStage('part2-prep');
    setStageStartedAt(Date.now());
    setPrepDeadline(Date.now() + part2.prepSec * 1000);
    setShowNotes(true);
  };

  const finishPart2 = () => {
    stopRecording();
    if (isPart && partNo === 2) {
      setStage('assessment');
      return;
    }
    setStage('part3');
    setStageStartedAt(Date.now());
  };

  const goAssessment = () => {
    stopRecording();
    setStage('assessment');
  };

  const elapsed = Math.max(0, Math.floor((now - stageStartedAt) / 1000));
  const allRated = CRITERIA.every((c) => ratings[c.key] > 0);
  const selfBand = allRated ? roundHalf(CRITERIA.reduce((sum, c) => sum + ratings[c.key], 0) / CRITERIA.length) : null;

  const saveSpeaking = async () => {
    if (!allRated || saving) return;
    setSaving(true);
    stopMic();
    const band = selfBand;
    const hasAudio = recordings.some((r) => r.blob && r.blob.size > 0);
    const attempt = {
      id: makeId('att'),
      testId,
      section: 'speaking', book,
      ...(isPart ? { scope: 'part', partNo } : {}),
      date: new Date().toISOString(),
      raw: null,
      total: isPart ? 1 : 3,
      band,
      speaking: {
        ratings: { ...ratings },
        band,
        notes,
        recordingsCount: recordings.length,
        recordings: recordings.map((r) => ({ id: r.id, label: r.label, mimeType: r.mimeType, size: r.blob?.size || 0 })),
        selfAssessed: true,
      },
      mockId: isPart ? null : (mockId || null),
      readiness: null,
      aiRequested: Boolean(aiOn && hasAudio),
      durationSec: startedAtRef.current ? Math.round((Date.now() - startedAtRef.current) / 1000) : null,
    };
    saveAttempt(attempt);
    if (hasAudio) {
      try { await saveSpeakingAudio(attempt.id, recordings); } catch { /* memory stash is used as fallback */ }
    }
    clearSession(book, testId, sessionName);
    if (mockId && !isPart) recordMockAttempt(mockId, 'speaking', attempt.id);
    navigate(`/result/${attempt.id}`, { replace: true });
  };

  const introProps = isPart
    ? (partNo === 1 ? {
        title: 'Part 1 practice: the interview.',
        intro: 'Answer familiar questions about yourself, your home, work or studies. Aim to develop each answer with a reason or example rather than giving one-word responses.',
        duration: '4–5 minutes · Part 1 only',
        rules: [
          'This is Speaking Part 1 only: the examiner’s introductory questions.',
          'Speak aloud after each question. Aim to keep going for around 4–5 minutes in total.',
          aiOn
            ? 'Recording is optional. With AI grading enabled, your recordings are sent to OpenRouter when you save the result; otherwise they stay in this browser tab.'
            : 'Recording is optional and stays in this browser tab — nothing is uploaded.',
          aiOn ? 'At the end, rate yourself and save: your recordings are graded by an AI examiner, with your self-rating kept as a comparison.' : 'At the end, rate yourself on the four criteria to get a practice band.',
        ],
      } : partNo === 2 ? {
        title: 'Part 2 practice: cue card & long turn.',
        intro: 'You get one minute to make notes, then speak for one to two minutes on the cue card. The preparation minute flows straight into the long turn automatically.',
        duration: '1 minute prep + up to 2 minutes speaking',
        rules: [
          'Part 2 only: one minute to prepare, then one to two minutes to speak.',
          'The preparation timer cannot be paused; the long turn starts automatically at 00:00.',
          aiOn
            ? 'Recording starts automatically if you grant microphone access. With AI grading enabled, it is sent to OpenRouter when you save the result and deleted locally afterwards.'
            : 'Recording starts automatically if you grant microphone access, and stays on this device.',
          aiOn ? 'At the end, rate yourself and save: your recording is graded by an AI examiner, with your self-rating kept as a comparison.' : 'At the end, rate yourself on the four criteria to get a practice band.',
        ],
      } : {
        title: 'Part 3 practice: the discussion.',
        intro: 'Discuss more abstract questions connected to the Part 2 topic. State your view, explain it, and support it with an example.',
        duration: '4–5 minutes · Part 3 only',
        rules: [
          'This is Speaking Part 3 only: the two-way discussion.',
          'Give developed answers and keep talking for around 4–5 minutes in total.',
          aiOn
            ? 'Recording is optional. With AI grading enabled, your recordings are sent to OpenRouter when you save the result; otherwise they stay in this browser tab.'
            : 'Recording is optional and stays in this browser tab — nothing is uploaded.',
          aiOn ? 'At the end, rate yourself and save: your recordings are graded by an AI examiner, with your self-rating kept as a comparison.' : 'At the end, rate yourself on the four criteria to get a practice band.',
        ],
      })
    : {
        title: 'A conversation, not a monologue.',
        intro: 'Move through the three parts of the Speaking test with realistic timers and optional recording. At the end, rate yourself against the four official criteria to get a practice band.',
        duration: '11–14 minutes',
        rules: [
          'Part 1: familiar questions (4–5 minutes). Part 2: one minute to prepare, then speak for one to two minutes. Part 3: a discussion (4–5 minutes).',
          aiOn
            ? 'Recording is optional. With AI grading enabled, your recordings are sent to OpenRouter when you save the result and deleted locally afterwards.'
            : 'Recording is optional and stays in this browser tab — nothing is uploaded to a server.',
          'Part 2 switches automatically from preparation to the long turn. The preparation timer cannot be paused.',
          aiOn
            ? 'At the end, rate yourself and save: an AI examiner grades your recordings and your self-rating stays as a comparison.'
            : 'Use the self-assessment rubric at the end to turn your performance into an estimated Speaking band.',
        ],
      };

  if (phase === 'intro') {
    return (
      <ExamIntro
        testId={testId}
        test={test}
        sectionLabel="Speaking"
        eyebrow={isPart ? `Speaking Part ${partNo} practice · Test ${testId}` : `Speaking · Test ${testId}`}
        title={introProps.title}
        intro={introProps.intro}
        duration={introProps.duration}
        icon={Mic}
        tone="sky"
        rules={introProps.rules}
        onStart={startExam}
        startLabel={isPart ? `Start Part ${partNo} practice` : 'Start Speaking test'}
        tipsSection="speaking"
        tipsPart={isPart ? partNo : null}
      />
    );
  }

  if (stage === 'assessment') {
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
            <div className="eyebrow">{isPart ? `Speaking Part ${partNo} practice · Test ${testId}` : `Speaking · Test ${testId}`}</div>
            <h1>How did that feel?</h1>
            <p>Listen back to your recordings if you made any, then give yourself an honest band from 1 to 9 for each criterion. In the real test, a trained examiner scores these four criteria equally.{aiOn ? ' Because AI grading is on, your recordings will also be sent to OpenRouter when you save, and the AI band will replace your self-rating as the result (the self-rating is kept for comparison).' : ''}</p>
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
                <button type="button" className="btn btn-accent btn-lg" disabled={!allRated || saving} onClick={saveSpeaking}>
                  {aiOn && recordings.length > 0 ? 'Save & grade with AI' : 'Save Speaking result'} <ArrowRight size={18} />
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
                {recordings.length === 0 ? (
                  <p className="muted-note">No recordings were made. You can still complete the self-assessment from your own sense of how you spoke.</p>
                ) : recordings.map((r) => (
                  <div className="recording-item" key={r.id}>
                    <span className="recording-label"><Play size={12} /> {r.label}</span>
                    <audio controls src={r.url} preload="metadata" />
                  </div>
                ))}
              </div>
              <div className="aside-note">
                <strong>{aiOn && recordings.length > 0 ? 'AI grading enabled' : 'Remember'}</strong>
                <p>{aiOn && recordings.length > 0
                  ? 'When you save, your recordings are sent from this browser to OpenRouter for AI grading. Your self-rating is kept as a comparison; it is not used as the final band once AI grading succeeds.'
                  : aiOn
                    ? 'AI grading is on, but no recording was made — record at least one answer to get an AI Speaking band. Your self-rating will be saved as the result.'
                    : 'This band is your own self-assessment — it is not generated by AI and no one else hears your recordings. It is most useful when you rate each criterion separately and honestly.'}</p>
              </div>
            </aside>
          </div>
        </main>
      </div>
    );
  }

  const isPart1 = stage === 'part1';
  const isPrep = stage === 'part2-prep';
  const isTalk = stage === 'part2-talk';
  const isPart3 = stage === 'part3';
  const topSeconds = isPrep ? prepLeft : isTalk ? talkLeft : elapsed;
  const timerHint = isPrep ? 'preparation time' : isTalk ? 'speaking time' : 'elapsed · target 4–5 min';
  const completedParts = isPart1 ? 0 : isPrep || isTalk ? 1 : 2;

  return (
    <div className="exam-shell speaking-exam">
      <ExamTopBar
        section={isPart ? `Speaking Part ${partNo}` : 'Speaking'}
        testId={testId}
        secondsLeft={topSeconds}
        answered={completedParts}
        total={isPart ? undefined : 3}
        timerHint={timerHint}
        warnAt={isPrep ? 15 : isTalk ? 20 : -1}
      />

      <div className="speaking-steps">
        {(isPart ? [
          {
            n: partNo,
            label: `Part ${partNo}`,
            sub: partNo === 1 ? 'Interview' : partNo === 2 ? (isPrep ? 'Preparation' : 'Long turn') : 'Discussion',
            state: 'current',
          },
        ] : [
          { n: 1, label: 'Part 1', sub: 'Interview', state: isPart1 ? 'current' : 'done' },
          { n: 2, label: 'Part 2', sub: isPrep ? 'Preparation' : isTalk ? 'Long turn' : 'Cue card', state: isPrep || isTalk ? 'current' : isPart3 ? 'done' : 'upcoming' },
          { n: 3, label: 'Part 3', sub: 'Discussion', state: isPart3 ? 'current' : 'upcoming' },
        ]).map((s) => (
          <div className={`speaking-step ${s.state}`} key={s.n}>
            <span className="speaking-step-num">{s.state === 'done' ? <CheckCircle2 size={16} /> : s.n}</span>
            <div><strong>{s.label}</strong><small>{s.sub}</small></div>
          </div>
        ))}
      </div>

      <main className="speaking-main">
        {isPart1 && (
          <div className="speaking-stage">
            <div className="stage-head">
              <div className="eyebrow">Part 1 · {part1.durationLabel}</div>
              <h1>Introduction and interview</h1>
              <p>{part1.intro}</p>
            </div>
            {part1.topics.map((topic) => (
              <div className="speaking-topic" key={topic.title}>
                <h2>{topic.title}</h2>
                <ol className="speaking-questions">
                  {topic.questions.map((q, i) => <li key={i}>{q}</li>)}
                </ol>
              </div>
            ))}
            <RecorderBar
              recording={recording}
              micError={micError}
              onStart={() => startRecording('Part 1 · interview')}
              onStop={stopRecording}
              recordings={recordings}
              currentLabel="Part 1"
            />
            <div className="stage-actions">
              <span className="stage-note">Answer each question fully — aim for 2–3 sentences, not one-word answers.</span>
              <button type="button" className="btn btn-primary btn-lg" onClick={isPart ? goAssessment : goPrep}>{isPart ? 'Finish Part 1 & rate' : 'Continue to Part 2'} <ArrowRight size={18} /></button>
            </div>
          </div>
        )}

        {(isPrep || isTalk) && (
          <div className={`speaking-stage cue-stage ${isTalk ? 'is-talk' : 'is-prep'}`}>
            <div className="stage-head">
              <div className="eyebrow">Part 2 · Individual long turn</div>
              <h1>{isPrep ? 'You have one minute to prepare.' : 'Now speak for one to two minutes.'}</h1>
              <p>{isPrep ? 'Make brief notes. When the minute ends, your long turn starts automatically.' : 'Cover every bullet on the cue card. The timer stops at two minutes, or finish early once you have covered the topic.'}</p>
            </div>
            <div className="cue-layout">
              <div className="cue-card">
                <h2>{part2.cueTitle}</h2>
                <p className="cue-lead">You should say:</p>
                <ul>
                  {part2.bullets.map((b, i) => <li key={i}>{b}</li>)}
                </ul>
                <p className="cue-final">{part2.finalPrompt}</p>
              </div>
              <div className="cue-side">
                {isPrep ? (
                  <>
                    <div className="prep-timer">
                      <span>Preparation time</span>
                      <strong>{formatClock(prepLeft)}</strong>
                      <small>Starts speaking automatically at 00:00</small>
                    </div>
                    <label className="notes-label" htmlFor="cue-notes">Your notes <small>(only you can see these)</small></label>
                    <textarea
                      id="cue-notes"
                      ref={noteRef}
                      className="cue-notes"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Jot down a few keywords…"
                      autoFocus
                    />
                  </>
                ) : (
                  <>
                    <div className="prep-timer talk">
                      <span>Speaking time</span>
                      <strong>{formatClock(talkLeft)}</strong>
                      <small>{recording ? 'Recording your long turn' : 'Speak clearly; recording is optional'}</small>
                    </div>
                    {notes.trim() && (
                      <div className="cue-notes-preview">
                        <button type="button" className="notes-toggle" onClick={() => setShowNotes((s) => !s)}>{showNotes ? 'Hide my notes' : 'Show my notes'}</button>
                        {showNotes && <p>{notes}</p>}
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
            {isTalk && (
              <RecorderBar
                recording={recording}
                micError={micError}
                onStart={() => startRecording('Part 2 · long turn')}
                onStop={stopRecording}
                recordings={recordings}
                currentLabel="long turn"
              />
            )}
            <div className="stage-actions">
              {isPrep ? (
                <span className="stage-note">Notes are for key words only — do not write a full script.</span>
              ) : (
                <>
                  <span className="stage-note">Aim to keep speaking until the examiner stops you, or at least 1 minute.</span>
                  <button type="button" className="btn btn-primary btn-lg" onClick={finishPart2}>{isPart ? 'Finish Part 2 & rate' : 'Continue to Part 3'} <ArrowRight size={18} /></button>
                </>
              )}
            </div>
          </div>
        )}

        {isPart3 && (
          <div className="speaking-stage">
            <div className="stage-head">
              <div className="eyebrow">Part 3 · {part3.durationLabel}</div>
              <h1>Two-way discussion</h1>
              <p>{part3.intro} Give developed answers: state your view, explain it, and support it with an example.</p>
            </div>
            <div className="part3-grid">
              {part3.topics.map((topic) => (
                <div className="speaking-topic" key={topic.title}>
                  <h2>{topic.title}</h2>
                  <ol className="speaking-questions">
                    {topic.questions.map((q, i) => <li key={i}>{q}</li>)}
                  </ol>
                </div>
              ))}
            </div>
            <RecorderBar
              recording={recording}
              micError={micError}
              onStart={() => startRecording('Part 3 · discussion')}
              onStop={stopRecording}
              recordings={recordings}
              currentLabel="Part 3"
            />
            <div className="stage-actions">
              <span className="stage-note">When you have discussed all the questions, finish to rate your performance.</span>
              <button type="button" className="btn btn-accent btn-lg" onClick={goAssessment}>{isPart ? 'Finish Part 3 & rate' : 'Finish Speaking'} <ArrowRight size={18} /></button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
