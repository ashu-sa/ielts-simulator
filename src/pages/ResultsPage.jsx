import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, BookOpen, Clock3, Headphones, Mic, PenLine, Sparkles, Trophy } from 'lucide-react';
import BandRing from '../components/BandRing.jsx';
import { SectionIcon } from '../components/Icons.jsx';
import { SECTION_META, SECTION_ORDER } from '../data/tests.js';
import { useBook } from '../context/BookContext.jsx';
import { getAttempts, getBestBySection } from '../lib/storage.js';
import { bandColor, formatDateTime } from '../lib/format.js';
import { getBandDescriptor, overallBand } from '../lib/band.js';
import { attemptLabel } from '../lib/labels.js';

export default function ResultsPage() {
  const { book, meta: TEST_META } = useBook();
  const attempts = useMemo(() => getAttempts(book), [book]);
  const best = useMemo(() => getBestBySection(book), [book]);
  const [sectionFilter, setSectionFilter] = useState('all');

  const bestBySection = useMemo(() => {
    const out = {};
    for (const s of SECTION_ORDER) {
      const vals = Object.values(best).map((t) => t[s]?.band).filter((v) => typeof v === 'number');
      if (vals.length) out[s] = Math.max(...vals);
    }
    return out;
  }, [best]);
  const overall = overallBand(bestBySection);
  const filtered = sectionFilter === 'all' ? attempts : attempts.filter((a) => a.section === sectionFilter);

  return (
    <div className="results-page">
      <div className="page-heading">
        <div>
          <div className="eyebrow">Progress & history</div>
          <h1>Every attempt,<br /><em>one clear picture.</em></h1>
          <p>Track your best and latest bands across all four skills. Select any attempt to review the official answers, your writing feedback or your Speaking self-assessment.</p>
        </div>
      </div>

      <div className="results-overview">
        <div className="results-ring-card">
          <BandRing value={overall} size={168} stroke={11} label="personal best" sublabel={overall == null ? 'No attempts yet' : getBandDescriptor(overall)} color="var(--accent)" track="rgba(255,255,255,.13)" />
          <div className="results-ring-copy">
            <div className="eyebrow">Best across all tests</div>
            <h2>{attempts.length === 0 ? 'Your first attempt starts here.' : overall == null ? 'Complete a section to unlock your profile.' : `You’re performing at ${getBandDescriptor(overall).toLowerCase()} level.`}</h2>
            <p>{attempts.length === 0 ? 'Listening and Reading are marked instantly against the official answer key. Writing and Speaking use transparent practice estimates.' : `${SECTION_ORDER.filter((s) => bestBySection[s] != null).length} of 4 skills have a recorded band. The overall figure is the average of your best band in each skill.`}</p>
          </div>
          <div className="results-skill-bests">
            {SECTION_ORDER.map((s) => {
              const Icon = SectionIcon[s];
              const v = bestBySection[s];
              return (
                <div key={s} className="rsb-row">
                  <span><Icon size={15} /> {SECTION_META[s].label}</span>
                  <div className="mini-track"><div className="mini-fill" style={{ width: `${v ? (v / 9) * 100 : 0}%`, background: v ? bandColor(v) : 'transparent' }} /></div>
                  <strong style={{ color: v ? bandColor(v) : undefined }}>{v == null ? '–' : v.toFixed(1)}</strong>
                </div>
              );
            })}
          </div>
        </div>
        <div className="results-stat-grid">
          <div className="stat-card"><span className="stat-icon"><Trophy size={19} /></span><strong>{attempts.length}</strong><span>total attempts</span></div>
          <div className="stat-card"><span className="stat-icon"><Clock3 size={19} /></span><strong>{new Set(attempts.map((a) => a.testId)).size}<small>/4</small></strong><span>tests explored</span></div>
          <div className="stat-card"><span className="stat-icon"><Sparkles size={19} /></span><strong>{Math.max(0, ...Object.values(bestBySection)).toFixed(1)}</strong><span>highest section band</span></div>
          <div className="stat-card"><span className="stat-icon"><Headphones size={19} /></span><strong>{attempts.filter((a) => (a.section === 'listening' || a.section === 'reading')).length}</strong><span>Listening &amp; Reading attempts marked</span></div>
        </div>
      </div>

      <section className="panel attempts-panel">
        <div className="panel-head review-head">
          <div><div className="eyebrow">History</div><h2>All attempts</h2></div>
          <div className="review-filters">
            <button type="button" className={sectionFilter === 'all' ? 'active' : ''} onClick={() => setSectionFilter('all')}>All</button>
            {SECTION_ORDER.map((s) => <button type="button" key={s} className={sectionFilter === s ? 'active' : ''} onClick={() => setSectionFilter(s)}>{SECTION_META[s].label}</button>)}
          </div>
        </div>
        {filtered.length === 0 ? (
          <div className="empty-inline">
            <div className="empty-inline-icon"><BookOpen size={22} /></div>
            <h3>{attempts.length === 0 ? 'No attempts yet' : 'No attempts in this section yet'}</h3>
            <p>Pick a test, start a section, and your band and answer review will appear here.</p>
            <Link to="/tests" className="btn btn-primary btn-sm">Browse practice tests <ArrowRight size={15} /></Link>
          </div>
        ) : (
          <div className="attempts-list">
            {filtered.map((a) => {
              const Icon = SectionIcon[a.section];
              const meta = TEST_META.find((t) => t.id === a.testId);
              return (
                <Link to={`/result/${a.id}`} key={a.id} className="attempt-row">
                  <span className={`recent-icon sec-${a.section}`}><Icon size={19} /></span>
                  <div className="attempt-main">
                    <strong>{attemptLabel(a)} <small>{meta?.theme}</small></strong>
                    <span>{formatDateTime(a.date)} {a.mockId ? '· Mock' : ''} {a.scope === 'part' ? '· Part practice' : ''} {a.autoSubmitted ? '· Auto-submitted' : ''}</span>
                  </div>
                  <div className="attempt-detail">
                    {a.section === 'listening' || a.section === 'reading' ? `${a.raw} / ${a.total} correct${a.scope === 'part' ? ' · band equiv.' : ''}` : a.section === 'writing' ? `${a.writing.evaluation?.wordCount ?? a.writing.wordCount ?? 0} words · estimated` : 'Self-assessed'}
                  </div>
                  <div className="attempt-band" style={{ color: bandColor(a.band) }}><strong>{a.band.toFixed(1)}</strong><small>band</small></div>
                  <ArrowUpRight size={17} className="recent-arrow" />
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
