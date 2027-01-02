import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft, ArrowRight, Check, CheckCircle2, ChevronDown, CircleAlert, RefreshCw, Sparkles, Target, Trash2, XCircle,
} from 'lucide-react';
import BandRing from '../components/BandRing.jsx';
import { SectionIcon } from '../components/Icons.jsx';
import { SECTION_META } from '../data/tests.js';
import { bandColor, formatDateTime } from '../lib/format.js';
import { getBandDescriptor } from '../lib/band.js';
import { CRITERIA_SHORT, partUnitLabel } from '../lib/labels.js';

const PART_COUNTS = { listening: 4, reading: 3, writing: 2, speaking: 3 };
const PART_TITLES = { listening: 'Listening', reading: 'Reading', writing: 'Writing', speaking: 'Speaking' };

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

// Handles:
//  - single part/passage/task/speaking-part practice results (scope: 'part')
//  - full paper-mode section results for Cambridge 20 / 21 (paper: true)
export default function PartResult({ attempt, test, onDelete = null }) {
  const { section, partNo, testId } = attempt;
  const isPartPractice = attempt.scope === 'part' && Boolean(partNo);
  const unit = isPartPractice ? partUnitLabel(section, partNo) : '';
  const label = isPartPractice ? `${PART_TITLES[section]} ${unit}` : SECTION_META[section].label;
  const Icon = SectionIcon[section];
  const isObjective = section === 'listening' || section === 'reading';
  const isFullObjective = isObjective && attempt.total === 40;
  const ringLabel = isObjective ? (isFullObjective ? 'band score' : 'band equivalent') : section === 'writing' ? (isPartPractice ? 'task band' : 'writing band') : 'speaking band';
  const ringColor = section === 'listening' ? 'var(--accent)' : section === 'reading' ? '#9bd8ff' : section === 'writing' ? '#ffb36b' : '#87d8ff';
  const maxParts = PART_COUNTS[section];
  const pct = isObjective && attempt.total ? Math.round((attempt.raw / attempt.total) * 100) : null;
  const evaluation = section === 'writing' ? attempt.writing.evaluation : null;
  const writingTaskIds = evaluation ? Object.keys(evaluation.tasks).map(Number) : [];
  const speaking = section === 'speaking' ? attempt.speaking : null;
  const ai = attempt.ai?.status === 'done' && attempt.ai.kind === section ? attempt.ai : null;
  const speakingRatings = ai?.criteria || speaking?.ratings || null;
  const writingBand = ai?.band ?? evaluation?.band;
  const retakeLink = isPartPractice ? `/part/${section}/${testId}/${partNo}` : `/exam/${section}/${testId}`;
  const retakeLabel = isPartPractice ? `Retake ${unit}` : `Retake ${SECTION_META[section].label}`;

  const subline = isObjective
    ? `${formatDateTime(attempt.date)} · ${attempt.autoSubmitted ? 'Submitted automatically at zero' : 'Marked the moment you finished'}`
    : section === 'writing'
      ? `${formatDateTime(attempt.date)} · ${attempt.autoSubmitted ? 'Submitted automatically at zero' : 'Submitted by you'} · ${evaluation?.wordCount ?? 0} words${ai ? ` · AI graded by ${ai.model}` : ''}`
      : `${formatDateTime(attempt.date)} · ${ai ? `AI graded by ${ai.model} from your recordings` : 'Self-assessed using the four IELTS criteria'}`;

  const note = isObjective
    ? (isFullObjective ? {
        title: 'Band score converted from 40 questions',
        text: `You scored ${attempt.raw} out of 40. This has been converted with the standard IELTS Academic band table.`,
      } : {
        title: `Band equivalent extrapolated from this ${section === 'reading' ? 'passage' : 'part'}`,
        text: `You scored ${attempt.raw} out of ${attempt.total}. Scaled to a full 40-question section (${Math.round((attempt.raw / attempt.total) * 40)}/40), that is roughly Band ${attempt.band.toFixed(1)}. The raw score above is the exact result for this ${section === 'reading' ? 'passage' : 'part'}.`,
      })
    : section === 'writing'
      ? ai
        ? {
            title: isPartPractice ? 'AI-graded task band — not an official IELTS score' : 'AI-graded Writing band — not an official IELTS score',
            text: `Graded by ${ai.model} on ${formatDateTime(ai.gradedAt)} against the four official IELTS criteria${isPartPractice ? '' : '; Task 1 counts ⅓ and Task 2 counts ⅔'}. The offline estimate is kept as a fallback and the official sample answer pages are linked below.`,
          }
        : {
            title: isPartPractice ? 'Estimated practice task band — not an official IELTS score' : 'Estimated practice Writing band — not an official IELTS score',
            text: isPartPractice
              ? 'Calculated offline from length, task coverage, organisation, vocabulary range and grammar patterns. Use it with the official sample answer pages to decide what to improve next.'
              : 'Task 1 and Task 2 are each estimated on the four official criteria, then combined as Task 1 × ⅓ + Task 2 × ⅔. It is an offline estimate; the official Cambridge sample answer pages are linked below.',
          }
      : ai
        ? {
            title: 'AI-graded practice band — not an official IELTS score',
            text: `Graded by ${ai.model} on ${formatDateTime(ai.gradedAt)} from ${ai.audio?.recordings || 1} audio recording${(ai.audio?.recordings || 1) === 1 ? '' : 's'}. Fluency, vocabulary, grammar and pronunciation were assessed from your spoken audio; your self-rating is kept for comparison.`,
          }
        : {
            title: 'Self-assessed practice band — not an official IELTS score',
            text: 'Your band is the average of your four criterion ratings, rounded to the nearest 0.5. It reflects your own judgement of fluency, vocabulary, grammar and pronunciation.',
          };

  return (
    <div className="part-result-page">
      <div className="result-topline">
        <Link to={`/test/${testId}`} className="back-link"><ArrowLeft size={15} /> Back to Test {testId}</Link>
        <div className="result-topline-actions">
          <span className="result-section-chip"><Icon size={14} /> {label} · Test {testId} · Cambridge {attempt.book || 19}</span>
          {onDelete && (
            <button type="button" className="result-delete-btn" onClick={onDelete}><Trash2 size={14} /> Delete result</button>
          )}
        </div>
      </div>

      <section className="result-hero part-result-hero">
        <div className="result-hero-copy">
          <div className="eyebrow">Test {testId} · {isPartPractice ? `${label} practice` : `${label} · Cambridge ${attempt.book || 19}`}</div>
          <h1>{isPartPractice ? `${unit} complete.` : `${label} complete.`}</h1>
          <p className="result-sub">{subline}</p>

          {isObjective && (
            <div className="result-score-line">
              <div><strong>{attempt.raw} / {attempt.total}</strong><span>correct answers</span></div>
              <div><strong>{pct}%</strong><span>accuracy on this {isFullObjective ? 'section' : section === 'reading' ? 'passage' : 'part'}</span></div>
              <div><strong>{getBandDescriptor(attempt.band)}</strong><span>{isFullObjective ? 'band descriptor' : 'band equivalent descriptor'}</span></div>
            </div>
          )}

          {section === 'writing' && evaluation && (
            <div className="result-score-line">
              <div><strong>{Number(writingBand).toFixed(1)}</strong><span>{isPartPractice ? (ai ? 'AI-graded task band' : 'estimated task band') : (ai ? 'AI-graded writing band' : 'estimated writing band')}</span></div>
              <div><strong>{evaluation.wordCount} words</strong><span>{isPartPractice ? `minimum ${evaluation.tasks[partNo]?.minWords}` : 'both tasks combined'}</span></div>
              <div><strong>{getBandDescriptor(attempt.band)}</strong><span>{ai ? 'AI-graded descriptor' : 'estimated descriptor'}</span></div>
            </div>
          )}

          {section === 'speaking' && speaking && speakingRatings && (
            <div className="result-score-line">
              {CRITERIA_SHORT.map((c) => (
                <div key={c.key}><strong>{Number(speakingRatings[c.key]).toFixed(1)}</strong><span>{c.label}</span></div>
              ))}
            </div>
          )}

          <div className={`readiness-box ${isObjective ? '' : 'subtle'}`}>
            {isObjective ? <Target size={17} /> : <CircleAlert size={17} />}
            <div><strong>{note.title}</strong><span>{note.text}</span></div>
          </div>

          <div className="hero-actions">
            <Link to={`/test/${testId}`} className="btn btn-ghost-dark"><ArrowLeft size={16} /> Back to Test {testId}</Link>
            <Link to={retakeLink} className="btn btn-light"><RefreshCw size={16} /> {retakeLabel}</Link>
            {isPartPractice ? (
              <Link to={`/exam/${section}/${testId}`} className="btn btn-ghost-dark">Full {SECTION_META[section].label} mock <ArrowRight size={16} /></Link>
            ) : (
              <Link to={`/part-mocks?skill=${section}&test=${testId}`} className="btn btn-ghost-dark">Practise single parts <ArrowRight size={16} /></Link>
            )}
          </div>
        </div>
        <div className="result-hero-ring">
          <BandRing value={attempt.band} size={206} stroke={13} label={ringLabel} sublabel={isObjective ? (isFullObjective ? `out of ${attempt.total}` : `${attempt.raw}/${attempt.total} scaled to 40`) : (ai ? 'AI graded' : 'out of 9.0')} color={ringColor} track="rgba(255,255,255,.13)" />
          <span className="ring-caption">{isObjective ? (isFullObjective ? 'Official key · standard band table' : `Estimated from this ${section === 'reading' ? 'passage' : 'part'} only`) : ai ? 'AI examiner · four criteria' : section === 'writing' ? 'Offline estimate' : 'Your self-rating average'}</span>
        </div>
      </section>

      {isPartPractice && (
        <div className="part-next-strip panel">
          <div>
            <div className="eyebrow">Keep the momentum</div>
            <strong>Practise another {section === 'reading' ? 'passage' : section === 'writing' ? 'task' : 'part'} from Test {testId}</strong>
          </div>
          <div className="part-next-links">
            {Array.from({ length: maxParts }, (_, i) => i + 1).map((n) => (
              <Link key={n} to={`/part/${section}/${testId}/${n}`} className={`part-next-link ${n === partNo ? 'active' : ''}`}>
                {partUnitLabel(section, n)} {n === partNo ? '· just done' : <ArrowRight size={13} />}
              </Link>
            ))}
            <Link to={`/part-mocks?skill=${section}&test=${testId}`} className="part-next-all">All part practice <ArrowRight size={13} /></Link>
          </div>
        </div>
      )}

      {isObjective && (
        <section className="panel review-panel">
          <div className="panel-head review-head">
            <div><div className="eyebrow">Official answer key</div><h2>Review your {attempt.total} answers</h2></div>
            <Link to={retakeLink} className="btn btn-outline btn-sm"><RefreshCw size={14} /> {retakeLabel}</Link>
          </div>
          <div className="review-table-wrap">
            <table className="review-table">
              <thead><tr><th>#</th><th>Your answer</th><th>Correct answer</th><th>Result</th></tr></thead>
              <tbody>
                {(attempt.results || []).map((r) => (
                  <tr key={`${r.q}-${r.groupId}`} className={r.correct ? 'row-correct' : 'row-wrong'}>
                    <td><span className="review-q">{r.q}</span></td>
                    <td className="answer-cell">{r.user ? <span>{r.user}</span> : <em>No answer</em>}</td>
                    <td className="answer-cell correct-cell"><span>{r.expected}</span></td>
                    <td>{r.correct ? <span className="status correct"><Check size={14} /> Correct</span> : <span className="status wrong"><XcircleIcon /> Incorrect</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {section === 'writing' && evaluation && writingTaskIds.map((taskId) => {
        const taskEval = evaluation.tasks[taskId];
        const taskAi = ai?.tasks?.[taskId] || null;
        const writingTask = test.writing.tasks.find((t) => t.id === taskId);
        if (!taskEval || !writingTask) return null;
        const writingResponse = attempt.writing.responses?.[taskId] || '';
        const criteria = taskAi?.criteria || taskEval.criteria;
        const strengths = taskAi?.strengths?.length ? taskAi.strengths : taskEval.strengths;
        const improvements = taskAi?.improvements?.length ? taskAi.improvements : taskEval.improvements;
        const taskBand = taskAi?.band ?? taskEval.band;
        return (
          <section className="panel writing-task-result" key={taskId}>
            <div className="panel-head">
              <div>
                <div className="eyebrow">Test {testId} · Writing Task {taskId}</div>
                <h2>{Number(taskBand).toFixed(1)} <small>{taskAi ? 'AI-graded task band' : 'estimated task band'}</small></h2>
              </div>
              <div className={`word-badge ${taskEval.underLength ? 'under' : 'ok'}`}>{taskEval.wordCount} words <small>min {taskEval.minWords}</small></div>
            </div>
            {taskAi?.feedback && <p className="ai-task-feedback">{taskAi.feedback}</p>}
            <CriterionBars criteria={criteria} labels={taskEval.criteriaLabels} />
            <div className="stats-strip">
              <span><strong>{taskEval.stats.paragraphs}</strong> paragraph{taskEval.stats.paragraphs === 1 ? '' : 's'}</span>
              <span><strong>{taskEval.stats.sentences}</strong> sentences</span>
              <span><strong>{taskEval.stats.links}</strong> linking devices used</span>
              <span><strong>{Math.round(taskEval.stats.uniqueRatio * 100)}%</strong> vocabulary variety</span>
            </div>
            <div className="feedback-grid">
              <div className="feedback-col good">
                <h4><CheckCircle2 size={16} /> {taskAi ? 'What works · AI examiner' : 'What works'}</h4>
                {strengths.length ? <ul>{strengths.map((s, i) => <li key={i}>{s}</li>)}</ul> : <p className="muted-note">Keep writing — strengths will appear as the answer develops.</p>}
              </div>
              <div className="feedback-col improve">
                <h4><Target size={16} /> {taskAi ? 'How to raise it · AI examiner' : 'How to raise it'}</h4>
                <ul>{improvements.map((s, i) => <li key={i}>{s}</li>)}</ul>
              </div>
            </div>
            <div className="response-compare">
              <div className="response-block">
                <h3>Your Task {taskId} answer</h3>
                {writingResponse.trim() ? writingResponse.split(/\n\s*\n/).map((p, i) => <p key={i}>{p}</p>) : <p className="muted-note">You did not write a response for this task.</p>}
              </div>
              {writingTask.sample ? (
                <details className="sample-block" open>
                  <summary>
                    <span><Sparkles size={16} /> Official sample answer · Band {writingTask.sample.band.toFixed(1)}</span>
                    <ChevronDown size={17} className="details-chevron" />
                  </summary>
                  <div className="sample-body">
                    <p className="sample-note">Written by a candidate and published in Cambridge IELTS {attempt.book || 19} Academic. Compare the structure and vocabulary with your own answer.</p>
                    {writingTask.sample.text.split(/\n\s*\n/).map((p, i) => <p key={i}>{p}</p>)}
                    <div className="examiner-comment">
                      <h4>Examiner’s comment</h4>
                      {writingTask.sample.comment.split(/\n\s*\n/).map((p, i) => <p key={i}>{p}</p>)}
                    </div>
                  </div>
                </details>
              ) : writingTask.samplePages?.length > 0 ? (
                <details className="sample-block" open>
                  <summary>
                    <span><Sparkles size={16} /> Official sample answer pages · Cambridge {attempt.book || 19}</span>
                    <ChevronDown size={17} className="details-chevron" />
                  </summary>
                  <div className="sample-body">
                    <p className="sample-note">Candidate answer and examiner comments reproduced from the supplied Cambridge IELTS {attempt.book || 19} Academic book. Click a page to open it full size.</p>
                    <div className="sample-page-gallery">
                      {writingTask.samplePages.map((src, i) => (
                        <a key={src} href={src} target="_blank" rel="noreferrer" title="Open sample answer page">
                          <img src={src} alt={`Official sample answer page ${i + 1} for Writing Task ${taskId}`} loading="lazy" />
                        </a>
                      ))}
                    </div>
                  </div>
                </details>
              ) : null}
            </div>
          </section>
        );
      })}

      {section === 'speaking' && speaking && speakingRatings && (
        <div className="result-grid">
          <section className="panel">
            <div className="panel-head"><div><div className="eyebrow">{ai ? 'AI examiner scores' : 'Your ratings'}</div><h2>{isPartPractice ? `${unit} criterion breakdown` : 'Speaking criterion breakdown'}</h2></div></div>
            <div className="speaking-rating-list">
              {CRITERIA_SHORT.map((c) => (
                <div className="speaking-rating-row" key={c.key}>
                  <div className="speaking-rating-head"><div><strong>{c.label}</strong><span>{c.hint}</span></div><b>{Number(speakingRatings[c.key]).toFixed(1)}</b></div>
                  <div className="bar-track"><div className="bar-fill" style={{ width: `${(speakingRatings[c.key] / 9) * 100}%`, background: 'var(--sky)' }} /></div>
                </div>
              ))}
            </div>
            {ai && speaking.ratings && (
              <p className="ai-self-compare">Your self-assessment: {CRITERIA_SHORT.map((c) => `${Number(speaking.ratings[c.key] || 0).toFixed(1)}`).join(' / ')}. The AI band is used as the result.</p>
            )}
          </section>
          <section className="panel next-panel">
            <div className="eyebrow">Make it count</div>
            <h2>Turn your rating into a plan.</h2>
            <p>Pick the criterion you scored lowest and practise one focused improvement. Record yourself, listen back once, then re-record targeting that single weakness.</p>
            <div className="next-links">
              <Link to={`/exam/speaking/${testId}`} className="next-link"><span><strong>Full Speaking mock</strong><small>All three parts back-to-back</small></span><ArrowRight size={17} /></Link>
              <Link to={`/part-mocks?skill=speaking&test=${testId}`} className="next-link"><span><strong>All Speaking parts</strong><small>Part 1, 2 and 3 for every test</small></span><ArrowRight size={17} /></Link>
            </div>
            {speaking.notes && <div className="notes-review" style={{ marginTop: 18 }}><h3>Your Part 2 notes</h3><p>{speaking.notes}</p></div>}
          </section>
        </div>
      )}

      {section === 'speaking' && ai && (
        <section className="panel ai-feedback-panel">
          <div className="panel-head"><div><div className="eyebrow">AI examiner feedback</div><h2>What the examiner heard</h2></div></div>
          {ai.feedback && <p className="ai-feedback-summary">{ai.feedback}</p>}
          <div className="feedback-grid">
            <div className="feedback-col good">
              <h4><CheckCircle2 size={16} /> Strengths</h4>
              <ul>{(ai.strengths || []).map((s, i) => <li key={i}>{s}</li>)}</ul>
            </div>
            <div className="feedback-col improve">
              <h4><Target size={16} /> How to raise it</h4>
              <ul>{(ai.improvements || []).map((s, i) => <li key={i}>{s}</li>)}</ul>
            </div>
          </div>
          {ai.transcript && (
            <details className="ai-transcript" open>
              <summary>AI transcript of your answers</summary>
              <p>{ai.transcript}</p>
            </details>
          )}
        </section>
      )}
    </div>
  );
}

function XcircleIcon() {
  return <XCircle size={14} />;
}
