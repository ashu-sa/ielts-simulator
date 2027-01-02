import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Headphones, Lock, Pause, Play, ShieldAlert, Volume2 } from 'lucide-react';
import ExamIntro from '../components/ExamIntro.jsx';
import ExamTopBar from '../components/ExamTopBar.jsx';
import QuestionGroup from '../components/QuestionGroup.jsx';
import { formatClock } from '../lib/format.js';
import { countAnsweredInGroups, isAnswered, scoreObjective, getPartBreakdown } from '../lib/scoring.js';
import { partBandEquivalent, rawToBand, readinessLabel } from '../lib/band.js';
import { clearSession, loadSession, makeId, recordMockAttempt, saveAttempt, saveSession } from '../lib/storage.js';
import { useCountdown } from '../lib/hooks.js';
import { assetUrl } from '../lib/assets.js';

const audioSrc = (test, testId, partNo) => (
  typeof test?.listening?.audioUrl === 'function'
    ? test.listening.audioUrl(partNo)
    : assetUrl(`/audio/test${testId}-part${partNo}.mp3`)
);

export default function ListeningExam({ testId, test, mockId, practicePart = null, book = 19 }) {
  const navigate = useNavigate();
  const isPart = Boolean(practicePart);
  const baseSession = isPart ? `listening.p${practicePart}` : 'listening';
  const sessionName = mockId && !isPart ? `${baseSession}@${mockId}` : baseSession;
  const saved = useMemo(() => loadSession(book, testId, sessionName), [book, testId, sessionName]);
  const parts = test.listening.parts;
  const durations = test.listening.durations;
  const partStart = isPart ? Number(practicePart) - 1 : 0;
  const reviewSec = Number(test.listening.reviewSec) || 120;
  const initialEstimate = isPart ? durations[partStart] + reviewSec : test.listening.durationSec;

  const [phase, setPhase] = useState(saved?.phase === 'review' ? 'review' : 'intro');
  const [partIndex, setPartIndex] = useState(saved?.partIndex ?? 0);
  const [answers, setAnswers] = useState(saved?.answers ?? {});
  const [deadline, setDeadline] = useState(saved?.phase === 'review' ? saved.deadline : null);
  const [audioState, setAudioState] = useState(saved ? (saved.phase === 'review' ? 'ended' : 'blocked') : 'idle');
  const [estimatedLeft, setEstimatedLeft] = useState(saved?.estimatedLeft ?? initialEstimate);
  const [audioCurrent, setAudioCurrent] = useState(saved && saved.phase !== 'review' ? Number(saved.offset) || 0 : 0);

  const audioRef = useRef(null);
  const pendingOffsetRef = useRef(saved && saved.phase !== 'review' ? Number(saved.offset) || 0 : 0);
  const answersRef = useRef(answers);
  const phaseRef = useRef(phase);
  const partIndexRef = useRef(partIndex);
  const audioStateRef = useRef(audioState);
  const submittedRef = useRef(false);
  const endedGuardRef = useRef(false);
  const lastTimeSaveRef = useRef(0);
  const transitionTimerRef = useRef(null);
  const autoPlayNextRef = useRef(false);

  answersRef.current = answers;
  phaseRef.current = phase;
  partIndexRef.current = partIndex;
  audioStateRef.current = audioState;

  const finalize = (auto = false) => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    const finalAnswers = answersRef.current;
    const scored = scoreObjective('listening', test, finalAnswers);
    let attempt;
    if (isPart) {
      const part = parts[partStart];
      const firstQ = part.groups[0].from;
      const lastQ = part.groups[part.groups.length - 1].to;
      const results = scored.results.filter((r) => r.q >= firstQ && r.q <= lastQ);
      const raw = results.filter((r) => r.correct).length;
      const total = results.length;
      attempt = {
        id: makeId('att'),
        testId,
        section: 'listening', book,
        scope: 'part',
        partNo: Number(practicePart),
        date: new Date().toISOString(),
        raw,
        total,
        band: partBandEquivalent('listening', raw, total),
        results,
        partBreakdown: [{ id: part.id, label: part.label, raw, total }],
        readiness: null,
        autoSubmitted: auto,
        mockId: null,
      };
    } else {
      attempt = {
        id: makeId('att'),
        testId,
        section: 'listening', book,
        date: new Date().toISOString(),
        raw: scored.raw,
        total: 40,
        band: rawToBand('listening', scored.raw),
        results: scored.results,
        partBreakdown: getPartBreakdown('listening', test, finalAnswers),
        readiness: book === 19 ? readinessLabel(testId, 'listening', scored.raw) : null,
        autoSubmitted: auto,
        mockId: mockId || null,
      };
    }
    saveAttempt(attempt);
    clearSession(book, testId, sessionName);
    if (mockId && !isPart) recordMockAttempt(mockId, 'listening', attempt.id);
    navigate(`/result/${attempt.id}`, { replace: true });
  };

  const secondsLeft = useCountdown(deadline, () => finalize(true), phase === 'active' || phase === 'review');
  const displaySeconds = deadline ? secondsLeft : estimatedLeft;

  // Persist the paper as answers change.
  useEffect(() => {
    if (phase !== 'active') return;
    saveSession(book, testId, sessionName, {
      phase: 'active',
      partIndex,
      answers,
      offset: audioRef.current?.currentTime || 0,
      estimatedLeft: deadline ? secondsLeft : estimatedLeft,
    });
  }, [phase, partIndex, answers, book, testId, sessionName, deadline, secondsLeft, estimatedLeft]);

  // After a part ends, React swaps the audio `src`; start the next recording
  // once the new source is committed to the DOM.
  useEffect(() => {
    if (!autoPlayNextRef.current || phase !== 'active') return;
    autoPlayNextRef.current = false;
    const audio = audioRef.current;
    if (!audio) return;
    audio.load();
    const p = audio.play();
    if (p?.catch) p.catch(() => setAudioState('blocked'));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [partIndex, phase]);

  useEffect(() => {
    const handler = (e) => {
      if (phase === 'active') {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', handler);
    return () => {
      window.removeEventListener('beforeunload', handler);
      if (transitionTimerRef.current) window.clearTimeout(transitionTimerRef.current);
    };
  }, [phase]);

  // `idx` is always the absolute part number (0–3) within the test recording set.
  const computeRemaining = (idx, currentTime = 0) => {
    const after = isPart ? 0 : durations.slice(idx + 1).reduce((a, b) => a + b, 0);
    const current = Math.max(0, durations[idx] - currentTime);
    return Math.ceil(after + current + reviewSec);
  };

  const seekAndPlay = (offset) => {
    const audio = audioRef.current;
    if (!audio) return;
    const tryPlay = () => {
      if (offset > 0) {
        try { audio.currentTime = offset; } catch { /* ignore */ }
      }
      setAudioCurrent(offset > 0 ? offset : audio.currentTime || 0);
      const p = audio.play();
      if (p?.catch) p.catch(() => setAudioState('blocked'));
    };
    if (offset > 0 && audio.readyState < 1) {
      audio.addEventListener('loadedmetadata', tryPlay, { once: true });
      audio.load();
    } else {
      tryPlay();
    }
  };

  const start = () => {
    setAnswers({});
    answersRef.current = {};
    setPartIndex(0);
    partIndexRef.current = 0;
    pendingOffsetRef.current = 0;
    endedGuardRef.current = false;
    setAudioState('loading');
    setEstimatedLeft(initialEstimate);
    setAudioCurrent(0);
    setDeadline(null);
    setPhase('active');
    const audio = audioRef.current;
    if (audio) {
      audio.src = audioSrc(test, testId, partStart + 1);
      audio.load();
      seekAndPlay(0);
    }
  };

  const resumeAudio = () => {
    setAudioState('loading');
    seekAndPlay(pendingOffsetRef.current || 0);
  };

  const resumeFromIntro = () => {
    setPhase('active');
    setAudioState('loading');
    seekAndPlay(pendingOffsetRef.current || 0);
  };

  const handlePlaying = () => {
    setAudioState('playing');
    endedGuardRef.current = false;
    const audio = audioRef.current;
    if (audio) setAudioCurrent(audio.currentTime || 0);
    if (!deadline && audio) {
      // The clock starts the moment the recording actually starts.
      const remaining = computeRemaining(partStart + partIndexRef.current, audio.currentTime || 0);
      pendingOffsetRef.current = 0;
      setDeadline(Date.now() + remaining * 1000);
    }
  };

  // Pausing is allowed; seeking is not. The deadline is intentionally left
  // untouched so the exam clock keeps running while audio is paused.
  const handlePause = () => {
    if (phaseRef.current !== 'active') return;
    const audio = audioRef.current;
    if (!audio || audio.ended) return;
    if (audioStateRef.current === 'playing') setAudioState('paused');
  };

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      if (audio.ended) return;
      setAudioState('loading');
      setAudioCurrent(audio.currentTime || 0);
      const p = audio.play();
      if (p?.catch) p.catch(() => setAudioState('blocked'));
    } else {
      audio.pause();
      setAudioState('paused');
    }
  };

  const handleEnded = () => {
    if (endedGuardRef.current) return;
    endedGuardRef.current = true;
    const idx = partIndexRef.current;
    if (isPart || idx >= parts.length - 1) {
      // Final recording of a full test, or the single recording of a part
      // practice: lock the answers and run the review period before marking.
      const dl = Date.now() + reviewSec * 1000;
      setPhase('review');
      phaseRef.current = 'review';
      setAudioState('ended');
      setDeadline(dl);
      saveSession(book, testId, sessionName, { phase: 'review', partIndex: idx, answers: answersRef.current, deadline: dl });
      return;
    }
    // Lock this part and roll straight into the next recording.
    setAudioState('transitioning');
    transitionTimerRef.current = window.setTimeout(() => {
      const next = idx + 1;
      pendingOffsetRef.current = 0;
      endedGuardRef.current = false;
      autoPlayNextRef.current = true;
      setAudioState('loading');
      setAudioCurrent(0);
      setPartIndex(next);
      partIndexRef.current = next;
      saveSession(book, testId, sessionName, {
        phase: 'active',
        partIndex: next,
        answers: answersRef.current,
        offset: 0,
        estimatedLeft,
      });
    }, 1500);
  };

  const handleTimeUpdate = () => {
    if (phaseRef.current !== 'active') return;
    const now = Date.now();
    if (now - lastTimeSaveRef.current < 1200) return;
    lastTimeSaveRef.current = now;
    const audio = audioRef.current;
    if (audio) setAudioCurrent(audio.currentTime || 0);
    saveSession(book, testId, sessionName, {
      phase: 'active',
      partIndex: partIndexRef.current,
      answers: answersRef.current,
      offset: audio?.currentTime || 0,
      estimatedLeft: deadline ? Math.max(0, Math.ceil((deadline - Date.now()) / 1000)) : estimatedLeft,
    });
  };

  const handleChange = (q, value) => setAnswers((prev) => ({ ...prev, [q]: value }));
  const handleMultiChange = (group, selected) => setAnswers((prev) => ({ ...prev, [group.from]: selected.join(',') }));

  const currentPart = parts[partStart + partIndex] || parts[0];
  const activeGroups = currentPart?.groups || [];
  const answeredCount = countAnsweredInGroups(activeGroups, answers);
  const totalQuestions = isPart ? activeGroups.reduce((sum, g) => sum + (g.to - g.from + 1), 0) : 40;
  const locked = phase === 'review' || audioState === 'transitioning';
  const currentAudioNo = partStart + partIndex + 1;
  const currentDuration = durations[partStart + partIndex] || 0;
  const progressPct = currentDuration ? Math.min(100, Math.max(0, (audioCurrent / currentDuration) * 100)) : 0;
  const isPlaying = audioState === 'playing';
  const firstQ = activeGroups[0]?.from ?? 1;
  const paletteQuestions = isPart
    ? Array.from({ length: activeGroups.reduce((sum, g) => sum + (g.to - g.from + 1), 0) }, (_, i) => firstQ + i)
    : Array.from({ length: 40 }, (_, i) => i + 1);
  const allPartsGroups = parts.flatMap((p) => p.groups);
  const partMinutes = Math.round(durations[partStart] / 60);
  const reviewMinutes = Math.max(1, Math.round(reviewSec / 60));

  // Keep the <audio> element mounted at the same tree position through the
  // intro → exam transition, so the play() call made from the click keeps
  // controlling the same media element.
  return (
    <div className={phase === 'intro' ? 'listening-entry' : 'exam-shell listening-exam'}>
      <audio
        ref={audioRef}
        src={audioSrc(test, testId, currentAudioNo)}
        preload="auto"
        onEnded={handleEnded}
        onPlaying={handlePlaying}
        onPause={handlePause}
        onTimeUpdate={handleTimeUpdate}
        onError={() => setAudioState('error')}
      />

      {phase === 'intro' ? (
        <ExamIntro
          testId={testId}
          test={test}
          sectionLabel="Listening"
          eyebrow={isPart ? `Listening Part ${practicePart} practice · Test ${testId}` : `Listening · Test ${testId}`}
          title={isPart ? `Listening Part ${practicePart}. Just ten questions.` : 'One recording. One chance. Forty answers.'}
          intro={isPart
            ? `You will hear the Part ${practicePart} recording once. When it ends your answers lock and a ${reviewMinutes}-minute review period runs before this 10-question practice set is marked against the official answer key. You can pause and resume, but not skip back or forward.`
            : 'You will hear four recordings once each. You can pause and resume the audio, but you cannot skip back or forward, and each part locks the moment its recording ends.'}
          duration={isPart ? `About ${partMinutes} min recording + ${reviewMinutes}-min review · 10 questions` : 'About 32 minutes, including 2-minute review'}
          icon={Headphones}
          tone="forest"
          rules={isPart ? [
            `One recording: Part ${practicePart}. It plays once — you can pause and resume, but you cannot skip back or forward.`,
            'The countdown keeps running even while the audio is paused.',
            `Answers lock when the recording ends, then a ${reviewMinutes}-minute review period runs. The practice submits automatically at zero, or you can press Submit now.`,
            'Your score is marked against the official key and a full 40-question band equivalent is estimated from this part.',
            'Your paper and audio position are saved, so you can leave and resume later.',
          ] : [
            'Four parts, 40 questions. Each recording plays once — you can pause and resume, but you cannot skip back or forward.',
            'The countdown keeps running even while the audio is paused.',
            'Answers for a part lock as soon as that part’s recording ends, and the next part starts automatically.',
            'After Part 4 there is a 2-minute review period. The test then submits automatically.',
            'Progress is saved automatically, so you can leave and resume this mock later.',
          ]}
          resume={saved ? (isPart ? `You have Part ${practicePart} practice in progress. Resume to continue.` : `You have an exam in progress (Part ${(saved.partIndex ?? 0) + 1}). Resume to continue.`) : null}
          onStart={saved ? resumeFromIntro : start}
          startLabel={isPart ? `Start Part ${practicePart} practice` : 'Start Listening test'}
          tipsSection="listening"
          tipsPart={isPart ? practicePart : null}
        />
      ) : (
        <>
      <ExamTopBar
        section="Listening"
        testId={testId}
        secondsLeft={displaySeconds}
        answered={answeredCount}
        total={totalQuestions}
        onSubmit={phase === 'review' ? () => finalize(false) : undefined}
        submitLabel={isPart ? 'Submit practice' : 'Submit Listening'}
        timerHint={phase === 'review' ? 'review · answers locked' : 'time remaining'}
        warnAt={phase === 'review' ? 120 : 300}
      />

      <div className="listening-workspace">
        <aside className="q-palette listening-palette" aria-label="Question navigator">
          {isPart ? (
            <>
              <div className="palette-title">Part practice</div>
              <div className="listening-part-card">
                <span className="part-step-num active">{practicePart}</span>
                <div>
                  <strong>{currentPart.label}</strong>
                  <small>10 questions · single recording</small>
                </div>
              </div>
              <div className="palette-tip" style={{ marginTop: 12 }}><Lock size={13} /> Answers lock when the recording ends; a {reviewMinutes}-minute review then runs.</div>
            </>
          ) : (
            <>
          <div className="palette-title">Recordings</div>
          <div className="part-steps">
            {parts.map((p, idx) => {
              const state = idx < partIndex ? 'done' : idx === partIndex ? 'current' : 'upcoming';
              const groupList = p.groups;
              const firstQ = groupList[0].from;
              const partAnswered = Array.from({ length: 10 }, (_, i) => firstQ + i).filter((q) => {
                const g = groupList.find((x) => q >= x.from && q <= x.to);
                return g ? isAnswered(g, q, answers) : false;
              }).length;
              return (
                <div key={p.id} className={`part-step ${state}`}>
                  <span className="part-step-num">{idx + 1}</span>
                  <div>
                    <strong>{p.label}</strong>
                    <small>{state === 'done' ? 'Complete · locked' : state === 'current' ? (phase === 'review' ? 'Reviewing' : 'Now playing') : 'Opens next'}</small>
                  </div>
                  <span className="part-step-count">{state === 'upcoming' ? '10' : `${partAnswered}/10`}</span>
                </div>
              );
            })}
          </div>
            </>
          )}

          <div className="palette-title" style={{ marginTop: 18 }}>Questions</div>
          <div className="palette-grid">
            {paletteQuestions.map((q) => {
              const g = (isPart ? activeGroups : allPartsGroups).find((x) => q >= x.from && q <= x.to);
              const done = g ? isAnswered(g, q, answers) : false;
              const inCurrent = isPart || (currentPart && q >= currentPart.groups[0].from && q <= currentPart.groups[currentPart.groups.length - 1].to);
              const clickable = inCurrent && phase !== 'review';
              return (
                <button
                  type="button"
                  key={q}
                  className={`palette-num ${done ? 'answered' : ''} ${inCurrent ? 'current' : 'dim'} ${!clickable ? 'no-click' : ''}`}
                  disabled={!clickable}
                  onClick={() => document.getElementById(`q-${q}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
                  aria-label={`Question ${q}${done ? ', answered' : ', unanswered'}`}
                >
                  {q}
                </button>
              );
            })}
          </div>
          {!isPart && <div className="palette-tip"><Lock size={13} /> Each part locks when its recording ends.</div>}
        </aside>

        <main className="listening-main">
          {phase === 'review' ? (
            <div className="review-card">
              <div className="review-icon"><Headphones size={28} /></div>
              <div>
                <div className="eyebrow">{isPart ? 'Recording complete' : 'Recordings complete'}</div>
                <h2>Review period</h2>
                <p>{isPart
                  ? <>The Part {practicePart} recording has ended, so your answers are now locked. The final <strong>{reviewMinutes}-minute</strong> review clock is running; this practice will submit automatically when it reaches zero.</>
                  : <>All four recordings have ended, so your answers are now locked. The final <strong>{reviewMinutes}-minute</strong> review clock is running; the test will submit automatically when it reaches zero.</>}</p>
                <div className="review-stats">
                  <div><strong>{answeredCount}</strong><span>answered</span></div>
                  <div><strong>{totalQuestions - answeredCount}</strong><span>left blank</span></div>
                  <div><strong>{formatClockSafe(secondsLeft)}</strong><span>review time left</span></div>
                </div>
                <button type="button" className="btn btn-accent" onClick={() => finalize(false)}>{isPart ? 'Submit practice now' : 'Submit now'}</button>
              </div>
            </div>
          ) : (
            <>
              <div className={`recording-bar audio-bar ${isPlaying ? 'is-playing' : 'is-paused'}`}>
                <button
                  type="button"
                  className="audio-toggle"
                  onClick={toggleAudio}
                  disabled={['loading', 'transitioning', 'ended', 'error'].includes(audioState)}
                  aria-label={isPlaying ? 'Pause recording' : 'Play recording'}
                  title={isPlaying ? 'Pause recording' : 'Play recording'}
                >
                  {audioState === 'loading'
                    ? <span className="spinner light" aria-hidden="true" />
                    : isPlaying
                      ? <Pause size={19} fill="currentColor" />
                      : <Play size={19} fill="currentColor" />}
                </button>
                <div className="audio-panel">
                  <div className="audio-top">
                    <div className="recording-info">
                      <span className="recording-kicker"><Volume2 size={14} /> {isPart ? `Recording ${currentAudioNo} · Part ${practicePart} practice` : `Recording ${currentAudioNo} of 4`}</span>
                      <strong>
                        {audioState === 'transitioning' ? `Part ${partIndex + 1} complete`
                          : audioState === 'blocked' ? 'Audio waiting to start'
                            : audioState === 'loading' ? 'Loading recording…'
                              : audioState === 'paused' ? 'Paused'
                                : audioState === 'error' ? 'Recording could not load'
                                  : 'Playing — exam conditions'}
                      </strong>
                    </div>
                    <span className="audio-clock"><strong>{formatClock(audioCurrent)}</strong> / {formatClock(currentDuration)}</span>
                  </div>
                  <div
                    className="audio-progress"
                    role="progressbar"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={Math.round(progressPct)}
                    aria-label="Recording progress — skipping back or forward is disabled"
                  >
                    <div className="audio-progress-fill" style={{ width: `${progressPct}%` }} />
                    <span className="audio-progress-head" style={{ left: `${progressPct}%` }} />
                  </div>
                  <div className="audio-bottom">
                    <span className="audio-status-hint">
                      {audioState === 'paused'
                        ? 'Paused — the exam clock keeps running'
                        : audioState === 'blocked'
                          ? 'Press play to resume from this point'
                          : audioState === 'transitioning'
                            ? 'The next recording starts automatically'
                            : audioState === 'loading'
                              ? 'Preparing the recording…'
                              : 'Play or pause only · this recording plays once'}
                    </span>
                    <span className="recording-pill"><ShieldAlert size={13} /> No skipping back or forward</span>
                  </div>
                </div>
              </div>

              {audioState === 'error' && (
                <div className="audio-alert">
                  <strong>We couldn’t load this recording.</strong>
                  <span>Check your connection and reload the page — your paper is saved.</span>
                </div>
              )}

              {audioState === 'blocked' && (
                <div className="audio-alert action">
                  <div>
                    <strong>Tap to continue the recording</strong>
                    <span>Your browser paused playback. The paper remains saved; playback will continue from where it stopped.</span>
                  </div>
                  <button type="button" className="btn btn-accent btn-sm" onClick={resumeAudio}><Play size={15} /> Play recording</button>
                </div>
              )}

              {audioState === 'transitioning' && (
                <div className="transition-banner">
                  <span className="spinner" aria-hidden="true" />
                  <div>
                    <strong>Part {partIndex + 1} is now locked.</strong>
                    <span>Part {partIndex + 2} begins automatically…</span>
                  </div>
                </div>
              )}

              <div className="listening-paper">
                <div className="part-heading">
                  <span className="part-chip">{isPart ? `Part ${practicePart}` : `Part ${currentAudioNo}`}</span>
                  <div>
                    <h1>{currentPart.label} · Questions {currentPart.groups[0].from}–{currentPart.groups[currentPart.groups.length - 1].to}</h1>
                    <p>{currentPart.context}</p>
                  </div>
                </div>
                {activeGroups.map((g) => (
                  <QuestionGroup key={g.id} group={g} answers={answers} onChange={handleChange} onMultiChange={handleMultiChange} locked={locked} />
                ))}
                <div className="listening-end-note">
                  <ShieldAlert size={15} /> {isPart
                    ? `Answers lock automatically when the Part ${practicePart} recording ends — a ${reviewMinutes}-minute review follows, then your score is shown.`
                    : `Answers for Part ${currentAudioNo} lock automatically when this recording ends.`}
                </div>
              </div>
            </>
          )}
        </main>
      </div>
        </>
      )}
    </div>
  );
}

function formatClockSafe(seconds) {
  const s = Math.max(0, Math.ceil(Number(seconds) || 0));
  const m = Math.floor(s / 60);
  return `${String(m).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}
