import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, ChevronLeft, ChevronRight, Flag } from 'lucide-react';
import ExamIntro from '../components/ExamIntro.jsx';
import ExamTopBar from '../components/ExamTopBar.jsx';
import Modal from '../components/Modal.jsx';
import QuestionGroup from '../components/QuestionGroup.jsx';
import ReadingCopyLayer from '../components/ReadingCopyLayer.jsx';
import { countAnsweredInGroups, isAnswered, scoreObjective, getPartBreakdown } from '../lib/scoring.js';
import { partBandEquivalent, rawToBand, readinessLabel } from '../lib/band.js';
import { clearSession, loadSession, makeId, recordMockAttempt, saveAttempt, saveSession } from '../lib/storage.js';
import { useCountdown } from '../lib/hooks.js';

export default function ReadingExam({ testId, test, mockId, practicePassage = null, book = 19 }) {
  const navigate = useNavigate();
  const isPart = Boolean(practicePassage);
  const partNo = isPart ? Number(practicePassage) : null;
  const baseSession = isPart ? `reading.p${partNo}` : 'reading';
  const sessionName = mockId && !isPart ? `${baseSession}@${mockId}` : baseSession;
  const durationSec = isPart ? 20 * 60 : test.reading.durationSec;
  const saved = useMemo(() => loadSession(book, testId, sessionName), [book, testId, sessionName]);
  const [phase, setPhase] = useState(saved ? 'exam' : 'intro');
  const [deadline, setDeadline] = useState(saved?.deadline ?? null);
  const [answers, setAnswers] = useState(saved?.answers ?? {});
  const [activePassage, setActivePassage] = useState(isPart ? 0 : (saved?.activePassage ?? 0));
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [mobilePane, setMobilePane] = useState('questions');
  const submittedRef = useRef(false);
  const passageRef = useRef(null);
  const questionRef = useRef(null);
  const allGroups = test.reading.groups;
  const groups = isPart ? allGroups.filter((g) => g.passage === partNo) : allGroups;
  const passages = test.reading.passages;
  const shownPassages = isPart ? [passages[partNo - 1]] : passages;
  const totalQuestions = isPart ? groups.reduce((sum, g) => sum + (g.to - g.from + 1), 0) : 40;
  const firstQ = groups[0]?.from ?? 1;
  const lastQ = groups[groups.length - 1]?.to ?? 40;
  const submitted = useRef(false);

  const qToPassage = useMemo(() => {
    const map = {};
    for (const g of groups) for (let q = g.from; q <= g.to; q += 1) map[q] = isPart ? 0 : g.passage - 1;
    return map;
  }, [groups, isPart]);

  const finalize = (auto = false) => {
    if (submitted.current) return;
    submitted.current = true;
    const scored = scoreObjective('reading', test, answers);
    let attempt;
    if (isPart) {
      const results = scored.results.filter((r) => r.q >= firstQ && r.q <= lastQ);
      const raw = results.filter((r) => r.correct).length;
      const total = results.length;
      attempt = {
        id: makeId('att'),
        testId,
        section: 'reading', book,
        scope: 'part',
        partNo,
        date: new Date().toISOString(),
        raw,
        total,
        band: partBandEquivalent('reading', raw, total),
        results,
        partBreakdown: [{ id: `p${partNo}`, label: `Passage ${partNo}`, raw, total }],
        readiness: null,
        autoSubmitted: auto,
        mockId: null,
        durationSec: deadline ? Math.max(0, Math.round((Date.now() - (deadline - durationSec * 1000)) / 1000)) : null,
      };
    } else {
      attempt = {
        id: makeId('att'),
        testId,
        section: 'reading', book,
        date: new Date().toISOString(),
        raw: scored.raw,
        total: 40,
        band: rawToBand('reading', scored.raw),
        results: scored.results,
        partBreakdown: getPartBreakdown('reading', test, answers),
        readiness: book === 19 ? readinessLabel(testId, 'reading', scored.raw) : null,
        autoSubmitted: auto,
        mockId: mockId || null,
        durationSec: deadline ? Math.max(0, Math.round((Date.now() - (deadline - durationSec * 1000)) / 1000)) : null,
      };
    }
    saveAttempt(attempt);
    clearSession(book, testId, sessionName);
    if (mockId && !isPart) recordMockAttempt(mockId, 'reading', attempt.id);
    submittedRef.current = true;
    navigate(`/result/${attempt.id}`, { replace: true });
  };

  const secondsLeft = useCountdown(deadline, () => finalize(true), phase === 'exam');

  useEffect(() => {
    if (phase !== 'exam') return;
    saveSession(book, testId, sessionName, { deadline, answers, activePassage, section: 'reading' });
  }, [phase, deadline, answers, activePassage, book, testId, sessionName]);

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

  const start = () => {
    const dl = Date.now() + durationSec * 1000;
    setDeadline(dl);
    setAnswers({});
    setActivePassage(0);
    setPhase('exam');
    saveSession(book, testId, sessionName, { deadline: dl, answers: {}, activePassage: 0, section: 'reading' });
  };

  const handleChange = (q, value) => setAnswers((prev) => ({ ...prev, [q]: value }));
  const handleMultiChange = (group, selected) => setAnswers((prev) => ({ ...prev, [group.from]: selected.join(',') }));

  const answeredCount = phase === 'exam' ? countAnsweredInGroups(groups, answers) : 0;
  const unanswered = totalQuestions - answeredCount;

  if (phase === 'intro') {
    return (
      <ExamIntro
        testId={testId}
        test={test}
        sectionLabel="Reading"
        eyebrow={isPart ? `Academic Reading · Passage ${partNo} practice · Test ${testId}` : `Academic Reading · Test ${testId}`}
        title={isPart ? `Reading Passage ${partNo}. Twenty minutes. One focused set.` : '60 minutes. Three passages. Forty answers.'}
        intro={isPart
          ? `Read Passage ${partNo} and answer its ${totalQuestions} questions in 20 minutes. Submit when you are ready — or the clock will do it for you — and your practice score appears immediately.`
          : 'Read three academic texts and answer 40 questions. You can move freely between passages, change answers at any time, and your work is saved automatically.'}
        duration={isPart ? `20 minutes · ${totalQuestions} questions` : '60 minutes'}
        icon={BookOpen}
        rules={isPart ? [
          'The 20-minute clock starts as soon as you begin and cannot be paused.',
          'Submit before the clock reaches zero; the passage is marked automatically when time runs out.',
          `All ${totalQuestions} questions carry one mark. Spelling and grammar must be correct for gap-fill answers.`,
          'Select a word in the passage and tap Copy (then tap an answer box and press Paste) — or drag the selection into a blank.',
          'Your score is shown out of ' + totalQuestions + ', with an estimated 40-question band equivalent.',
        ] : [
          'The 60-minute clock starts as soon as you begin and cannot be paused.',
          'There is no extra transfer time — submit before the clock reaches zero.',
          'All questions carry one mark. Spelling and grammar must be correct for gap-fill answers.',
          'You can copy words from the passage or drag a selection into a gap-fill blank.',
          'When time runs out, your answers are submitted automatically.',
        ]}
        onStart={start}
        startLabel={isPart ? `Start Passage ${partNo} practice` : 'Start Reading test'}
        tone="paper"
        tipsSection="reading"
        tipsPart={isPart ? partNo : null}
      />
    );
  }

  const passageNo = isPart ? partNo : activePassage + 1;
  const passage = passages[passageNo - 1];
  const passageGroups = groups.filter((g) => g.passage === passageNo);
  const paletteQuestions = isPart
    ? Array.from({ length: totalQuestions }, (_, i) => firstQ + i)
    : Array.from({ length: 40 }, (_, i) => i + 1);

  const jumpTo = (q) => {
    const p = qToPassage[q] ?? 0;
    setMobilePane('questions');
    if (p !== activePassage) {
      setActivePassage(p);
      window.setTimeout(() => document.getElementById(`q-${q}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 120);
    } else {
      document.getElementById(`q-${q}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const switchPassage = (idx) => {
    if (isPart) return;
    setActivePassage(idx);
    passageRef.current?.scrollTo({ top: 0 });
    questionRef.current?.scrollTo({ top: 0 });
    window.setTimeout(() => {
      passageRef.current?.scrollTo({ top: 0 });
      questionRef.current?.scrollTo({ top: 0 });
    }, 20);
  };

  return (
    <div className="exam-shell reading-exam">
      <ExamTopBar
        section="Reading"
        testId={testId}
        secondsLeft={secondsLeft}
        answered={answeredCount}
        total={totalQuestions}
        onSubmit={() => setConfirmOpen(true)}
        submitLabel={isPart ? 'Finish practice' : 'Finish Reading'}
        timerHint="time remaining"
        warnAt={180}
      />

      <div className="reading-subbar">
        {isPart ? (
          <div className="practice-subbar-label">
            <span className="practice-pill">Passage {partNo} practice</span>
            <span>{passage.title}</span>
            <small>{totalQuestions} questions · 20 minutes</small>
          </div>
        ) : (
          <div className="passage-tabs" role="tablist" aria-label="Reading passages">
            {passages.map((p, idx) => (
              <button
                type="button"
                key={p.id}
                role="tab"
                aria-selected={activePassage === idx}
                className={`passage-tab ${activePassage === idx ? 'active' : ''}`}
                onClick={() => switchPassage(idx)}
              >
                <span>Passage {idx + 1}</span>
                <small>{p.title.length > 42 ? p.title.slice(0, 40) + '…' : p.title}</small>
              </button>
            ))}
          </div>
        )}
        <div className="mobile-pane-toggle">
          <button type="button" className={mobilePane === 'passage' ? 'active' : ''} onClick={() => setMobilePane('passage')}>Passage</button>
          <button type="button" className={mobilePane === 'questions' ? 'active' : ''} onClick={() => setMobilePane('questions')}>Questions</button>
        </div>
      </div>

      <div className="reading-workspace">
        <aside className="q-palette" aria-label="Question navigator">
          <div className="palette-title">Questions</div>
          <div className="palette-grid">
            {paletteQuestions.map((q) => {
              const g = groups.find((x) => q >= x.from && q <= x.to);
              const done = g ? isAnswered(g, q, answers) : false;
              const current = isPart || (qToPassage[q] ?? 0) === activePassage;
              return (
                <button
                  type="button"
                  key={q}
                  className={`palette-num ${done ? 'answered' : ''} ${current ? 'current' : 'dim'}`}
                  onClick={() => jumpTo(q)}
                  aria-label={`Go to question ${q}${done ? ', answered' : ', unanswered'}`}
                >
                  {q}
                </button>
              );
            })}
          </div>
          <div className="palette-legend">
            <span><i className="lg-dot answered" /> Answered</span>
            <span><i className="lg-dot" /> Unanswered</span>
          </div>
          <div className="palette-tip"><Flag size={13} /> You can change any answer until you submit.</div>
        </aside>

        <article className={`passage-pane ${mobilePane !== 'passage' ? 'mobile-hidden' : ''}`} ref={passageRef} data-copy-source="passage">
          <div className="passage-head">
            <div className="passage-kicker">{passage.label}</div>
            <h1>{passage.title}</h1>
            {passage.subtitle && <p className="passage-subtitle">{passage.subtitle}</p>}
          </div>
          <div className="passage-body">
            {passage.paragraphs.map((p, idx) => (
              <p key={idx} className={p.label ? 'has-label' : ''}>
                {p.label && <span className="para-label">{p.label}</span>}
                {p.text}
              </p>
            ))}
            {passage.footnotes?.length > 0 && (
              <div className="passage-footnotes">
                {passage.footnotes.map((f, i) => <p key={i}>{f}</p>)}
              </div>
            )}
          </div>
          <div className="passage-nav">
            {isPart ? (
              <>
                <span className="passage-nav-note">Passage {partNo} of 3 · single-passage practice</span>
                <button type="button" className="btn btn-outline btn-sm" onClick={() => setMobilePane('questions')}>Go to questions <ChevronRight size={15} /></button>
              </>
            ) : (
              <>
                <button type="button" className="btn btn-outline btn-sm" disabled={activePassage === 0} onClick={() => switchPassage(activePassage - 1)}>
                  <ChevronLeft size={15} /> Previous passage
                </button>
                <button type="button" className="btn btn-outline btn-sm" disabled={activePassage === passages.length - 1} onClick={() => switchPassage(activePassage + 1)}>
                  Next passage <ChevronRight size={15} />
                </button>
              </>
            )}
          </div>
        </article>

        <section className={`question-pane ${mobilePane !== 'questions' ? 'mobile-hidden' : ''}`} ref={questionRef}>
          <div className="question-pane-inner">
            {passageGroups.map((g) => (
              <QuestionGroup key={g.id} group={g} answers={answers} onChange={handleChange} onMultiChange={handleMultiChange} />
            ))}
            <div className="question-end">
              <span>End of Passage {passageNo}</span>
              {!isPart && activePassage < passages.length - 1 ? (
                <button type="button" className="btn btn-primary btn-sm" onClick={() => switchPassage(activePassage + 1)}>
                  Continue to Passage {activePassage + 2} <ChevronRight size={15} />
                </button>
              ) : (
                <button type="button" className="btn btn-accent btn-sm" onClick={() => setConfirmOpen(true)}>{isPart ? 'Finish practice' : 'Finish Reading'}</button>
              )}
            </div>
          </div>
        </section>
      </div>

      <Modal
        open={confirmOpen}
        title={isPart ? `Submit Passage ${partNo} practice?` : 'Submit Reading test?'}
        onClose={() => setConfirmOpen(false)}
        footer={(
          <>
            <button type="button" className="btn btn-outline" onClick={() => setConfirmOpen(false)}>Keep working</button>
            <button type="button" className="btn btn-accent" onClick={() => finalize(false)}>{isPart ? 'Submit practice' : 'Submit Reading'}</button>
          </>
        )}
      >
        <p className="modal-lead">Once submitted, your answers are locked and the answer key is revealed.</p>
        <div className="confirm-stats">
          <div><strong>{answeredCount}</strong><span>answered</span></div>
          <div className={unanswered > 0 ? 'warn' : ''}><strong>{unanswered}</strong><span>unanswered</span></div>
          <div><strong>{secondsLeft ? Math.ceil(secondsLeft / 60) : 0} min</strong><span>left on the clock</span></div>
        </div>
        {unanswered > 0 && <p className="modal-warn">You still have {unanswered} unanswered question{unanswered === 1 ? '' : 's'}. Unanswered questions score zero.</p>}
      </Modal>
      <ReadingCopyLayer />
    </div>
  );
}
