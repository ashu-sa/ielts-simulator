import React, { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight, ArrowUpRight, BookOpen, CheckCircle2, Clock3, Headphones, Layers3, Mic, PenLine,
  Play, ShieldCheck, Sparkles, Timer, Volume2,
} from 'lucide-react';
import BandRing from '../components/BandRing.jsx';
import ProgressTracker from '../components/ProgressTracker.jsx';
import { SectionIcon } from '../components/Icons.jsx';
import { SECTION_META, SECTION_ORDER } from '../data/tests.js';
import { useBook } from '../context/BookContext.jsx';
import { getAttempts, getBestBySection, getMock } from '../lib/storage.js';
import { useFullMockStart } from '../lib/useFullMockStart.js';
import FullMockStartModal from '../components/FullMockStartModal.jsx';
import { bandColor, formatClock, relativeDate } from '../lib/format.js';
import { getBandDescriptor, overallBand } from '../lib/band.js';
import { attemptLabel } from '../lib/labels.js';
import { mockNextPath } from '../lib/mockFlow.js';

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 18) return 'Good afternoon';
  return 'Good evening';
}

const FLOW_DEFS = {
  listening: { title: 'Listening', time: '≈ 32 min', text: 'Four recordings, played once each. Play/pause is allowed; answers lock as each part ends, followed by a 2-minute review.' },
  reading: { title: 'Reading', time: '60 min', text: 'Three academic passages and 40 questions. Move freely, change answers, submit before time runs out.' },
  writing: { title: 'Writing', time: '60 min', text: 'Task 1 report plus Task 2 essay, with live word counts and an estimated practice band.' },
  speaking: { title: 'Speaking', time: '11–14 min', text: 'Three parts with realistic timers, optional recording and an honest self-assessment rubric.' },
};

export default function Dashboard() {
  const navigate = useNavigate();
  const { book, info, meta: TEST_META, getTest } = useBook();
  const { prompt: fullMockPrompt, requestFullMock, closePrompt, skipDone, retakeAll } = useFullMockStart(book, getTest);
  const attempts = useMemo(() => getAttempts(book), [book]);
  const best = useMemo(() => getBestBySection(book), [book]);
  const mock = useMemo(() => getMock(book), [book]);
  const bookSections = getTest(1)?.availableSections || SECTION_ORDER;

  const bestBySection = useMemo(() => {
    const out = {};
    for (const s of SECTION_ORDER) {
      const vals = Object.values(best).map((t) => t[s]?.band).filter((v) => typeof v === 'number');
      if (vals.length) out[s] = Math.max(...vals);
    }
    return out;
  }, [best]);
  const overall = overallBand(bestBySection);
  const skillsDone = Object.keys(bestBySection).length;

  const nextTest = useMemo(() => {
    for (const t of TEST_META) {
      const found = SECTION_ORDER.filter((s) => best[t.id]?.[s]).length;
      if (found < 4) return t.id;
    }
    return 1;
  }, [best, TEST_META]);

  const recent = attempts.slice(0, 5);
  const activeMock = mock && mock.next !== 'complete' ? mock : null;

  const launchMock = () => {
    if (activeMock) {
      navigate(mockNextPath(activeMock));
      return;
    }
    requestFullMock(nextTest);
  };

  return (
    <div className="dashboard">
      <div className="dash-topline">
        <div>
          <div className="eyebrow">{greeting()} · {new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' })}</div>
          <h1 className="dash-title">Ready when you are.</h1>
        </div>
        <div className="dash-top-actions">
          <Link to="/part-mocks" className="btn btn-primary btn-sm"><Layers3 size={15} /> Part mocks &amp; part practice</Link>
          <Link to="/resources" className="btn btn-outline btn-sm"><Sparkles size={15} /> Study resources</Link>
        </div>
      </div>

      <ProgressTracker showCompleted limitCompleted={4} />

      <section className="dash-hero">
        <div className="hero-glow" aria-hidden="true" />
        <div className="dash-hero-copy">
          <div className="hero-eyebrow"><span className="live-dot" /> {info.edition}</div>
          <h2>Your exam centre,<br /><em>open 24/7.</em></h2>
          <p>{bookSections.length === 4 ? 'Four authentic practice tests. Real exam timers. Audio that plays once. Official answer keys that turn every attempt into a band score.' : `Four authentic ${info.label} practice tests covering ${bookSections.map((s) => SECTION_META[s].label).join(' and ')}. Real exam timers, original paper pages and official answer keys.`}</p>
          <div className="hero-actions">
            <button type="button" className="btn btn-accent btn-lg" onClick={launchMock}>
              <Play size={17} fill="currentColor" /> {activeMock ? `Continue mock · Test ${activeMock.testId}` : bookSections.length === 4 ? `Start full mock · Test ${nextTest}` : `Start Listening + Reading mock · Test ${nextTest}`}
            </button>
            <Link to="/tests" className="btn btn-ghost-dark btn-lg">Explore all tests <ArrowRight size={17} /></Link>
          </div>
          <div className="hero-facts">
            <span><Volume2 size={14} /> Audio plays once</span>
            <span><ShieldCheck size={14} /> No pausing the clock</span>
            <span><CheckCircle2 size={14} /> Official answer keys</span>
          </div>
        </div>
        <div className="dash-hero-ring">
          <BandRing
            value={overall}
            size={196}
            stroke={12}
            label={skillsDone === 4 ? 'personal best' : skillsDone > 0 ? `best · ${skillsDone}/4 skills` : 'overall band'}
            sublabel={overall == null ? 'Take a section to begin' : getBandDescriptor(overall)}
            color="var(--accent)"
            track="rgba(255,255,255,.13)"
          />
          <div className="hero-skill-mini">
            {SECTION_ORDER.map((s) => {
              const Icon = SectionIcon[s];
              const v = bestBySection[s];
              return (
                <div key={s} className="mini-skill">
                  <span className="mini-skill-name"><Icon size={13} /> {SECTION_META[s].label}</span>
                  <div className="mini-track"><div className="mini-fill" style={{ width: `${v ? (v / 9) * 100 : 0}%`, background: v ? bandColor(v) : 'transparent' }} /></div>
                  <strong>{v == null ? '–' : v.toFixed(1)}</strong>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="dash-section">
        <div className="section-heading">
          <div>
            <div className="eyebrow">Practice tests</div>
            <h2>Choose your test</h2>
          </div>
          <Link to="/tests" className="text-link">View all <ArrowRight size={15} /></Link>
        </div>
        <div className="test-card-grid">
          {TEST_META.map((meta) => {
            const test = getTest(meta.id);
            const found = best[meta.id] || {};
            const doneCount = SECTION_ORDER.filter((s) => found[s]).length;
            return (
              <Link to={`/test/${meta.id}`} key={meta.id} className="test-card" style={{ '--card-accent': meta.accent }}>
                <div className="test-card-top">
                  <span className="test-number">0{meta.id}</span>
                  <span className="test-done-chip">{doneCount === 0 ? 'Not started' : `${doneCount}/${bookSections.length} sections done`}</span>
                </div>
                <div className="test-card-body">
                  <h3>Test {meta.id}</h3>
                  <div className="test-theme">{meta.theme}</div>
                  <p>{meta.blurb}</p>
                </div>
                <div className="test-card-skills">
                  {SECTION_ORDER.map((s) => {
                    const Icon = SectionIcon[s];
                    const a = found[s];
                    return (
                      <div className="test-skill" key={s}>
                        <Icon size={15} />
                        <span>{SECTION_META[s].label}</span>
                        <strong style={{ color: a ? bandColor(a.band) : undefined }}>{a ? a.band.toFixed(1) : '–'}</strong>
                      </div>
                    );
                  })}
                </div>
                <div className="test-card-foot">
                  <span><Clock3 size={14} /> {bookSections.length === 4 ? 'About 2 h 45 min for the full mock' : 'About 1 h 32 min for Listening + Reading'}</span>
                  <span className="round-arrow"><ArrowUpRight size={18} /></span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="dash-lower">
        <div className="panel recent-panel">
          <div className="panel-head">
            <div><div className="eyebrow">Your history</div><h2>Recent attempts</h2></div>
            {attempts.length > 0 && <Link to="/results" className="text-link">All results <ArrowRight size={15} /></Link>}
          </div>
          {recent.length === 0 ? (
            <div className="empty-inline">
              <div className="empty-inline-icon"><Sparkles size={22} /></div>
              <h3>Your first band is waiting.</h3>
              <p>Start with Listening or Reading for instant marking against the official key, or take a mock in one sitting.</p>
              <Link to={`/test/${nextTest}`} className="btn btn-primary btn-sm">Open Test {nextTest} <ArrowRight size={15} /></Link>
            </div>
          ) : (
            <div className="recent-list">
              {recent.map((a) => {
                const Icon = SectionIcon[a.section];
                return (
                  <Link to={`/result/${a.id}`} key={a.id} className="recent-row">
                    <span className={`recent-icon sec-${a.section}`}><Icon size={18} /></span>
                    <div className="recent-main">
                      <strong>{attemptLabel(a)}</strong>
                      <small>{relativeDate(a.date)} · {a.section === 'listening' || a.section === 'reading' ? `${a.raw}/${a.total} correct${a.scope === 'part' ? ' · part practice' : ''}` : a.section === 'writing' ? `${a.writing.evaluation?.wordCount ?? a.writing.wordCount ?? 0} words${a.ai?.status === 'done' ? ' · AI graded' : ''}${a.scope === 'part' ? ' · task practice' : ''}` : `${a.ai?.status === 'done' ? 'AI graded' : 'Self-assessed'}${a.scope === 'part' ? ' · part practice' : ''}`}</small>
                    </div>
                    <div className="recent-band" style={{ color: bandColor(a.band) }}>{a.band.toFixed(1)}</div>
                    <ArrowUpRight size={16} className="recent-arrow" />
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        <aside className="exam-flow-card">
          <div className="eyebrow">{bookSections.length === 4 ? 'Exam day, simulated' : `${info.label} · what is included`}</div>
          <h2>{bookSections.length === 4 ? 'How the real thing runs' : 'How this book runs'}</h2>
          <div className="flow-list">
            {bookSections.map((key, i) => {
              const item = FLOW_DEFS[key];
              return (
                <div className="flow-item" key={key}>
                  <span className="flow-num">{String(i + 1).padStart(2, '0')}</span>
                  <div><strong>{item.title} <small>{item.time}</small></strong><p>{item.text}</p></div>
                </div>
              );
            })}
          </div>
          <Link to="/resources" className="btn btn-outline btn-sm btn-block">Open study resources <ArrowRight size={15} /></Link>
        </aside>
      </section>

      <FullMockStartModal prompt={fullMockPrompt} onClose={closePrompt} onSkipDone={skipDone} onRetakeAll={retakeAll} />
    </div>
  );
}
