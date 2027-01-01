import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowRight, ArrowUpRight, BookOpen, Check, CheckCircle2, Clock3, Headphones, Layers3,
  Mic, PenLine, Play, Sparkles, Timer,
} from 'lucide-react';
import { SectionIcon } from '../components/Icons.jsx';
import ProgressTracker from '../components/ProgressTracker.jsx';
import { SECTION_META, SECTION_ORDER } from '../data/tests.js';
import { useBook } from '../context/BookContext.jsx';
import { getBestBySection, getPartBest, startMock } from '../lib/storage.js';
import { useFullMockStart } from '../lib/useFullMockStart.js';
import FullMockStartModal from '../components/FullMockStartModal.jsx';
import { bandColor, formatClock } from '../lib/format.js';
import { attemptLabel, partUnitLabel } from '../lib/labels.js';

const DURATION_MIN = { listening: 32, reading: 60, writing: 60, speaking: 13 };

const PART_META = {
  listening: {
    word: 'Part', count: 4,
    desc: ['Everyday conversation', 'Social monologue', 'Student discussion', 'Academic lecture'],
    sub: '1 recording · 10 questions · audio once',
    time: (tid, n, test) => `${Math.round(test.listening.durations[n - 1] / 60)} min`,
  },
  reading: {
    word: 'Passage', count: 3,
    desc: (tid, n, test) => test.reading.passages[n - 1]?.title || `Reading Passage ${n}`,
    sub: (tid, n, test) => `${test.reading.groups.filter((g) => g.passage === n).reduce((sum, g) => sum + (g.to - g.from + 1), 0)} questions · 20 min`,
    time: () => '20 min',
  },
  writing: {
    word: 'Task', count: 2,
    desc: ['Data report (chart, map, process)', 'Discursive essay'],
    sub: (tid, n) => (n === 1 ? '20 min · at least 150 words' : '40 min · at least 250 words'),
    time: (tid, n) => (n === 1 ? '20 min' : '40 min'),
  },
  speaking: {
    word: 'Part', count: 3,
    desc: ['Introduction & interview', 'Cue card & long turn', 'Two-way discussion'],
    sub: (tid, n) => (n === 1 ? '4–5 minutes · familiar questions' : n === 2 ? '1 min prep + up to 2 min speaking' : '4–5 minutes · abstract discussion'),
    time: (tid, n) => (n === 2 ? '3 min' : '5 min'),
  },
};

const SKILL_TONE = { listening: 'sec-listening', reading: 'sec-reading', writing: 'sec-writing', speaking: 'sec-speaking' };

export default function PartMocksPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { book, info, meta: TEST_META, getTest } = useBook();
  const { prompt: fullMockPrompt, requestFullMock, closePrompt, skipDone, retakeAll } = useFullMockStart(book, getTest);
  const queryTest = Number(searchParams.get('test'));
  const querySkill = searchParams.get('skill');
  const initialTest = TEST_META.some((t) => t.id === queryTest) ? queryTest : 1;
  const initialSkill = ['listening', 'reading', 'writing', 'speaking'].includes(querySkill) ? querySkill : 'listening';
  const [testId, setTestId] = useState(initialTest);
  const [selected, setSelected] = useState([...SECTION_ORDER]);
  const [skill, setSkill] = useState(initialSkill);
  const best = useMemo(() => getBestBySection(book), [book]);
  const partBest = useMemo(() => getPartBest(book), [book]);
  const tests = useMemo(() => Object.fromEntries(TEST_META.map((t) => [t.id, getTest(t.id)])), [TEST_META, getTest]);
  const testForSelection = tests[testId] || tests[1];
  const availableSections = testForSelection?.availableSections || SECTION_ORDER;
  const availableSkills = SECTION_ORDER.filter((s) => tests[1]?.availableSections.includes(s));
  const activeSkill = availableSkills.includes(skill) ? skill : availableSkills[0];

  const orderedSelected = SECTION_ORDER.filter((s) => selected.includes(s) && availableSections.includes(s));
  const totalMin = orderedSelected.reduce((sum, s) => sum + DURATION_MIN[s], 0);
  const timeLabel = totalMin >= 60 ? `${Math.floor(totalMin / 60)} h ${totalMin % 60 ? `${totalMin % 60} min` : ''}`.trim() : `${totalMin} min`;

  const toggleSection = (s) => {
    if (!availableSections.includes(s)) return;
    setSelected((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));
  };

  const startCustom = () => {
    if (!orderedSelected.length) return;
    if (orderedSelected.length === availableSections.length) {
      requestFullMock(testId);
      return;
    }
    const m = startMock(book, testId, orderedSelected);
    navigate(`/exam/${m.sections[0]}/${testId}?mock=${m.mockId}`);
  };

  const partMeta = PART_META[activeSkill];
  const SkillIcon = SectionIcon[activeSkill];
  const testForSkill = tests[testId];

  return (
    <div className="part-mocks-page">
      <div className="page-heading">
        <div className="eyebrow">Part mocks &amp; part practice</div>
        <h1>Short on time?<br /><em>Take just what you need.</em></h1>
        <p>Choose a single-section mock such as Reading only, build a custom mock from any combination of skills, or drill one Listening part, Reading passage, Writing task or Speaking part and get a score the moment you finish.</p>
      </div>

      {!info.writingAvailable && (
        <div className="book-note">
          <strong>{info.edition} · Listening &amp; Reading only</strong>
          <span>{info.note} Writing and Speaking are hidden for this book — switch Cambridge number in the top bar to use them.</span>
        </div>
      )}

      <ProgressTracker showCompleted limitCompleted={1000} />

      <div className="part-top-grid">
        {/* Custom mock builder */}
        <section className="panel builder-panel">
          <div className="panel-head">
            <div>
              <div className="eyebrow"><Sparkles size={14} /> Build a mock</div>
              <h2>Pick any sections. One sitting.</h2>
            </div>
            <span className="builder-time"><Clock3 size={14} /> ≈ {timeLabel}</span>
          </div>
          <p className="builder-lead">Want a Reading + Listening mock, or Writing + Speaking only? Tick the sections you want — they run back-to-back under exam conditions and combine into one report.</p>

          <div className="builder-block">
            <span className="builder-label">Test</span>
            <div className="segmented">
              {TEST_META.map((t) => (
                <button type="button" key={t.id} className={testId === t.id ? 'active' : ''} onClick={() => setTestId(t.id)}>Test {t.id}</button>
              ))}
            </div>
          </div>

          <div className="builder-block">
            <span className="builder-label">Sections to include</span>
            <div className="builder-sections">
              {SECTION_ORDER.map((s) => {
                const Icon = SectionIcon[s];
                const available = availableSections.includes(s);
                const on = available && selected.includes(s);
                return (
                  <button
                    type="button"
                    key={s}
                    className={`builder-section ${on ? 'selected' : ''} ${!available ? 'unavailable' : ''}`}
                    onClick={() => toggleSection(s)}
                    aria-pressed={on}
                    disabled={!available}
                  >
                    <span className={`builder-check ${on ? 'on' : ''}`}>{on ? <Check size={14} strokeWidth={3} /> : null}</span>
                    <span className={`builder-icon ${SKILL_TONE[s]}`}><Icon size={18} /></span>
                    <span className="builder-section-text">
                      <strong>{SECTION_META[s].label}</strong>
                      <small>{available ? SECTION_META[s].durationLabel : 'Not in supplied book'}</small>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="builder-presets">
            <span>Quick picks:</span>
            <button type="button" onClick={() => setSelected([...availableSections])}>{availableSections.length === 4 ? 'All four' : 'All available'}</button>
            <button type="button" onClick={() => setSelected(['listening', 'reading'])}>Listening + Reading</button>
            <button type="button" onClick={() => setSelected(['writing', 'speaking'])} disabled={!availableSections.includes('writing') || !availableSections.includes('speaking')}>Writing + Speaking</button>
            <button type="button" onClick={() => setSelected(['reading'])}>Reading only</button>
          </div>

          <div className="builder-foot">
            <div className="builder-summary">
              <strong>{orderedSelected.length ? orderedSelected.map((s) => SECTION_META[s].label).join(' → ') : 'No sections selected'}</strong>
              <span>{orderedSelected.length ? `${orderedSelected.length} section${orderedSelected.length === 1 ? '' : 's'} · about ${timeLabel}` : 'Tick at least one section to start'}</span>
            </div>
            <button type="button" className="btn btn-accent btn-lg" disabled={!orderedSelected.length} onClick={startCustom}>
              <Play size={16} fill="currentColor" /> Start {orderedSelected.length === 4 ? 'full mock' : orderedSelected.length === 1 ? `${orderedSelected[0]} mock` : `${orderedSelected.length}-section mock`}
            </button>
          </div>
        </section>

        {/* Single-section mocks */}
        <section className="panel single-mock-panel">
          <div className="panel-head">
            <div>
              <div className="eyebrow">One skill only</div>
              <h2>Single-section mocks</h2>
            </div>
          </div>
          <p className="builder-lead">Just want Listening, Reading, Writing or Speaking on its own? Start any full section directly. Each one uses the real exam timer, official marking where available, and keeps its own best band.</p>
          <div className="single-mock-table-wrap">
            <table className="single-mock-table">
              <thead>
                <tr>
                  <th>Test</th>
                  {SECTION_ORDER.map((s) => <th key={s}>{SECTION_META[s].label}</th>)}
                </tr>
              </thead>
              <tbody>
                {TEST_META.map((t) => (
                  <tr key={t.id}>
                    <td><strong>Test {t.id}</strong><small>{t.theme}</small></td>
                    {SECTION_ORDER.map((s) => {
                      const a = best[t.id]?.[s];
                      const Icon = SectionIcon[s];
                      const available = (tests[t.id]?.availableSections || SECTION_ORDER).includes(s);
                      if (!available) {
                        return (
                          <td key={s}>
                            <span className="single-mock-cell unavailable">
                              <span className={`smc-icon ${SKILL_TONE[s]}`}><Icon size={15} /></span>
                              <span className="smc-text"><strong>Not in book</strong><small>Not mixed in</small></span>
                            </span>
                          </td>
                        );
                      }
                      return (
                        <td key={s}>
                          <Link to={`/exam/${s}/${t.id}`} className={`single-mock-cell ${a ? 'has-result' : ''}`}>
                            <span className={`smc-icon ${SKILL_TONE[s]}`}><Icon size={15} /></span>
                            <span className="smc-text">
                              <strong style={{ color: a ? bandColor(a.band) : undefined }}>{a ? `Band ${a.band.toFixed(1)}` : 'Start'}</strong>
                              <small>{a ? (a.fromParts ? 'From all parts · retake' : 'Done · retake') : SECTION_META[s].durationLabel}</small>
                            </span>
                          </Link>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="single-mock-foot"><CheckCircle2 size={15} /> A single-section mock never affects your other section bests. Results include full answer review for Listening and Reading.</div>
        </section>
      </div>

      {/* Individual part practice */}
      <section className="panel parts-hub-panel">
        <div className="panel-head parts-hub-head">
          <div>
            <div className="eyebrow"><Layers3 size={14} /> Individual parts</div>
            <h2>Practise one part, get a band score</h2>
          </div>
          <span className="muted-note">Listening Part 1–4 · Reading Passage 1–3 · Writing Task 1–2 · Speaking Part 1–3</span>
        </div>

        <div className="parts-skill-tabs" role="tablist" aria-label="Choose a skill">
          {SECTION_ORDER.map((s) => {
            const Icon = SectionIcon[s];
            const count = PART_META[s].count;
            const available = availableSkills.includes(s);
            return (
              <button type="button" key={s} role="tab" aria-selected={activeSkill === s} disabled={!available} className={`parts-skill-tab ${activeSkill === s ? 'active' : ''} ${!available ? 'unavailable' : ''}`} onClick={() => { if (available) setSkill(s); }}>
                <span className={`recent-icon ${SKILL_TONE[s]}`}><Icon size={19} /></span>
                <span><strong>{SECTION_META[s].label}</strong><small>{available ? `${count} ${s === 'reading' ? 'passages' : s === 'writing' ? 'tasks' : 'parts'} per test` : 'Not in supplied book'}</small></span>
              </button>
            );
          })}
        </div>

        <div className="parts-grid" style={{ gridTemplateColumns: `minmax(180px, .8fr) repeat(${partMeta.count}, minmax(180px, 1fr))` }}>
          {Array.from({ length: partMeta.count }, (_, i) => i + 1).map((n) => {
            const desc = typeof partMeta.desc === 'function' ? partMeta.desc(testId, n, testForSkill) : partMeta.desc[n - 1];
            const sub = typeof partMeta.sub === 'function' ? partMeta.sub(testId, n, testForSkill) : partMeta.sub;
            return (
              <div className="parts-col" key={n}>
                <div className="parts-col-head">
                  <span className="parts-col-title"><SkillIcon size={15} /> {partUnitLabel(activeSkill, n)}</span>
                  <span className="parts-col-desc">{desc}</span>
                  <small>{sub}</small>
                </div>
                <div className="parts-test-list">
                  {TEST_META.map((t) => {
                    const pa = partBest[`${t.id}.${activeSkill}.${n}`];
                    const scoreText = pa
                      ? ((activeSkill === 'listening' || activeSkill === 'reading') ? `${pa.raw}/${pa.total}` : `Band ${pa.band.toFixed(1)}`)
                      : null;
                    return (
                      <Link key={t.id} to={`/part/${activeSkill}/${t.id}/${n}`} className={`part-practice-card ${pa ? 'has-result' : ''}`}>
                        <span className="ppc-test">Test {t.id}</span>
                        <span className="ppc-main">
                          <strong>{scoreText || `Start ${partUnitLabel(activeSkill, n)}`}</strong>
                          <small>{pa ? (activeSkill === 'listening' || activeSkill === 'reading' ? `best · ${pa.band.toFixed(1)} band equiv.` : pa.scope === 'part' ? 'best · self-assessed' : 'best') : `≈ ${partMeta.time(t.id, n, tests[t.id])}`}</small>
                        </span>
                        <span className="ppc-arrow"><ArrowUpRight size={16} /></span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <div className="parts-hub-note">
          <span><strong>Listening parts:</strong> the recording plays once, answers lock when it ends, then a 2-minute review runs before the score is shown automatically (or press Submit now).</span>
          <span><strong>Reading passages:</strong> 20-minute timer and instant marking against the official key.</span>
          {availableSkills.includes('writing') && <span><strong>Writing tasks:</strong> Task 1 runs for 20 minutes, Task 2 for 40, with an estimated task band.</span>}
          {availableSkills.includes('speaking') && <span><strong>Speaking parts:</strong> practise one part with timers, then self-rate the four criteria.</span>}
        </div>
      </section>

      <FullMockStartModal prompt={fullMockPrompt} onClose={closePrompt} onSkipDone={skipDone} onRetakeAll={retakeAll} />
    </div>
  );
}
