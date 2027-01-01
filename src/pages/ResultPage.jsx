import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft, ArrowRight, BookOpen, Check, CheckCircle2, ChevronDown, CircleAlert, Clock3,
  Headphones, Mic, PenLine, RefreshCw, Sparkles, Target, Trash2, TriangleAlert, XCircle,
} from 'lucide-react';
import BandRing from '../components/BandRing.jsx';
import Modal from '../components/Modal.jsx';
import { getTestByBook } from '../data/tests.js';
import { deleteAttempt, getAttempt, getMockById } from '../lib/storage.js';
import { bandColor, formatDateTime, formatMinutes } from '../lib/format.js';
import { getBandDescriptor, overallBand } from '../lib/band.js';
import { SECTION_META, SECTION_ORDER } from '../data/tests.js';
import { CRITERIA_SHORT } from '../lib/labels.js';
import PartResult from './PartResult.jsx';
import { mockNextPath } from '../lib/mockFlow.js';

const SECTION_ICON = { listening: Headphones, reading: BookOpen, writing: PenLine, speaking: Mic };

function partForQuestion(section, test, q) {
  if (section === 'listening') {
    const part = test.listening.parts.find((p) => p.groups.some((g) => q >= g.from && q <= g.to));
    return part ? { id: part.id, label: part.label } : null;
  }
  const g = test.reading.groups.find((x) => q >= x.from && q <= x.to);
  return g ? { id: `p${g.passage}`, label: `Passage ${g.passage}` } : null;
}

function MockBanner({ attempt, testId }) {
  const mock = attempt.mockId ? getMockById(attempt.mockId) : null;
  if (!mock) return null;
  const selected = Array.isArray(mock.sections) && mock.sections.length ? mock.sections : SECTION_ORDER;
  const isFull = selected.length === SECTION_ORDER.length;
  const idx = selected.indexOf(attempt.section);
  const doneCount = selected.filter((s) => mock.attempts?.[s]).length;
  const next = mock.next;
  if (next === 'complete') {
    return (
      <div className="mock-banner complete">
        <div className="mock-banner-icon"><Sparkles size={20} /></div>
        <div>
          <strong>{isFull ? 'Full mock test complete' : 'Part mock complete'}</strong>
          <span>{isFull ? 'All four sections are marked.' : `${selected.map((s) => SECTION_META[s].label).join(', ')} marked.`} See your band and section breakdown.</span>
        </div>
        <Link to={`/mock-report/${mock.mockId}`} className="btn btn-accent btn-sm">View {isFull ? 'full ' : ''}report <ArrowRight size={16} /></Link>
      </div>
    );
  }
  const nextMeta = SECTION_META[next];
  return (
    <div className="mock-banner">
      <div className="mock-banner-icon"><Clock3 size={20} /></div>
      <div>
        <strong>{isFull ? 'Full mock' : 'Part mock'} · section {idx + 1} of {selected.length} saved</strong>
        <span>Keep the exam conditions going. {doneCount} of {selected.length} selected sections done — next is {nextMeta.label} ({nextMeta.durationLabel}). You’ll get a mock-only 2-minute sticky-note break first — it doesn’t appear in the real exam.</span>
      </div>
      <Link to={mockNextPath(mock)} className="btn btn-accent btn-sm">Sticky-note break → {nextMeta.label} <ArrowRight size={16} /></Link>
    </div>
  );
}

function ObjectiveResult({ attempt, test }) {
  const [filter, setFilter] = useState('all');
  const section = attempt.section;
  const parts = attempt.partBreakdown || [];
  const results = attempt.results || [];
  const filtered = filter === 'all'
    ? results
    : results.filter((r) => partForQuestion(section, test, r.q)?.id === filter);
  const accuracy = attempt.total ? Math.round((attempt.raw / attempt.total) * 100) : 0;

  return (
    <>
      <section className="result-hero">
        <div className="result-hero-copy">
          <div className="eyebrow">Test {attempt.testId} · {SECTION_META[section].label}</div>
          <h1>{SECTION_META[section].label} complete.</h1>
          <p className="result-sub">{formatDateTime(attempt.date)} · {attempt.autoSubmitted ? 'Submitted automatically when time ran out' : 'Submitted by you'}</p>
          <div className="result-score-line">
            <div><strong>{attempt.raw}</strong><span>correct out of {attempt.total}</span></div>
            <div><strong>{accuracy}%</strong><span>accuracy</span></div>
            <div><strong>{getBandDescriptor(attempt.band)}</strong><span>band descriptor</span></div>
          </div>
          {attempt.readiness && (
            <div className="readiness-box">
              <Target size={17} />
              <div>
                <strong>{attempt.readiness}</strong>
                <span>Cambridge IELTS 19 readiness guide for this test</span>
              </div>
            </div>
          )}
          <div className="hero-actions">
            <Link to={`/test/${attempt.testId}`} className="btn btn-ghost-dark"><ArrowLeft size={16} /> Back to Test {attempt.testId}</Link>
            <Link to={`/exam/${section}/${attempt.testId}`} className="btn btn-light"><RefreshCw size={16} /> Retake {SECTION_META[section].label}</Link>
          </div>
        </div>
        <div className="result-hero-ring">
          <BandRing value={attempt.band} size={210} stroke={13} label="band score" sublabel="out of 9.0" color="var(--accent)" track="rgba(255,255,255,.13)" />
          <span className="ring-caption">Indicative IELTS band</span>
        </div>
      </section>

      <div className="result-grid">
        <section className="panel">
          <div className="panel-head">
            <div><div className="eyebrow">Breakdown</div><h2>{section === 'listening' ? 'Performance by recording' : 'Performance by passage'}</h2></div>
          </div>
          <div className="breakdown-list">
            {parts.map((p) => (
              <div className="breakdown-row" key={p.id}>
                <div className="breakdown-label"><strong>{p.label}</strong><span>{p.raw} / {p.total}</span></div>
                <div className="bar-track"><div className="bar-fill" style={{ width: `${(p.raw / p.total) * 100}%` }} /></div>
                <span className="breakdown-pct">{Math.round((p.raw / p.total) * 100)}%</span>
              </div>
            ))}
          </div>
          <div className="insight-row">
            {parts.length > 0 && (() => {
              const best = [...parts].sort((a, b) => b.raw / b.total - a.raw / a.total)[0];
              const worst = [...parts].sort((a, b) => a.raw / a.total - b.raw / b.total)[0];
              return (
                <>
                  <div className="insight good"><CheckCircle2 size={17} /><div><strong>Strongest: {best.label}</strong><span>{best.raw}/{best.total} correct</span></div></div>
                  <div className="insight focus"><Target size={17} /><div><strong>Focus next: {worst.label}</strong><span>{worst.raw}/{worst.total} correct</span></div></div>
                </>
              );
            })()}
          </div>
        </section>

        <section className="panel next-panel">
          <div className="eyebrow">What next?</div>
          <h2>Turn this score into progress.</h2>
          <p>Read every answer explanation against the passage or recording, then retake the section after a day or two. Your best score is kept separately from your latest attempt.</p>
          <div className="next-links">
            <Link to={`/test/${attempt.testId}`} className="next-link"><span><strong>Try another section</strong><small>Full mock or single-skill practice</small></span><ArrowRight size={17} /></Link>
            <Link to="/resources" className="next-link"><span><strong>Writing samples &amp; band tables</strong><small>See what higher-band answers look like</small></span><ArrowRight size={17} /></Link>
          </div>
        </section>
      </div>

      <section className="panel review-panel">
        <div className="panel-head review-head">
          <div><div className="eyebrow">Official answer key</div><h2>Review your answers</h2></div>
          <div className="review-filters">
            <button type="button" className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>All 40</button>
            {parts.map((p) => <button type="button" key={p.id} className={filter === p.id ? 'active' : ''} onClick={() => setFilter(p.id)}>{p.label}</button>)}
          </div>
        </div>
        <div className="review-table-wrap">
          <table className="review-table">
            <thead><tr><th>#</th><th>Your answer</th><th>Correct answer</th><th>Result</th></tr></thead>
            <tbody>
              {filtered.map((r) => (
                <tr key={`${r.q}-${r.groupId}`} className={r.correct ? 'row-correct' : 'row-wrong'}>
                  <td><span className="review-q">{r.q}</span></td>
                  <td className="answer-cell">{r.user ? <span>{r.user}</span> : <em>No answer</em>}</td>
                  <td className="answer-cell correct-cell"><span>{r.expected}</span></td>
                  <td>{r.correct ? <span className="status correct"><Check size={14} /> Correct</span> : <span className="status wrong"><XCircle size={14} /> Incorrect</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

function CriterionBars({ criteria, labels }) {
  return (
    <div className="criteria-bars">
      {Object.keys(labels).map((key) => (
        <div className="criterion-row" key={key}>
          <div className="criterion-head"><span>{labels[key]}</span><strong>{Number(criteria[key]).toFixed(1)}</strong></div>
          <div className="bar-track"><div className="bar-fill" style={{ width: `${(criteria[key] / 9) * 100}%`, background: bandColor(criteria[key]) }} /></div>
        </div>
      ))}
    </div>
  );
}

function WritingResult({ attempt, test }) {
  const ev = attempt.writing.evaluation;
  const responses = attempt.writing.responses;
  return (
    <>
      <section className="result-hero writing-hero">
        <div className="result-hero-copy">
          <div className="eyebrow">Test {attempt.testId} · Writing</div>
          <h1>Writing submitted.</h1>
          <p className="result-sub">{formatDateTime(attempt.date)} · {attempt.autoSubmitted ? 'Submitted automatically when time ran out' : 'Submitted by you'} · {ev.wordCount} words in total</p>
          <div className="result-score-line">
            <div><strong>Task 1 · {ev.tasks[1].band.toFixed(1)}</strong><span>{ev.tasks[1].wordCount} words · weight ⅓</span></div>
            <div><strong>Task 2 · {ev.tasks[2].band.toFixed(1)}</strong><span>{ev.tasks[2].wordCount} words · weight ⅔</span></div>
            <div><strong>{getBandDescriptor(attempt.band)}</strong><span>estimated descriptor</span></div>
          </div>
          <div className="readiness-box subtle">
            <CircleAlert size={17} />
            <div>
              <strong>Estimated practice band — not an official IELTS score</strong>
              <span>Calculated offline from length, task coverage, organisation, vocabulary range and grammar patterns. Use it as a revision guide alongside the sample answers below.</span>
            </div>
          </div>
          <div className="hero-actions">
            <Link to={`/test/${attempt.testId}`} className="btn btn-ghost-dark"><ArrowLeft size={16} /> Back to Test {attempt.testId}</Link>
            <Link to={`/exam/writing/${attempt.testId}`} className="btn btn-light"><RefreshCw size={16} /> Retake Writing</Link>
          </div>
        </div>
        <div className="result-hero-ring">
          <BandRing value={attempt.band} size={210} stroke={13} label="writing band" sublabel="estimated" color="#ffb36b" track="rgba(255,255,255,.13)" />
          <span className="ring-caption">Task 2 counts twice as much as Task 1</span>
        </div>
      </section>

      <div className="writing-result-grid">
        {[1, 2].map((no) => {
          const task = test.writing.tasks.find((t) => t.id === no);
          const e = ev.tasks[no];
          const response = responses[no] || '';
          return (
            <section className="panel writing-task-result" key={no}>
              <div className="panel-head">
                <div>
                  <div className="eyebrow">Writing Task {no}</div>
                  <h2>{e.band.toFixed(1)} <small>estimated task band</small></h2>
                </div>
                <div className={`word-badge ${e.underLength ? 'under' : 'ok'}`}>{e.wordCount} words <small>min {e.minWords}</small></div>
              </div>
              <CriterionBars criteria={e.criteria} labels={e.criteriaLabels} />
              <div className="stats-strip">
                <span><strong>{e.stats.paragraphs}</strong> paragraph{e.stats.paragraphs === 1 ? '' : 's'}</span>
                <span><strong>{e.stats.sentences}</strong> sentences</span>
                <span><strong>{e.stats.links}</strong> linking devices used</span>
                <span><strong>{Math.round(e.stats.uniqueRatio * 100)}%</strong> vocabulary variety</span>
              </div>
              <div className="feedback-grid">
                <div className="feedback-col good">
                  <h4><CheckCircle2 size={16} /> What works</h4>
                  {e.strengths.length ? <ul>{e.strengths.map((s, i) => <li key={i}>{s}</li>)}</ul> : <p className="muted-note">Keep writing — strengths will appear as the answer develops.</p>}
                </div>
                <div className="feedback-col improve">
                  <h4><Target size={16} /> How to raise it</h4>
                  <ul>{e.improvements.map((s, i) => <li key={i}>{s}</li>)}</ul>
                </div>
              </div>

              <div className="response-compare">
                <div className="response-block">
                  <h3>Your answer</h3>
                  {response.trim() ? response.split(/\n\s*\n/).map((p, i) => <p key={i}>{p}</p>) : <p className="muted-note">You did not write a response for this task.</p>}
                </div>
                <details className="sample-block">
                  <summary>
                    <span><Sparkles size={16} /> Official sample answer · Band {task.sample.band.toFixed(1)}</span>
                    <ChevronDown size={17} className="details-chevron" />
                  </summary>
                  <div className="sample-body">
                    <p className="sample-note">Written by a candidate and published in Cambridge IELTS 19 Academic. Compare the structure and vocabulary with your own answer.</p>
                    {task.sample.text.split(/\n\s*\n/).map((p, i) => <p key={i}>{p}</p>)}
                    <div className="examiner-comment">
                      <h4>Examiner’s comment</h4>
                      {task.sample.comment.split(/\n\s*\n/).map((p, i) => <p key={i}>{p}</p>)}
                    </div>
                  </div>
                </details>
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}

function SpeakingResult({ attempt }) {
  const sp = attempt.speaking;
  return (
    <>
      <section className="result-hero speaking-hero">
        <div className="result-hero-copy">
          <div className="eyebrow">Test {attempt.testId} · Speaking</div>
          <h1>Speaking complete.</h1>
          <p className="result-sub">{formatDateTime(attempt.date)} · Self-assessed using the four IELTS criteria</p>
          <div className="result-score-line">
            {CRITERIA_SHORT.map((c) => (
              <div key={c.key}><strong>{Number(sp.ratings[c.key]).toFixed(1)}</strong><span>{c.label}</span></div>
            ))}
          </div>
          <div className="readiness-box subtle">
            <CircleAlert size={17} />
            <div>
              <strong>Self-assessed band — not an official IELTS score</strong>
              <span>The band is the average of your four criterion ratings, rounded to the nearest 0.5. It reflects your own judgement of fluency, vocabulary, grammar and pronunciation.</span>
            </div>
          </div>
          <div className="hero-actions">
            <Link to={`/test/${attempt.testId}`} className="btn btn-ghost-dark"><ArrowLeft size={16} /> Back to Test {attempt.testId}</Link>
            <Link to={`/exam/speaking/${attempt.testId}`} className="btn btn-light"><RefreshCw size={16} /> Retake Speaking</Link>
          </div>
        </div>
        <div className="result-hero-ring">
          <BandRing value={attempt.band} size={210} stroke={13} label="speaking band" sublabel="self-assessed" color="#87d8ff" track="rgba(255,255,255,.13)" />
          <span className="ring-caption">Average of four equally weighted criteria</span>
        </div>
      </section>

      <div className="result-grid">
        <section className="panel">
          <div className="panel-head"><div><div className="eyebrow">Your ratings</div><h2>Criterion breakdown</h2></div></div>
          <div className="speaking-rating-list">
            {CRITERIA_SHORT.map((c) => (
              <div className="speaking-rating-row" key={c.key}>
                <div className="speaking-rating-head"><div><strong>{c.label}</strong><span>{c.hint}</span></div><b>{Number(sp.ratings[c.key]).toFixed(1)}</b></div>
                <div className="bar-track"><div className="bar-fill" style={{ width: `${(sp.ratings[c.key] / 9) * 100}%`, background: 'var(--sky)' }} /></div>
              </div>
            ))}
          </div>
        </section>
        <section className="panel next-panel">
          <div className="eyebrow">Make it count</div>
          <h2>Turn your rating into a plan.</h2>
          <p>Pick the criterion you scored lowest and practise one focused improvement: record a 2-minute Part 2 answer, listen back once, and re-record it targeting that single weakness.</p>
          <div className="next-links">
            <Link to={`/exam/speaking/${attempt.testId}`} className="next-link"><span><strong>Retake this Speaking test</strong><small>Use a different strategy for your weakest criterion</small></span><ArrowRight size={17} /></Link>
            <Link to="/resources" className="next-link"><span><strong>All Speaking question banks</strong><small>Practise Part 1, 2 and 3 topics from every test</small></span><ArrowRight size={17} /></Link>
          </div>
          {sp.notes && <div className="notes-review" style={{ marginTop: 18 }}><h3>Your Part 2 notes</h3><p>{sp.notes}</p></div>}
        </section>
      </div>
    </>
  );
}

export default function ResultPage() {
  const { attemptId } = useParams();
  const navigate = useNavigate();
  const attempt = useMemo(() => getAttempt(attemptId), [attemptId]);
  const test = attempt ? getTestByBook(attempt.book || 19, attempt.testId) : null;
  const [deleteOpen, setDeleteOpen] = useState(false);
  if (!attempt || !test) {
    return (
      <div className="empty-state">
        <div className="empty-icon"><CircleAlert size={26} /></div>
        <h2>We couldn’t find that result</h2>
        <p>It may have been saved in a different browser or cleared from local storage.</p>
        <Link to="/results" className="btn btn-primary">View all results</Link>
      </div>
    );
  }
  const unitWord = attempt.section === 'writing' ? 'Task' : attempt.section === 'reading' ? 'Passage' : 'Part';
  const handleDelete = () => {
    deleteAttempt(attempt.id);
    setDeleteOpen(false);
    navigate('/results', { replace: true });
  };
  const deleteModal = (
    <Modal
      open={deleteOpen}
      title="Delete this result?"
      onClose={() => setDeleteOpen(false)}
      footer={(
        <>
          <button type="button" className="btn btn-outline" onClick={() => setDeleteOpen(false)}>Cancel</button>
          <button type="button" className="btn btn-danger" onClick={handleDelete}><Trash2 size={15} /> Delete result</button>
        </>
      )}
    >
      <p className="modal-lead">This permanently removes this attempt’s score, answers and review. Best bands, test pages and the progress tracker will update.</p>
      <div className="delete-result-summary">
        <strong>{SECTION_META[attempt.section].label} · Test {attempt.testId}{attempt.scope === 'part' && attempt.partNo ? ` · ${unitWord} ${attempt.partNo}` : ''}</strong>
        <span>Band {Number(attempt.band).toFixed(1)} · {formatDateTime(attempt.date)}</span>
      </div>
      {attempt.mockId && (
        <p className="modal-warn"><TriangleAlert size={15} /> This result belongs to a mock. Deleting it removes that section from the mock; if no sections remain, the mock record is removed too.</p>
      )}
    </Modal>
  );

  if (attempt.paper || attempt.scope === 'part') {
    return (
      <div className="part-result-wrap">
        <MockBanner attempt={attempt} testId={attempt.testId} />
        <PartResult attempt={attempt} test={test} onDelete={() => setDeleteOpen(true)} />
        {deleteModal}
      </div>
    );
  }
  const Icon = SECTION_ICON[attempt.section];
  return (
    <div className="result-page">
      <div className="result-topline">
        <Link to="/results" className="back-link"><ArrowLeft size={15} /> All results</Link>
        <div className="result-topline-actions">
          <span className="result-section-chip"><Icon size={14} /> {SECTION_META[attempt.section].label} · Test {attempt.testId}</span>
          <button type="button" className="result-delete-btn" onClick={() => setDeleteOpen(true)}><Trash2 size={14} /> Delete result</button>
        </div>
      </div>
      <MockBanner attempt={attempt} testId={attempt.testId} />
      {attempt.section === 'listening' || attempt.section === 'reading' ? <ObjectiveResult attempt={attempt} test={test} /> : null}
      {attempt.section === 'writing' ? <WritingResult attempt={attempt} test={test} /> : null}
      {attempt.section === 'speaking' ? <SpeakingResult attempt={attempt} test={test} /> : null}
      {deleteModal}
    </div>
  );
}
