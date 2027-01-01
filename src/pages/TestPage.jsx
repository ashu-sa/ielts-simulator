import React, { useMemo } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock3, Layers3, Play, RefreshCw, ShieldCheck, Sparkles } from 'lucide-react';
import { SectionIcon } from '../components/Icons.jsx';
import { SECTION_META, SECTION_ORDER } from '../data/tests.js';
import { useBook } from '../context/BookContext.jsx';
import { clearSession, getActiveMockForTest, getBestBySection, getLatestBySection, getPartBest, getPartProgress, loadSession } from '../lib/storage.js';
import { useFullMockStart } from '../lib/useFullMockStart.js';
import FullMockStartModal from '../components/FullMockStartModal.jsx';
import { bandColor, formatDateTime } from '../lib/format.js';
import { partUnitLabel } from '../lib/labels.js';
import { mockNextPath } from '../lib/mockFlow.js';

const SECTION_DETAILS = {
  listening: {
    tagline: 'Four recordings, played once. The room goes quiet when you press start.',
    bullets: ['4 parts · 40 questions', 'Audio plays once — play/pause only, progress bar, no skipping', 'Clock keeps running while paused', 'Each part locks as its recording ends; 2-minute review'],
  },
  reading: {
    tagline: 'Three academic passages. One hour. Every answer can be changed until you submit.',
    bullets: ['3 passages · 40 questions', '60-minute countdown that never pauses', 'Move freely between passages and questions', 'Auto-submits at zero; full answer review'],
  },
  writing: {
    tagline: 'A data report and an essay. Build them under the clock and get an estimated band.',
    bullets: ['Task 1: 20 min · 150+ words', 'Task 2: 40 min · 250+ words', 'Live word count and auto-save', 'Estimated band + official sample answers'],
  },
  speaking: {
    tagline: 'Part 1 interview, Part 2 cue card, Part 3 discussion — with realistic timing.',
    bullets: ['3 parts · 11–14 minutes', '1-minute prep and 2-minute long turn', 'Optional recording stays on your device', 'Self-rate the four IELTS criteria for a band'],
  },
};

export default function TestPage() {
  const { testId } = useParams();
  const navigate = useNavigate();
  const { book, info, getTest } = useBook();
  const { prompt: fullMockPrompt, requestFullMock, closePrompt, skipDone, retakeAll } = useFullMockStart(book, getTest);
  const test = getTest(testId);
  const best = useMemo(() => getBestBySection(book), [book]);
  const latest = useMemo(() => getLatestBySection(book), [book]);
  const partBest = useMemo(() => getPartBest(book), [book]);
  const partProgress = useMemo(() => getPartProgress(book), [book]);
  const mock = useMemo(() => getActiveMockForTest(book, testId), [book, testId]);
  if (!test) {
    return (
      <div className="empty-state">
        <h2>Test not found</h2>
        <Link to="/tests" className="btn btn-primary">Browse all tests</Link>
      </div>
    );
  }
  const found = best[test.id] || {};
  const recent = latest[test.id] || {};
  const activeMock = mock && mock.testId === test.id && mock.next !== 'complete' ? mock : null;
  const availableSections = test.availableSections || SECTION_ORDER;
  const activeSections = activeMock
    ? (Array.isArray(activeMock.sections) && activeMock.sections.length ? SECTION_ORDER.filter((s) => activeMock.sections.includes(s)) : availableSections)
    : [];
  const mockSections = activeMock ? activeSections : availableSections;
  const partCounts = { listening: 4, reading: 3, writing: 2, speaking: 3 };
  const sessions = {
    listening: loadSession(book, test.id, 'listening'),
    reading: loadSession(book, test.id, 'reading'),
    writing: loadSession(book, test.id, 'writing'),
  };

  const startFullMock = () => {
    if (activeMock) {
      navigate(mockNextPath(activeMock));
      return;
    }
    requestFullMock(test.id);
  };

  const restartSection = (section) => {
    const ok = window.confirm(`Discard your in-progress ${SECTION_META[section].label} answers and start this section from the beginning?`);
    if (!ok) return;
    clearSession(book, test.id, section);
    navigate(`/exam/${section}/${test.id}`);
  };

  return (
    <div className="test-page" style={{ '--card-accent': test.accent }}>
      <Link to="/tests" className="back-link"><ArrowLeft size={15} /> All practice tests</Link>

      <section className="test-hero">
        <div className="test-hero-copy">
          <div className="eyebrow">{info.edition}</div>
          <div className="test-hero-title"><span className="test-hero-num">0{test.id}</span><h1>Test {test.id}: <em>{test.theme}</em></h1></div>
          <p>{test.blurb} {availableSections.length === 4 ? 'Choose a single skill below, or take all four sections back-to-back under full exam conditions.' : `This book supplies ${availableSections.map((s) => SECTION_META[s].label).join(' and ')} for this test; unavailable sections are not borrowed from another Cambridge number.`}</p>
          <div className="topic-chips">
            {test.topics.map((t) => <span key={t}>{t}</span>)}
          </div>
        </div>
        <div className="test-hero-mock">
          <div className="mock-card-glow" aria-hidden="true" />
          <div className="eyebrow"><Sparkles size={14} /> {activeMock && activeSections.length < availableSections.length ? 'Part mock in progress' : activeMock ? 'Mock in progress' : availableSections.length === 4 ? 'Full mock test' : 'Listening + Reading mock'}</div>
          <h2>{activeMock ? 'Pick up where you left off.' : 'The whole exam. One sitting.'}</h2>
          <p>{activeMock
            ? `You chose ${activeSections.map((s) => SECTION_META[s].label).join(', ')}. The next selected section unlocks as soon as you submit the last.`
            : (availableSections.length === 4
              ? 'Listening → Reading → Writing → Speaking, with the next section unlocked as soon as you submit the last.'
              : `${availableSections.map((s) => SECTION_META[s].label).join(' → ')}, with the next section unlocked as soon as you submit the last.`)}</p>
          <div className="mock-steps" style={{ gridTemplateColumns: `repeat(${Math.max(1, mockSections.length)}, 1fr)` }}>
            {mockSections.map((s, i) => {
              const done = activeMock?.attempts?.[s];
              const isNext = activeMock?.next === s;
              return (
                <div key={s} className={`mock-step ${done ? 'done' : ''} ${isNext ? 'next' : ''}`}>
                  <span>{done ? <CheckCircle2 size={15} /> : i + 1}</span>
                  <div><strong>{SECTION_META[s].label}</strong><small>{done ? 'Complete' : isNext ? 'Up next' : SECTION_META[s].durationLabel}</small></div>
                </div>
              );
            })}
          </div>
          <button type="button" className="btn btn-accent btn-lg btn-block" onClick={startFullMock}>
            {activeMock ? <>Continue mock <ArrowRight size={18} /></> : <><Play size={17} fill="currentColor" /> Start {availableSections.length === 4 ? 'full mock test' : 'mock test'}</>}
          </button>
          <Link to={`/part-mocks?test=${test.id}`} className="btn btn-ghost-dark btn-block mock-custom-link">
            <Layers3 size={16} /> Choose sections or practise a single part
          </Link>
          <div className="mock-card-foot"><ShieldCheck size={14} /> {availableSections.length === 4 ? 'About 2 hours 45 minutes for all four sections · No pausing between sections' : info.note}</div>
        </div>
      </section>

      <section className="dash-section">
        <div className="section-heading">
          <div><div className="eyebrow">Single-skill practice</div><h2>Choose a section</h2></div>
          <span className="muted-note">Your best and latest band are kept for each skill.</span>
        </div>
        <div className="section-card-grid">
          {SECTION_ORDER.map((s) => {
            const Icon = SectionIcon[s];
            const meta = SECTION_META[s];
            const b = found[s];
            const l = recent[s];
            const pp = partProgress?.[test.id]?.[s];
            const partDone = pp?.done || 0;
            const partTotal = pp?.total || partCounts[s];
            const d = SECTION_DETAILS[s];
            const hasSession = !!sessions[s];
            const available = availableSections.includes(s);
            if (!available) {
              return (
                <article className={`section-card section-${s} unavailable`} key={s}>
                  <div className="section-card-top">
                    <span className="section-icon"><Icon size={22} /></span>
                    <div className="section-card-bands"><small className="not-tried">Not in this PDF</small></div>
                  </div>
                  <h3>{meta.label}</h3>
                  <p className="section-tagline">This section is not included in the supplied {info.label} book, so it is not mixed in from another Cambridge number.</p>
                  <div className="unavailable-note"><Layers3 size={15} /> Switch Cambridge number in the top bar to practise {meta.label} in a book that provides it.</div>
                </article>
              );
            }
            return (
              <article className={`section-card section-${s}`} key={s}>
                <div className="section-card-top">
                  <span className="section-icon"><Icon size={22} /></span>
                  <div className="section-card-bands">
                    {b ? (
                      <>
                        <div className="band-pill" style={{ color: bandColor(b.band) }}><strong>{b.band.toFixed(1)}</strong><span>best</span></div>
                        {l && <small>last {l.band.toFixed(1)}</small>}
                      </>
                    ) : partDone > 0 ? (
                      <small className="not-tried">Parts {partDone}/{partTotal} done</small>
                    ) : <small className="not-tried">Not attempted yet</small>}
                    {b && partDone > 0 && (
                      <small className="parts-done-note">{pp?.allDone ? `All ${partTotal} parts done · combined ${pp.band?.toFixed(1)}${b.fromParts ? ' · from parts' : ''}` : `Parts ${partDone}/${partTotal} done`}</small>
                    )}
                  </div>
                </div>
                <h3>{meta.label}</h3>
                <p className="section-tagline">{d.tagline}</p>
                <div className="section-meta"><span><Clock3 size={14} /> {meta.durationLabel}</span><span>{meta.short}</span></div>
                <ul className="section-bullets">
                  {d.bullets.map((x, i) => <li key={i}>{x}</li>)}
                </ul>
                <div className="section-card-foot">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => navigate(`/exam/${s}/${test.id}`)}
                  >
                    {hasSession ? <><RefreshCw size={15} /> Resume {meta.label}</> : <>Start {meta.label} <ArrowRight size={16} /></>}
                  </button>
                  {hasSession && (
                    <button type="button" className="link-danger" onClick={() => restartSection(s)}>Start over</button>
                  )}
                  {l && <span className="section-last">Last attempt {formatDateTime(l.date)}</span>}
                </div>
                <div className="part-links">
                  <span className="part-links-label">Practise one {s === 'reading' ? 'passage' : s === 'writing' ? 'task' : 'part'}</span>
                  <div className="part-link-row">
                    {Array.from({ length: partCounts[s] }, (_, i) => i + 1).map((n) => {
                      const pa = partBest[`${test.id}.${s}.${n}`];
                      const score = pa ? ((s === 'listening' || s === 'reading') ? `${pa.raw}/${pa.total}` : pa.band.toFixed(1)) : null;
                      return (
                        <Link key={n} to={`/part/${s}/${test.id}/${n}`} className={`part-link ${pa ? 'has-score' : ''}`}>
                          <span>{partUnitLabel(s, n)}</span>
                          <small>{score ? (s === 'listening' || s === 'reading' ? score : `Band ${score}`) : 'Start'}</small>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <div className="test-footnote">
        <ShieldCheck size={15} /> All timers run on absolute deadlines. Listening audio shows a progress bar and allows play/pause, but never exposes back or forward controls.
      </div>

      <FullMockStartModal prompt={fullMockPrompt} onClose={closePrompt} onSkipDone={skipDone} onRetakeAll={retakeAll} />
    </div>
  );
}
