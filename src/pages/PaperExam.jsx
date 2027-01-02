import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BookOpen, Check, ChevronLeft, ChevronRight, Clock3, Copy, Expand, FileText, Headphones, Image as ImageIcon,
  Lock, Pause, PenLine, Play, ShieldAlert, TriangleAlert, Volume2,
} from 'lucide-react';
import ExamIntro from '../components/ExamIntro.jsx';
import ExamTopBar from '../components/ExamTopBar.jsx';
import Modal from '../components/Modal.jsx';
import ReadingCopyLayer from '../components/ReadingCopyLayer.jsx';
import SpeakingExam from './SpeakingExam.jsx';
import { PAPER_READING_TEXT } from '../data/paperReadingText.js';
import { formatClock } from '../lib/format.js';
import { partBandEquivalent, readinessLabel } from '../lib/band.js';
import { clearSession, loadSession, makeId, recordMockAttempt, saveAttempt, saveSession } from '../lib/storage.js';
import { useCountdown } from '../lib/hooks.js';
import {
  buildPaperItems, countPaperAnswered, getMultiPicked, paperRange, scorePaper,
} from '../lib/paperScoring.js';
import { countWords, evaluateTask, evaluateWritingTest } from '../lib/writingEval.js';
import { isAiConfigured } from '../lib/ai.js';

const MULTI_OPTIONS = ['A', 'B', 'C', 'D', 'E'];
const TFNG_OPTIONS = ['TRUE', 'FALSE', 'NOT GIVEN'];
const YNNG_OPTIONS = ['YES', 'NO', 'NOT GIVEN'];
const LETTER_OPTIONS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'];

/* ---------------- Paper page viewer ---------------- */
function PaperViewer({ pages, pageIndex, setPageIndex, onZoom, label }) {
  return (
    <div className="paper-viewer">
      <div className="paper-viewer-bar">
        <button type="button" className="btn btn-outline btn-sm" disabled={pageIndex === 0} onClick={() => setPageIndex(pageIndex - 1)}>
          <ChevronLeft size={15} /> Prev
        </button>
        <div className="paper-page-strip" role="tablist" aria-label="Paper pages">
          {pages.map((_, i) => (
            <button type="button" key={i} className={i === pageIndex ? 'active' : ''} onClick={() => setPageIndex(i)} aria-label={`Page ${i + 1}`}>{i + 1}</button>
          ))}
        </div>
        <span className="paper-page-count">Page {pageIndex + 1} / {pages.length}</span>
        <button type="button" className="icon-btn" onClick={() => onZoom(pageIndex)} aria-label="Enlarge page" title="Enlarge page"><Expand size={16} /></button>
        <button type="button" className="btn btn-outline btn-sm" disabled={pageIndex === pages.length - 1} onClick={() => setPageIndex(pageIndex + 1)}>
          Next <ChevronRight size={15} />
        </button>
      </div>
      <div className="paper-page-frame">
        <img key={pages[pageIndex]} src={pages[pageIndex]} alt={`${label} — page ${pageIndex + 1}`} loading="eager" />
      </div>
    </div>
  );
}

/* ---------------- Generic answer sheet ---------------- */
function AnswerSheet({ test, section, range, answers, onChange, activeFrom, activeTo, partLabel, phaseLabel, lockedAll = false }) {
  const items = useMemo(() => buildPaperItems(test, section, range.from, range.to), [test, section, range.from, range.to]);
  const answered = countPaperAnswered(test, section, answers, range.from, range.to);
  const total = range.to - range.from + 1;

  const stateOf = (item) => {
    if (lockedAll) return 'locked';
    if (activeFrom == null) return 'active';
    if (item.from >= activeFrom && item.to <= activeTo) return 'active';
    return item.to < activeFrom ? 'locked' : 'upcoming';
  };

  return (
    <div className="paper-answer-sheet">
      <div className="answer-sheet-head">
        <div>
          <div className="eyebrow">Answer sheet</div>
          <h2>{section === 'listening' ? 'Listening' : 'Reading'} · Questions {range.from}–{range.to}</h2>
        </div>
        <div className="answer-sheet-progress"><strong>{answered}</strong> / {total}<small>answered</small></div>
      </div>
      {partLabel && <div className="answer-sheet-part">{partLabel} {phaseLabel ? `· ${phaseLabel}` : ''}</div>}
      <div className="answer-sheet-note">Type or select your answers here — the original question paper stays on the left. Your answers are saved automatically.</div>
      <div className="answer-rows">
        {items.map((item) => {
          const st = stateOf(item);
          const disabled = st !== 'active';
          const userVal = answers?.[item.from] ?? '';
          const statusTag = st === 'locked' ? <span className="ans-lock"><Lock size={11} /> Locked</span> : st === 'upcoming' ? <span className="ans-upcoming">Opens next</span> : null;
          if (item.kind === 'multi') {
            const picked = getMultiPicked(answers, item);
            return (
              <div className={`answer-row ${st !== 'active' ? 'inactive' : ''}`} key={`m-${item.from}`}>
                <div className="answer-row-top">
                  <span className="answer-q">{item.label}</span>
                  <span className="answer-prompt">Choose TWO letters ({picked.length}/2 selected)</span>
                  {statusTag}
                </div>
                <div className="answer-multi-options">
                  {MULTI_OPTIONS.map((letter) => {
                    const on = picked.includes(letter);
                    return (
                      <button
                        type="button"
                        key={letter}
                        className={`paper-letter-btn ${on ? 'selected' : ''}`}
                        disabled={disabled || (!on && picked.length >= 2)}
                        onClick={() => {
                          const next = on ? picked.filter((l) => l !== letter) : [...picked, letter];
                          onChange(item.from, next.join(','));
                        }}
                        aria-pressed={on}
                      >
                        {on ? <Check size={14} strokeWidth={3} /> : letter}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          }
          const selectOptions = item.kind === 'tfng' ? TFNG_OPTIONS : item.kind === 'ynng' ? YNNG_OPTIONS : item.kind === 'letter' ? LETTER_OPTIONS : null;
          return (
            <div className={`answer-row ${st !== 'active' ? 'inactive' : ''}`} key={`q-${item.from}`}>
              <span className="answer-q">{item.label}</span>
              {selectOptions ? (
                <select
                  className={`letter-select paper-select ${userVal ? 'has-value' : ''}`}
                  value={userVal}
                  disabled={disabled}
                  onChange={(e) => onChange(item.from, e.target.value)}
                  aria-label={`Answer for question ${item.label}`}
                >
                  <option value="">Select…</option>
                  {selectOptions.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              ) : (
                <input
                  className="gap-input paper-gap"
                  value={userVal}
                  disabled={disabled}
                  onChange={(e) => onChange(item.from, e.target.value)}
                  placeholder={item.kind === 'gap' ? 'Your answer' : ''}
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="off"
                  spellCheck="false"
                  aria-label={`Answer for question ${item.label}`}
                />
              )}
              {statusTag}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================
   Paper Listening exam (single-section or part practice)
   ============================================================ */
function PaperListeningExam({ book, testId, test, mockId, practicePart }) {
  const navigate = useNavigate();
  const isPart = Boolean(practicePart);
  const baseSession = isPart ? `listening.p${practicePart}` : 'listening';
  const sessionName = mockId && !isPart ? `${baseSession}@${mockId}` : baseSession;
  const saved = useMemo(() => loadSession(book, testId, sessionName), [book, testId, sessionName]);
  const parts = test.listening.parts || null;
  const durations = test.listening.durations;
  const partStart = isPart ? Number(practicePart) - 1 : 0;
  const totalParts = isPart ? 1 : (parts ? parts.length : 4);
  const reviewSec = Number(test.listening.reviewSec) || 120;
  const initialEstimate = isPart ? durations[partStart] + reviewSec : test.listening.durationSec;
  const [pageIndex, setPageIndex] = useState(0);
  const [zoomPage, setZoomPage] = useState(null);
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
  const answersMp = useRef({});
  void answersMp;
  const phaseRef = useRef(phase);
  const partIndexRef = useRef(partIndex);
  const audioStateRef = useRef(audioState);
  const submittedRef = useRef(false);
  const endedGuardRef = useRef(false);
  const lastSaveRef = useRef(0);
  const transitionRef = useRef(null);
  const autoPlayNextRef = useRef(false);
  answersRef.current = answers;
  phaseRef.current = phase;
  partIndexRef.current = partIndex;
  audioStateRef.current = audioState;

  const secondsLeft = useCountdown(deadline, () => finalize(true), phase === 'active' || phase === 'review');
  const displaySeconds = deadline ? secondsLeft : estimatedLeft;
  const audioNo = partStart + partIndex + 1;
  const currentDuration = durations[partStart + partIndex] || 0;
  const progressPct = currentDuration ? Math.min(100, Math.max(0, (audioCurrent / currentDuration) * 100)) : 0;
  const isPlaying = audioState === 'playing';
  const range = useMemo(() => paperRange(test, 'listening', isPart ? practicePart : null), [test, isPart, practicePart]);

  function finalize(auto = false) {
    if (submittedRef.current) return;
    submittedRef.current = true;
    const scored = scorePaper(test, 'listening', answersRef.current, range.from, range.to);
    const band = partBandEquivalent('listening', scored.raw, scored.total);
    const breakdown = isPart
      ? [{ id: `part${practicePart}`, label: `Part ${practicePart}`, raw: scored.raw, total: scored.total }]
      : [1, 2, 3, 4].map((n) => {
          const r = scorePaper(test, 'listening', answersRef.current, (n - 1) * 10 + 1, n * 10);
          return { id: `part${n}`, label: `Part ${n}`, raw: r.raw, total: r.total };
        });
    const attempt = {
      id: makeId('att'), book, testId, section: 'listening', paper: true,
      ...(isPart ? { scope: 'part', partNo: Number(practicePart) } : {}),
      date: new Date().toISOString(), raw: scored.raw, total: scored.total, band, results: scored.results,
      partBreakdown: breakdown, readiness: null, autoSubmitted: auto,
      mockId: mockId && !isPart ? mockId : null,
    };
    saveAttempt(attempt);
    clearSession(book, testId, sessionName);
    if (mockId && !isPart) recordMockAttempt(mockId, 'listening', attempt.id);
    navigate(`/result/${attempt.id}`, { replace: true });
  }

  useEffect(() => {
    if (phase !== 'active') return;
    saveSession(book, testId, sessionName, {
      phase: 'active', partIndex, answers, offset: audioRef.current?.currentTime || 0,
      estimatedLeft: deadline ? secondsLeft : estimatedLeft,
    });
  }, [phase, partIndex, answers, book, testId, sessionName, deadline, secondsLeft, estimatedLeft]);

  useEffect(() => {
    if (!autoPlayNextRef.current || phase !== 'active') return;
    autoPlayNextRef.current = false;
    const audio = audioRef.current;
    if (!audio) return;
    audio.load();
    const p = audio.play();
    if (p?.catch) p.catch(() => setAudioState('blocked'));
  }, [partIndex, phase]);

  useEffect(() => {
    const handler = (e) => { if (phase === 'active') { e.preventDefault(); e.returnValue = ''; } };
    window.addEventListener('beforeunload', handler);
    return () => {
      window.removeEventListener('beforeunload', handler);
      if (transitionRef.current) window.clearTimeout(transitionRef.current);
    };
  }, [phase]);

  const computeRemaining = (absIdx, currentTime = 0) => {
    const after = isPart ? 0 : durations.slice(absIdx + 1).reduce((a, b) => a + b, 0);
    const current = Math.max(0, durations[absIdx] - currentTime);
    return Math.ceil(after + current + reviewSec);
  };

  const playAt = (offset) => {
    const audio = audioRef.current;
    if (!audio) return;
    const tryPlay = () => {
      if (offset > 0) { try { audio.currentTime = offset; } catch { /* ignore */ } }
      setAudioCurrent(offset > 0 ? offset : audio.currentTime || 0);
      const p = audio.play();
      if (p?.catch) p.catch(() => setAudioState('blocked'));
    };
    if (offset > 0 && audio.readyState < 1) {
      audio.addEventListener('loadedmetadata', tryPlay, { once: true });
      audio.load();
    } else tryPlay();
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
    setPageIndex(0);
    setPhase('active');
    const audio = audioRef.current;
    if (audio) {
      audio.src = test.listening.audioUrl(partStart + 1);
      audio.load();
      playAt(0);
    }
  };
  const resumeAudio = () => { setAudioState('loading'); playAt(pendingOffsetRef.current || 0); };
  const resumeFromIntro = () => {
    setPhase('active');
    setAudioState('loading');
    playAt(pendingOffsetRef.current || 0);
    if (saved?.pageIndex != null) setPageIndex(saved.pageIndex);
  };

  const handlePlaying = () => {
    setAudioState('playing');
    endedGuardRef.current = false;
    const audio = audioRef.current;
    if (audio) setAudioCurrent(audio.currentTime || 0);
    if (!deadline && audio) {
      const remaining = computeRemaining(partStart + partIndexRef.current, audio.currentTime || 0);
      pendingOffsetRef.current = 0;
      setDeadline(Date.now() + remaining * 1000);
    }
  };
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
    if (isPart || idx >= totalParts - 1) {
      // Final recording of a full paper, or the single recording of a part
      // practice: lock the answers and run the review period before marking.
      const dl = Date.now() + reviewSec * 1000;
      setPhase('review');
      phaseRef.current = 'review';
      setAudioState('ended');
      setDeadline(dl);
      saveSession(book, testId, sessionName, { phase: 'review', partIndex: idx, answers: answersRef.current, deadline: dl });
      return;
    }
    setAudioState('transitioning');
    transitionRef.current = window.setTimeout(() => {
      const next = idx + 1;
      pendingOffsetRef.current = 0;
      endedGuardRef.current = false;
      autoPlayNextRef.current = true;
      setAudioState('loading');
      setAudioCurrent(0);
      setPartIndex(next);
      partIndexRef.current = next;
    }, 1400);
  };

  const handleTimeUpdate = () => {
    if (phaseRef.current !== 'active') return;
    const now = Date.now();
    if (now - lastSaveRef.current < 1200) return;
    lastSaveRef.current = now;
    const audio = audioRef.current;
    if (audio) setAudioCurrent(audio.currentTime || 0);
    saveSession(book, testId, sessionName, {
      phase: 'active', partIndex: partIndexRef.current, answers: answersRef.current,
      offset: audio?.currentTime || 0, estimatedLeft: deadline ? Math.max(0, Math.ceil((deadline - Date.now()) / 1000)) : estimatedLeft, pageIndex,
    });
  };

  const answeredCount = countPaperAnswered(test, 'listening', answers, range.from, range.to);
  const totalQuestions = range.to - range.from + 1;
  const activePartNo = partStart + partIndex + 1;
  const activeFrom = (activePartNo - 1) * 10 + 1;
  const activeTo = activePartNo * 10;
  const partMinutes = Math.round(durations[partStart] / 60);
  const reviewMinutes = Math.max(1, Math.round(reviewSec / 60));

  return (
    <div className={phase === 'intro' ? 'listening-entry' : 'exam-shell paper-exam paper-listening'}>
      <audio ref={audioRef} src={test.listening.audioUrl(phase === 'intro' ? partStart + 1 : audioNo)} preload="auto" onPlay={handlePlaying} onPlaying={handlePlaying} onPause={handlePause} onEnded={handleEnded} onTimeUpdate={handleTimeUpdate} onError={() => setAudioState('error')} />
      {phase === 'intro' ? (
          <ExamIntro
            testId={testId} test={test} sectionLabel="Listening"
            eyebrow={`${test.book ? `Cambridge ${test.book}` : 'Cambridge'} · Listening${isPart ? ` Part ${practicePart}` : ''} · Test ${test.id}`}
            title={isPart ? `Listening Part ${practicePart}.` : 'Listening — original paper, on-screen answer sheet.'}
            intro={isPart
              ? `The original Cambridge paper pages for Part ${practicePart} are on screen while you answer its 10 questions. The recording plays once; you can pause and resume, but not skip backwards or forwards. When it ends your answers lock and a ${reviewMinutes}-minute review period runs before marking.`
              : 'Read the original question pages on the left and type your answers into the answer sheet. Each recording plays once; you can pause and resume, but the exam clock keeps running.'}
            duration={isPart ? `About ${partMinutes} min recording + ${reviewMinutes}-min review · 10 questions` : 'About 30–35 minutes + 2-minute review'}
            icon={Headphones} tone="forest"
            rules={isPart ? [
              `One recording: Part ${practicePart}. It plays once — play/pause is allowed, skipping back or forward is not.`,
              'The countdown keeps running while the audio is paused.',
              `You can only answer this part’s 10 questions; answers lock when the recording ends, then a ${reviewMinutes}-minute review period runs and the practice submits automatically at zero (or press Submit now).`,
              'The score is exact for this part, with a 40-question band equivalent.',
            ] : [
              'Four recordings play once each. Play/pause is allowed, but there are no back or forward controls and the countdown never stops.',
              'Answer sheet rows for the current part unlock while it plays; earlier parts lock and later parts open automatically.',
              'After Part 4 a 2-minute locked review runs, then the paper submits itself.',
              'Your answers, audio position and current part are saved automatically.',
            ]}
            resume={saved ? `You have ${isPart ? `Part ${practicePart}` : 'this Listening paper'} in progress. Resume to continue.` : null}
            onStart={saved ? resumeFromIntro : start}
            startLabel={isPart ? `Start Part ${practicePart} practice` : 'Start Listening test'}
            tipsSection="listening"
            tipsPart={isPart ? practicePart : null}
          />
      ) : (
        <>
      <ExamTopBar
        section={isPart ? `Listening Part ${practicePart}` : 'Listening'} testId={testId} secondsLeft={displaySeconds}
        answered={answeredCount} total={totalQuestions}
        onSubmit={phase === 'review' ? () => finalize(false) : undefined} submitLabel={isPart ? 'Submit practice' : 'Submit Listening'}
        timerHint={phase === 'review' ? 'review · answers locked' : 'time remaining'} warnAt={phase === 'review' ? 120 : 300}
      />
      <div className="paper-workspace">
        <section className="paper-left">
          {phase !== 'review' ? (
            <div className={`recording-bar audio-bar ${isPlaying ? 'is-playing' : 'is-paused'}`}>
              <button type="button" className="audio-toggle" onClick={toggleAudio} disabled={['loading', 'transitioning', 'ended', 'error'].includes(audioState)} aria-label={isPlaying ? 'Pause recording' : 'Play recording'} title={isPlaying ? 'Pause recording' : 'Play recording'}>
                {audioState === 'loading' ? <span className="spinner light" aria-hidden="true" /> : isPlaying ? <Pause size={19} fill="currentColor" /> : <Play size={19} fill="currentColor" />}
              </button>
              <div className="audio-panel">
                <div className="audio-top">
                  <div className="recording-info">
                    <span className="recording-kicker"><Volume2 size={14} /> Recording {audioNo} {isPart ? `· Part ${practicePart} practice` : 'of 4'}</span>
                    <strong>{audioState === 'transitioning' ? `Part ${audioNo} complete` : audioState === 'blocked' ? 'Audio waiting to start' : audioState === 'loading' ? 'Loading recording…' : audioState === 'paused' ? 'Paused' : audioState === 'error' ? 'Recording could not load' : 'Playing — exam conditions'}</strong>
                  </div>
                  <span className="audio-clock"><strong>{formatClock(audioCurrent)}</strong> / {formatClock(currentDuration)}</span>
                </div>
                <div className="audio-progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progressPct)} aria-label="Recording progress — skipping is disabled">
                  <div className="audio-progress-fill" style={{ width: `${progressPct}%` }} />
                  <span className="audio-progress-head" style={{ left: `${progressPct}%` }} />
                </div>
                <div className="audio-bottom">
                  <span className="audio-status-hint">{audioState === 'paused' ? 'Paused — the exam clock keeps running' : audioState === 'blocked' ? 'Press play to resume from this point' : audioState === 'transitioning' ? 'The next recording starts automatically' : 'Play or pause only · this recording plays once'}</span>
                  <span className="recording-pill"><ShieldAlert size={13} /> No skipping back or forward</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="review-card paper-review-card">
              <div className="review-icon"><Headphones size={28} /></div>
              <div>
                <div className="eyebrow">{isPart ? 'Recording complete' : 'Recordings complete'}</div>
                <h2>Review period</h2>
                <p>{isPart
                  ? `The Part ${practicePart} recording has ended, so your answers are locked. The final ${reviewMinutes}-minute review clock is running; this practice will submit automatically at zero.`
                  : `All four recordings have ended, so your answers are locked. The final ${reviewMinutes}-minute review clock is running; the paper will submit automatically at zero.`}</p>
                <button type="button" className="btn btn-accent" onClick={() => finalize(false)}>{isPart ? 'Submit practice now' : 'Submit now'}</button>
              </div>
            </div>
          )}
          {audioState === 'error' && <div className="audio-alert"><strong>We couldn’t load this recording.</strong><span>Check your connection and reload — your answers are saved.</span></div>}
          {audioState === 'blocked' && phase !== 'review' && (
            <div className="audio-alert action">
              <div><strong>Tap to continue the recording</strong><span>Your browser paused playback. It continues from this point; the clock keeps running.</span></div>
              <button type="button" className="btn btn-accent btn-sm" onClick={resumeAudio}><Play size={15} /> Play recording</button>
            </div>
          )}
          <PaperViewer pages={test.listening.pageFiles} pageIndex={pageIndex} setPageIndex={setPageIndex} onZoom={setZoomPage} label={`Cambridge ${test.book} Listening Test ${test.id}`} />
        </section>
        <aside className="paper-right">
          <AnswerSheet
            test={test} section="listening" range={range} answers={answers}
            onChange={(q, val) => setAnswers((prev) => ({ ...prev, [q]: val }))}
            activeFrom={phase === 'review' ? null : (isPart ? activeFrom : activeFrom)}
            activeTo={isPart ? activeTo : activeTo}
            partLabel={isPart ? `Part ${practicePart}` : `Part ${activePartNo} of 4`}
            phaseLabel={phase === 'review' ? 'Review period — all answers locked' : audioState === 'blocked' ? 'Audio waiting' : audioState === 'paused' ? 'Audio paused' : 'Now playing'}
            lockedAll={phase === 'review'}
          />
        </aside>
      </div>
      <Modal open={zoomPage != null} title={`Cambridge ${test.book} · Listening · Page ${(zoomPage ?? 0) + 1}`} onClose={() => setZoomPage(null)} size="xl">
        {zoomPage != null && <div className="zoom-figure"><img src={test.listening.pageFiles[zoomPage]} alt={`Listening page ${zoomPage + 1}`} /></div>}
      </Modal>
        </>
      )}
    </div>
  );
}

/* ============================================================
   Paper Reading exam (single-section or passage practice)
   ============================================================ */
function PaperReadingExam({ book, testId, test, mockId, practicePart }) {
  const navigate = useNavigate();
  const isPart = Boolean(practicePart);
  const baseSession = isPart ? `reading.p${practicePart}` : 'reading';
  const sessionName = mockId && !isPart ? `${baseSession}@${mockId}` : baseSession;
  const saved = useMemo(() => loadSession(book, testId, sessionName), [book, testId, sessionName]);
  const durationSec = isPart ? 20 * 60 : test.reading.durationSec;
  const [phase, setPhase] = useState(saved ? 'exam' : 'intro');
  const [deadline, setDeadline] = useState(saved?.deadline ?? null);
  const [answers, setAnswers] = useState(saved?.answers ?? {});
  const [pageIndex, setPageIndex] = useState(saved?.pageIndex ?? 0);
  const [zoomPage, setZoomPage] = useState(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [mobilePane, setMobilePane] = useState('answers');
  const [viewMode, setViewMode] = useState('paper');
  const submittedRef = useRef(false);
  const range = useMemo(() => paperRange(test, 'reading', isPart ? practicePart : null), [test, isPart, practicePart]);
  const totalQuestions = range.to - range.from + 1;
  const copyPassages = PAPER_READING_TEXT?.[test.book]?.[test.id] || [];
  const firstPassageNo = isPart ? Number(practicePart) : 1;
  const visiblePassages = isPart ? copyPassages.filter((_, i) => i === firstPassageNo - 1) : copyPassages;

  const finalize = (auto = false) => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    const scored = scorePaper(test, 'reading', answers, range.from, range.to);
    const band = partBandEquivalent('reading', scored.raw, scored.total);
    const breakdown = isPart
      ? [{ id: `p${practicePart}`, label: `Passage ${practicePart}`, raw: scored.raw, total: scored.total }]
      : test.reading.passages.map((p, i) => {
          const r = scorePaper(test, 'reading', answers, p.from, p.to);
          return { id: `p${i + 1}`, label: `Passage ${i + 1}`, raw: r.raw, total: r.total };
        });
    const attempt = {
      id: makeId('att'), book, testId, section: 'reading', paper: true,
      ...(isPart ? { scope: 'part', partNo: Number(practicePart) } : {}),
      date: new Date().toISOString(), raw: scored.raw, total: scored.total, band, results: scored.results,
      partBreakdown: breakdown, readiness: null, autoSubmitted: auto,
      mockId: mockId && !isPart ? mockId : null,
      durationSec: deadline ? Math.max(0, Math.round((Date.now() - (deadline - durationSec * 1000)) / 1000)) : null,
    };
    saveAttempt(attempt);
    clearSession(book, testId, sessionName);
    if (mockId && !isPart) recordMockAttempt(mockId, 'reading', attempt.id);
    navigate(`/result/${attempt.id}`, { replace: true });
  };

  const secondsLeft = useCountdown(deadline, () => finalize(true), phase === 'exam');

  useEffect(() => {
    if (phase !== 'exam') return;
    saveSession(book, testId, sessionName, { deadline, answers, pageIndex, section: 'reading' });
  }, [phase, deadline, answers, pageIndex, book, testId, sessionName]);

  useEffect(() => {
    const handler = (e) => { if (phase === 'exam') { e.preventDefault(); e.returnValue = ''; } };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, [phase]);

  const start = () => {
    const dl = Date.now() + durationSec * 1000;
    setDeadline(dl);
    setAnswers({});
    setPageIndex(0);
    setViewMode('paper');
    setPhase('exam');
    saveSession(book, testId, sessionName, { deadline: dl, answers: {}, pageIndex: 0, section: 'reading' });
  };

  const answeredCount = phase === 'exam' ? countPaperAnswered(test, 'reading', answers, range.from, range.to) : 0;
  const unanswered = totalQuestions - answeredCount;

  if (phase === 'intro') {
    return (
      <ExamIntro
        testId={testId} test={test} sectionLabel="Reading"
        eyebrow={`Cambridge ${test.book} · Reading${isPart ? ` Passage ${practicePart}` : ''} · Test ${test.id}`}
        title={isPart ? `Reading Passage ${practicePart}. Twenty minutes.` : 'Reading — original paper, on-screen answer sheet.'}
        intro={isPart
          ? `Read Passage ${practicePart} in the original Cambridge paper pages and enter its ${totalQuestions} answers on the answer sheet. You have 20 minutes; the score is shown straight after you submit.`
          : `Read all three passages in the original Cambridge paper pages and type your 40 answers into the answer sheet. You have 60 minutes; the paper submits automatically at zero.`}
        duration={isPart ? `20 minutes · ${totalQuestions} questions` : '60 minutes · 40 questions'}
        icon={BookOpen} tone="paper"
        rules={isPart ? [
          'The 20-minute clock starts as soon as you begin and cannot be paused.',
          'Use Prev / Next or the page numbers to move through the original pages. Enlarge any page if you need to.',
          `Answer sheet contains Questions ${range.from}–${range.to} only. Submit before the clock reaches zero.`,
          'Switch the left pane to Selectable text to copy/paste or drag words from the passage into an answer blank.',
          'Your score is exact for this passage, with a 40-question band equivalent.',
        ] : [
          'The 60-minute clock starts as soon as you begin and cannot be paused.',
          'Use Prev / Next or the page numbers to move through all passages and questions.',
          'Type your answers on the right; every answer can be changed until you submit.',
          'Switch the left pane to Selectable text to copy/paste or drag words from the passage into an answer blank.',
          'When time runs out, the paper submits itself and your band is shown immediately.',
        ]}
        onStart={start}
        startLabel={isPart ? `Start Passage ${practicePart} practice` : 'Start Reading test'}
        tipsSection="reading"
        tipsPart={isPart ? practicePart : null}
      />
    );
  }

  return (
    <div className="exam-shell paper-exam paper-reading">
      <ExamTopBar
        section={isPart ? `Reading Passage ${practicePart}` : 'Reading'} testId={testId} secondsLeft={secondsLeft}
        answered={answeredCount} total={totalQuestions}
        onSubmit={() => setConfirmOpen(true)} submitLabel={isPart ? 'Finish practice' : 'Finish Reading'}
        timerHint="time remaining" warnAt={180}
      />
      <div className="paper-mobile-toggle">
        <button type="button" className={mobilePane === 'paper' ? 'active' : ''} onClick={() => setMobilePane('paper')}>Question paper</button>
        <button type="button" className={mobilePane === 'answers' ? 'active' : ''} onClick={() => setMobilePane('answers')}>Answer sheet</button>
      </div>
      <div className="paper-workspace">
        <section className={`paper-left ${mobilePane !== 'paper' ? 'mobile-hidden' : ''}`}>
          <div className="reading-view-toggle" role="tablist" aria-label="Reading source view">
            <button
              type="button" role="tab" aria-selected={viewMode === 'paper'}
              className={viewMode === 'paper' ? 'active' : ''}
              onClick={() => setViewMode('paper')}
            >
              <ImageIcon size={15} /> Original paper
            </button>
            <button
              type="button" role="tab" aria-selected={viewMode === 'text'}
              className={viewMode === 'text' ? 'active' : ''}
              onClick={() => setViewMode('text')}
            >
              <FileText size={15} /> Selectable text
            </button>
          </div>
          {viewMode === 'text' && visiblePassages.length > 0 ? (
            <div className="paper-text-pane" data-copy-source="passage">
              <div className="paper-text-note">
                <Copy size={15} />
                <span>
                  Select a word or phrase, then tap <strong>Copy</strong> and tap an answer box to paste — or drag the selection into a blank.
                  {' '}The original page images remain the authoritative paper.
                </span>
              </div>
              {visiblePassages.map((passage, idx) => (
                <article className="paper-text-passage" key={idx}>
                  <h2>Reading Passage {firstPassageNo + idx}</h2>
                  {passage.blocks.map((block, bi) => (
                    <p key={bi} className={block.label ? 'has-label' : ''}>
                      {block.label && <span className="para-label">{block.label}</span>}
                      {block.text}
                    </p>
                  ))}
                </article>
              ))}
            </div>
          ) : (
            <PaperViewer pages={test.reading.pageFiles} pageIndex={pageIndex} setPageIndex={setPageIndex} onZoom={setZoomPage} label={`Cambridge ${test.book} Reading Test ${test.id}`} />
          )}
        </section>
        <aside className={`paper-right ${mobilePane !== 'answers' ? 'mobile-hidden' : ''}`}>
          <AnswerSheet
            test={test} section="reading" range={range} answers={answers}
            onChange={(q, val) => setAnswers((prev) => ({ ...prev, [q]: val }))}
            partLabel={isPart ? `Passage ${practicePart} of 3` : 'All three passages'}
            phaseLabel="Answer sheet"
          />
        </aside>
      </div>
      <Modal open={zoomPage != null} title={`Cambridge ${test.book} · Reading · Page ${(zoomPage ?? 0) + 1}`} onClose={() => setZoomPage(null)} size="xl">
        {zoomPage != null && <div className="zoom-figure"><img src={test.reading.pageFiles[zoomPage]} alt={`Reading page ${zoomPage + 1}`} /></div>}
      </Modal>
      <Modal
        open={confirmOpen} title={isPart ? `Submit Passage ${practicePart} practice?` : 'Submit Reading test?'} onClose={() => setConfirmOpen(false)}
        footer={(<><button type="button" className="btn btn-outline" onClick={() => setConfirmOpen(false)}>Keep working</button><button type="button" className="btn btn-accent" onClick={() => finalize(false)}>{isPart ? 'Submit practice' : 'Submit Reading'}</button></>)}
      >
        <p className="modal-lead">Once submitted, your answers are locked and the official answer key is revealed.</p>
        <div className="confirm-stats">
          <div><strong>{answeredCount}</strong><span>answered</span></div>
          <div className={unanswered > 0 ? 'warn' : ''}><strong>{unanswered}</strong><span>unanswered</span></div>
          <div><strong>{Math.ceil(secondsLeft / 60)} min</strong><span>left on the clock</span></div>
        </div>
        {unanswered > 0 && <p className="modal-warn">You still have {unanswered} unanswered question{unanswered === 1 ? '' : 's'}. Unanswered questions score zero.</p>}
      </Modal>
      <ReadingCopyLayer />
    </div>
  );
}

/* ============================================================
   Paper Writing exam (Cambridge 21 only)
   ============================================================ */
function PaperWritingExam({ book, testId, test, mockId, practiceTask }) {
  const navigate = useNavigate();
  const isPart = Boolean(practiceTask);
  const partNo = isPart ? Number(practiceTask) : null;
  const baseSession = isPart ? `writing.t${partNo}` : 'writing';
  const sessionName = mockId && !isPart ? `${baseSession}@${mockId}` : baseSession;
  const saved = useMemo(() => loadSession(book, testId, sessionName), [book, testId, sessionName]);
  const allTasks = test.writing.tasks;
  const tasks = isPart ? allTasks.filter((t) => t.id === partNo) : allTasks;
  const taskDurationSec = isPart ? tasks[0].recommendedMinutes * 60 : test.writing.durationSec;
  const initialResponses = isPart ? { [partNo]: '' } : { 1: '', 2: '' };
  const [phase, setPhase] = useState(saved ? 'exam' : 'intro');
  const [deadline, setDeadline] = useState(saved?.deadline ?? null);
  const [responses, setResponses] = useState(saved?.responses ?? initialResponses);
  const [activeTask, setActiveTask] = useState(isPart ? partNo : (saved?.activeTask ?? 1));
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [zoomImage, setZoomImage] = useState(null);
  const submittedRef = useRef(false);
  const aiOn = isAiConfigured();

  const finalize = (auto = false) => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    let evaluation;
    let attempt;
    if (isPart) {
      const single = evaluateTask(tasks[0], responses[partNo] || '', partNo);
      evaluation = { single: true, tasks: { [partNo]: single }, band: single.band, wordCount: single.wordCount };
      attempt = {
        id: makeId('att'), book, testId, section: 'writing', paper: true, scope: 'part', partNo,
        date: new Date().toISOString(), raw: null, total: 1, band: evaluation.band,
        writing: { responses, evaluation }, autoSubmitted: auto, mockId: null, readiness: null, aiRequested: aiOn,
      };
    } else {
      evaluation = evaluateWritingTest(test, responses);
      attempt = {
        id: makeId('att'), book, testId, section: 'writing', paper: true,
        date: new Date().toISOString(), raw: null, total: 2, band: evaluation.band,
        writing: { responses, evaluation }, autoSubmitted: auto, mockId: mockId || null, readiness: null, aiRequested: aiOn,
      };
    }
    saveAttempt(attempt);
    clearSession(book, testId, sessionName);
    if (mockId && !isPart) recordMockAttempt(mockId, 'writing', attempt.id);
    navigate(`/result/${attempt.id}`, { replace: true });
  };

  const secondsLeft = useCountdown(deadline, () => finalize(true), phase === 'exam');

  useEffect(() => {
    if (phase !== 'exam') return;
    saveSession(book, testId, sessionName, { phase: 'exam', deadline, responses, activeTask });
  }, [phase, deadline, responses, activeTask, book, testId, sessionName]);

  useEffect(() => {
    const handler = (e) => { if (phase === 'exam') { e.preventDefault(); e.returnValue = ''; } };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, [phase]);

  const start = () => {
    const dl = Date.now() + taskDurationSec * 1000;
    setDeadline(dl);
    setResponses(initialResponses);
    setActiveTask(isPart ? partNo : 1);
    setPhase('exam');
    saveSession(book, testId, sessionName, { phase: 'exam', deadline: dl, responses: initialResponses, activeTask: isPart ? partNo : 1 });
  };

  if (phase === 'intro') {
    const first = allTasks[0];
    const second = allTasks[1];
    return (
      <ExamIntro
        testId={testId} test={test} sectionLabel="Writing"
        eyebrow={`Cambridge ${test.book} · Writing${isPart ? ` Task ${partNo}` : ''} · Test ${test.id}`}
        title={isPart ? (partNo === 1 ? 'One chart. Twenty minutes. Task 1 only.' : 'One essay. Forty minutes. Task 2 only.') : 'Two tasks. One hour. Original paper pages.'}
        intro={isPart
          ? `Practise Writing Task ${partNo} on its own using the original Cambridge task page. You get an estimated task band and access to the official sample answer pages.`
          : 'Write both tasks using the original Cambridge task pages on the left and the editor on the right. Submit to get an estimated Writing band plus the official sample answer pages.'}
        duration={isPart ? `${tasks[0].recommendedMinutes} minutes · at least ${tasks[0].minWords} words` : '60 minutes'}
        icon={PenLine} tone="coral"
        rules={isPart ? [
          `This is Writing Task ${partNo} only: ${tasks[0].prompt.slice(0, 70)}…`,
          `You have ${tasks[0].recommendedMinutes} minutes. The clock cannot be paused and auto-submits at zero.`,
          'Your answer is saved automatically as you type.',
          aiOn ? 'After you submit, your AI examiner grades the answer against the four official criteria; the offline estimate stays as a fallback and the official sample pages are on the result.' : 'The band is an offline practice estimate; the official sample answer pages are available on the result and in Study resources.',
        ] : [
          `Task 1: about ${first.recommendedMinutes} minutes, at least ${first.minWords} words. Task 2: about ${second.recommendedMinutes} minutes, at least ${second.minWords} words.`,
          'Task 2 carries twice the weight of Task 1 in your Writing band.',
          'The 60-minute clock cannot be paused. When it reaches zero, both answers are submitted automatically.',
          'Task 1 and Task 2 pages come from the supplied Cambridge book.',
        ]}
        onStart={start}
        startLabel={isPart ? `Start Task ${partNo} practice` : 'Start Writing test'}
        tipsSection="writing"
        tipsPart={isPart ? partNo : null}
      />
    );
  }

  const task = tasks.find((t) => t.id === activeTask) || tasks[0];
  const text = responses[activeTask] || '';
  const wc = countWords(text);
  const wc1 = countWords(responses[1] || '');
  const wc2 = countWords(responses[2] || '');
  const startedCount = [wc1, wc2].filter((n) => n > 0).length;
  const underlength = wc < task.minWords;

  return (
    <div className="exam-shell writing-exam">
      <ExamTopBar
        section={isPart ? `Writing Task ${partNo}` : 'Writing'} testId={testId} secondsLeft={secondsLeft}
        answered={startedCount} total={isPart ? 1 : 2} onSubmit={() => setConfirmOpen(true)} submitLabel={isPart ? 'Finish practice' : 'Finish Writing'}
        timerHint="time remaining" warnAt={300}
      />
      <div className="writing-tabs">
        {tasks.map((t) => {
          const n = countWords(responses[t.id] || '');
          const done = n >= t.minWords;
          return (
            <button type="button" key={t.id} className={`writing-tab ${activeTask === t.id ? 'active' : ''}`} onClick={() => { if (!isPart) setActiveTask(t.id); }}>
              <span className="writing-tab-icon">{done ? <Check size={17} /> : <PenLine size={17} />}</span>
              <span><strong>{t.label}</strong><small>{done ? `${n} words · minimum reached` : `${n} / ${t.minWords} words`}</small></span>
            </button>
          );
        })}
        <div className="writing-tabs-note"><Clock3 size={14} /> {isPart ? `Task ${partNo} practice · ${task.recommendedMinutes} minutes` : 'Suggested timing: 20 min for Task 1, 40 min for Task 2'}</div>
      </div>
      <div className="writing-workspace">
        <section className="writing-brief">
          <div className="writing-brief-scroll">
            <div className="writing-task-head">
              <div className="eyebrow">Cambridge {test.book} · Writing Task {task.id}</div>
              <h1>{task.label}</h1>
              <p className="writing-time-hint">You should spend about {task.recommendedMinutes} minutes on this task. The original task page is shown below.</p>
            </div>
            <figure className="writing-figure paper-task-figure">
              <button type="button" className="figure-zoom" onClick={() => setZoomImage(task.pageFiles[0])}><Expand size={15} /> Enlarge</button>
              <img src={task.pageFiles[0]} alt={`Writing Task ${task.id} page`} />
              <figcaption>Cambridge {test.book} · original task page</figcaption>
            </figure>
          </div>
        </section>
        <section className="writing-editor">
          <div className="editor-head">
            <div><strong>Your answer</strong><small>Saved automatically on this device</small></div>
            <div className={`word-count ${underlength ? 'under' : 'ok'}`}><strong>{wc}</strong><span>words</span><small>{underlength ? `${task.minWords - wc} below minimum` : `minimum ${task.minWords} met`}</small></div>
          </div>
          <textarea className="writing-textarea" value={text} onChange={(e) => setResponses((prev) => ({ ...prev, [activeTask]: e.target.value }))} placeholder={`Write your Task ${task.id} answer here…`} spellCheck="true" aria-label={`Writing Task ${task.id} answer`} />
          <div className="editor-foot">
            <span className="editor-note">{isPart ? 'Your work is kept until you submit. The clock will auto-submit at zero.' : 'You can switch tasks at any time. Your work is kept until you submit.'}</span>
            {!isPart && activeTask === 1 ? (
              <button type="button" className="btn btn-primary" onClick={() => setActiveTask(2)}>Continue to Task 2</button>
            ) : (
              <button type="button" className="btn btn-accent" onClick={() => setConfirmOpen(true)}>Review &amp; submit</button>
            )}
          </div>
        </section>
      </div>
      <Modal open={zoomImage != null} title={`Cambridge ${test.book} · Writing Task ${task.id}`} onClose={() => setZoomImage(null)} size="xl">
        {zoomImage && <div className="zoom-figure"><img src={zoomImage} alt="Writing task page enlarged" /></div>}
      </Modal>
      <Modal
        open={confirmOpen} title={isPart ? `Submit Task ${partNo} practice?` : 'Submit Writing test?'} onClose={() => setConfirmOpen(false)}
        footer={(<><button type="button" className="btn btn-outline" onClick={() => setConfirmOpen(false)}>Keep writing</button><button type="button" className="btn btn-accent" onClick={() => finalize(false)}>{isPart ? 'Submit practice' : 'Submit Writing'}</button></>)}
      >
        <p className="modal-lead">Once submitted, your writing is locked. You will receive an estimated practice band and can open the official Cambridge sample answer pages.</p>
        <div className="confirm-stats">
          {isPart ? <div className={wc < task.minWords ? 'warn' : ''}><strong>{wc}</strong><span>Task {partNo} words (min {task.minWords})</span></div> : (
            <><div className={wc1 < tasks[0].minWords ? 'warn' : ''}><strong>{wc1}</strong><span>Task 1 words (min 150)</span></div><div className={wc2 < tasks[1].minWords ? 'warn' : ''}><strong>{wc2}</strong><span>Task 2 words (min 250)</span></div></>
          )}
          <div><strong>{Math.ceil(secondsLeft / 60)} min</strong><span>left on the clock</span></div>
        </div>
        {(isPart ? wc < task.minWords : (wc1 < 150 || wc2 < 250)) && (
          <p className="modal-warn"><TriangleAlert size={15} /> {isPart ? `Task ${partNo} is below ${task.minWords} words.` : `One or both tasks are below the minimum length (150 / 250).`} Under-length answers lose marks in Task Achievement / Response.</p>
        )}
      </Modal>
    </div>
  );
}

/* ============================================================
   Dispatcher
   ============================================================ */
export default function PaperExam({ book, testId, test, mockId = null, section, practicePart = null }) {
  if (!test || test.mode !== 'paper') return null;
  if (section === 'speaking') {
    return <SpeakingExam book={book} testId={testId} test={test} mockId={mockId} practicePart={practicePart} />;
  }
  if (section === 'writing') {
    return <PaperWritingExam book={book} testId={testId} test={test} mockId={mockId} practiceTask={practicePart} />;
  }
  if (section === 'reading') {
    return <PaperReadingExam book={book} testId={testId} test={test} mockId={mockId} practicePart={practicePart} />;
  }
  if (section === 'listening') {
    return <PaperListeningExam book={book} testId={testId} test={test} mockId={mockId} practicePart={practicePart} />;
  }
  return null;
}
