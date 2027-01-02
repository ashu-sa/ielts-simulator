import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Headphones, Mic, PenLine, ShieldCheck, Sparkles } from 'lucide-react';
import { WRITING } from '../data/writing.js';
import { SPEAKING } from '../data/speaking.js';
import { SECTION_META } from '../data/tests.js';
import { useBook } from '../context/BookContext.jsx';
import { rawToBand, READINESS_GUIDES } from '../lib/band.js';

const TABS = [
  { key: 'bands', label: 'Band tables', icon: Sparkles },
  { key: 'writing', label: 'Writing samples', icon: PenLine },
  { key: 'speaking', label: 'Speaking bank', icon: Mic },
  { key: 'rules', label: 'Exam format', icon: ShieldCheck },
];

function rawRows(section) {
  const seen = new Map();
  for (let raw = 0; raw <= 40; raw += 1) {
    const b = rawToBand(section, raw);
    if (!seen.has(b)) seen.set(b, [raw, raw]);
    else seen.get(b)[1] = raw;
  }
  return [...seen.entries()].map(([band, [lo, hi]]) => ({ band, range: lo === hi ? `${lo}` : `${lo}–${hi}` })).reverse();
}

export default function ResourcesPage() {
  const { book, info, meta: TEST_META } = useBook();
  const isPaper = book !== 19;
  const speakingBank = book === 19 ? SPEAKING : info.speakingBank;
  const [tab, setTab] = useState('bands');
  const [sampleTest, setSampleTest] = useState(1);
  const [sampleTask, setSampleTask] = useState(1);
  const sample = WRITING[sampleTest].tasks.find((t) => t.id === sampleTask).sample;

  return (
    <div className="resources-page">
      <div className="page-heading">
        <div>
          <div className="eyebrow">Study toolkit</div>
          <h1>Everything you need<br /><em>between attempts.</em></h1>
          <p>{info.edition}: band conversion tables, the resources included in this Cambridge number, and a plain-English guide to exam day. Nothing here is borrowed from another Cambridge book.</p>
        </div>
      </div>

      <div className="resource-tabs" role="tablist">
        {TABS.map((t) => {
          const Icon = t.icon;
          return (
            <button type="button" key={t.key} role="tab" aria-selected={tab === t.key} className={`resource-tab ${tab === t.key ? 'active' : ''}`} onClick={() => setTab(t.key)}>
              <Icon size={17} /> {t.label}
            </button>
          );
        })}
      </div>

      {tab === 'bands' && (
        <div className="resource-content">
          <div className="band-table-grid">
            {['listening', 'reading'].map((section) => (
              <section className="panel band-panel" key={section}>
                <div className="panel-head">
                  <div>
                    <div className="eyebrow">{section === 'listening' ? 'Listening' : 'Academic Reading'}</div>
                    <h2>Raw score → band</h2>
                  </div>
                  <span className="table-note">out of 40</span>
                </div>
                <div className="band-table">
                  {rawRows(section).map((r) => (
                    <div className="band-table-row" key={r.band}>
                      <span className="band-range">{r.range} correct</span>
                      <div className="bar-track"><div className="bar-fill" style={{ width: `${(r.band / 9) * 100}%`, background: r.band >= 7.5 ? 'var(--good)' : r.band >= 6 ? 'var(--accent-strong)' : r.band >= 5 ? 'var(--warn)' : 'var(--bad)' }} /></div>
                      <strong>{r.band.toFixed(1)}</strong>
                    </div>
                  ))}
                </div>
                <p className="table-foot">Indicative conversion. Actual test difficulty varies slightly; use these as a consistent practice guide.</p>
              </section>
            ))}
          </div>

          {!isPaper && (
          <section className="panel guide-panel">
            <div className="panel-head"><div><div className="eyebrow">From the book</div><h2>“If you score…” readiness guide</h2></div></div>
            <div className="table-wrap">
              <table className="exam-table readiness-table">
                <thead><tr><th>Test</th><th>Skill</th><th>Keep practising</th><th>May be acceptable</th><th>Likely acceptable</th></tr></thead>
                <tbody>
                  {TEST_META.map((t) => ['listening', 'reading'].map((s, i) => {
                    const [mid, top] = READINESS_GUIDES[t.id][s];
                    return (
                      <tr key={`${t.id}-${s}`}>
                        {i === 0 && <td rowSpan={2}><strong>Test {t.id}</strong></td>}
                        <td>{SECTION_META[s].label}</td>
                        <td>{s === 'listening' ? `0–${mid - 1}` : `0–${mid - 1}`}</td>
                        <td>{mid}–{top - 1}</td>
                        <td>{top}–40</td>
                      </tr>
                    );
                  }))}
                </tbody>
              </table>
            </div>
            <p className="table-foot">Reproduced from the “If you score…” tables on pp. 120–127 of Cambridge IELTS 19 Academic. Different institutions accept different scores.</p>
          </section>

          )}

          {isPaper && (
            <section className="panel paper-gallery-panel">
              <div className="panel-head">
                <div><div className="eyebrow">From the supplied book</div><h2>Official Listening &amp; Reading answer key pages</h2></div>
                <span className="table-note">{info.answerKeyPages.length} pages</span>
              </div>
              <p className="builder-lead">These are the official answer key pages from {info.edition} (Cambridge {book}). Click any page to open it full size. Only answer keys from this Cambridge number are shown.</p>
              <div className="paper-thumb-grid">
                {info.answerKeyPages.map((src, i) => (
                  <a key={src} href={src} target="_blank" rel="noreferrer" title="Open answer key page">
                    <img src={src} alt={`Cambridge ${book} answer key page ${i + 1}`} loading="lazy" />
                    <span>Key page {i + 1}</span>
                  </a>
                ))}
              </div>
            </section>
          )}

          <section className="panel overall-panel">
            <div>
              <div className="eyebrow">Overall band</div>
              <h2>How the four skills combine</h2>
            </div>
            <div className="overall-explain">
              <p>Add your Listening, Reading, Writing and Speaking bands, divide by four, then round to the nearest whole or half band. Scores ending in .25 round up to .5; scores ending in .75 round up to the next whole band.</p>
              <div className="overall-example">
                <div><span>Listening</span><strong>7.0</strong></div><div><span>Reading</span><strong>7.5</strong></div><div><span>Writing</span><strong>6.0</strong></div><div><span>Speaking</span><strong>6.5</strong></div>
                <div className="overall-result"><span>Average 6.75 →</span><strong>Overall 7.0</strong></div>
              </div>
            </div>
          </section>
        </div>
      )}

      {tab === 'writing' && !isPaper && (
        <div className="resource-content">
          <div className="sample-picker">
            <div className="picker-group">
              <span>Test</span>
              {TEST_META.map((t) => <button type="button" key={t.id} className={sampleTest === t.id ? 'active' : ''} onClick={() => setSampleTest(t.id)}>Test {t.id}</button>)}
            </div>
            <div className="picker-group">
              <span>Task</span>
              {[1, 2].map((n) => <button type="button" key={n} className={sampleTask === n ? 'active' : ''} onClick={() => setSampleTask(n)}>Task {n}</button>)}
            </div>
          </div>

          <div className="sample-reader">
            <section className="panel sample-prompt-panel">
              <div className="eyebrow">Test {sampleTest} · Writing Task {sampleTask}</div>
              <h2>{sampleTask === 1 ? 'Task 1 prompt' : 'Task 2 prompt'}</h2>
              <div className="prompt-box">
                {WRITING[sampleTest].tasks.find((t) => t.id === sampleTask).prompt.split('\n').filter(Boolean).map((p, i) => <p key={i}>{p}</p>)}
                {WRITING[sampleTest].tasks.find((t) => t.id === sampleTask).instructions.map((p, i) => <p key={`i${i}`} className="prompt-ins">{p}</p>)}
              </div>
              {WRITING[sampleTest].tasks.find((t) => t.id === sampleTask).image && (
                <figure className="writing-figure compact">
                  <img src={WRITING[sampleTest].tasks.find((t) => t.id === sampleTask).image} alt={WRITING[sampleTest].tasks.find((t) => t.id === sampleTask).imageAlt} />
                </figure>
              )}
              <div className="sample-band-badge"><span>Official sample answer</span><strong>Band {sample.band.toFixed(1)}</strong></div>
            </section>
            <section className="panel sample-answer-panel">
              <div className="eyebrow">Candidate answer</div>
              {sample.text.split(/\n\s*\n/).map((p, i) => <p key={i}>{p}</p>)}
              <div className="examiner-comment">
                <h4>Examiner’s comment</h4>
                {sample.comment.split(/\n\s*\n/).map((p, i) => <p key={i}>{p}</p>)}
              </div>
            </section>
          </div>

          <div className="resources-cta">
            <div><strong>Want a band estimate on your own writing?</strong><span>Try the Writing section of any test — you’ll get criterion-by-criterion feedback and these samples side by side.</span></div>
            <Link to="/tests" className="btn btn-primary btn-sm">Start Writing practice <ArrowRight size={15} /></Link>
          </div>
        </div>
      )}

      {tab === 'writing' && isPaper && (
        <div className="resource-content">
          {!info.writingAvailable ? (
            <div className="empty-inline panel resources-empty">
              <div className="empty-inline-icon"><PenLine size={22} /></div>
              <h3>Writing is not included in the supplied {info.label} PDF</h3>
              <p>{info.note} Nothing from Cambridge 19 or 21 is mixed into Cambridge 20. Switch Cambridge number in the top bar to use Writing resources from a book that provides them.</p>
            </div>
          ) : (
            <>
              <div className="sample-picker">
                <div className="picker-group">
                  <span>Test</span>
                  {TEST_META.map((t) => <button type="button" key={t.id} className={sampleTest === t.id ? 'active' : ''} onClick={() => setSampleTest(t.id)}>Test {t.id}</button>)}
                </div>
                <div className="picker-group">
                  <span>Task</span>
                  {[1, 2].map((n) => <button type="button" key={n} className={sampleTask === n ? 'active' : ''} onClick={() => setSampleTask(n)}>Task {n}</button>)}
                </div>
              </div>
              {(() => {
                const task = info.writingTasks?.[sampleTest]?.find((t) => t.id === sampleTask);
                if (!task) return null;
                return (
                  <div className="sample-reader">
                    <section className="panel sample-prompt-panel">
                      <div className="eyebrow">Cambridge {book} · Test {sampleTest} · Writing Task {sampleTask}</div>
                      <h2>{task.label} prompt</h2>
                      <div className="prompt-box">
                        {task.prompt.split('\n').filter(Boolean).map((p, i) => <p key={i}>{p}</p>)}
                        <p className="prompt-ins">Summarise the information by selecting and reporting the main features, and make comparisons where relevant.</p>
                        <p className="prompt-ins strong">Write at least {task.minWords} words.</p>
                      </div>
                      <figure className="writing-figure compact">
                        <a href={task.pageFiles[0]} target="_blank" rel="noreferrer" title="Open task page full size">
                          <img src={task.pageFiles[0]} alt={`Cambridge ${book} Writing Task ${sampleTask} page`} />
                        </a>
                      </figure>
                      <div className="sample-band-badge"><span>Official sample answer pages</span><strong>{task.samplePages.length} page{task.samplePages.length === 1 ? '' : 's'}</strong></div>
                    </section>
                    <section className="panel sample-answer-panel">
                      <div className="eyebrow">Candidate answer &amp; examiner comments</div>
                      <p className="resource-lead">Reproduced from the supplied Cambridge {book} book. Click any page to open it full size.</p>
                      <div className="sample-page-gallery">
                        {task.samplePages.map((src, i) => (
                          <a key={src} href={src} target="_blank" rel="noreferrer" title="Open sample answer page">
                            <img src={src} alt={`Cambridge ${book} sample answer Test ${sampleTest} Task ${sampleTask} page ${i + 1}`} loading="lazy" />
                          </a>
                        ))}
                      </div>
                    </section>
                  </div>
                );
              })()}
              <div className="resources-cta">
                <div><strong>Want a band estimate on your own writing?</strong><span>Try Writing Task 1 or Task 2 for Cambridge {book} — you get criterion feedback and these official sample pages on your result.</span></div>
                <Link to={`/part/writing/${sampleTest}/1`} className="btn btn-primary btn-sm">Start Task 1 practice <ArrowRight size={15} /></Link>
              </div>
            </>
          )}
        </div>
      )}

      {tab === 'speaking' && (
        <div className="resource-content">
          {!speakingBank ? (
            <div className="empty-inline panel resources-empty">
              <div className="empty-inline-icon"><Mic size={22} /></div>
              <h3>Speaking is not included in the supplied {info.label} PDF</h3>
              <p>{info.note} Nothing from another Cambridge number is mixed in. Switch Cambridge number in the top bar to use Speaking prompts from a book that provides them.</p>
            </div>
          ) : (
            <>
          <p className="resource-lead">Every Speaking prompt from {info.edition}. Use the timers in the Speaking exam for realistic practice, or rehearse with a partner using the questions below.</p>
          <div className="speaking-bank">
            {TEST_META.map((meta) => {
              const parts = speakingBank[meta.id]?.parts || speakingBank[meta.id];
              return (
                <section className="panel speaking-bank-test" key={meta.id}>
                  <div className="panel-head"><div><div className="eyebrow">Test {meta.id}</div><h2>{meta.theme}</h2></div><Link to={`/exam/speaking/${meta.id}`} className="btn btn-outline btn-sm">Practise Speaking <ArrowRight size={15} /></Link></div>
                  <div className="bank-grid">
                    <div>
                      <h4>Part 1 · Interview</h4>
                      {parts[0].topics.map((t) => (
                        <div key={t.title} className="bank-topic"><h5>{t.title}</h5><ul>{t.questions.map((q, i) => <li key={i}>{q}</li>)}</ul></div>
                      ))}
                    </div>
                    <div>
                      <h4>Part 2 · Cue card</h4>
                      <div className="cue-card mini">
                        <h2>{parts[1].cueTitle}</h2>
                        <p className="cue-lead">You should say:</p>
                        <ul>{parts[1].bullets.map((b, i) => <li key={i}>{b}</li>)}</ul>
                        <p className="cue-final">{parts[1].finalPrompt}</p>
                      </div>
                    </div>
                    <div>
                      <h4>Part 3 · Discussion</h4>
                      {parts[2].topics.map((t) => (
                        <div key={t.title} className="bank-topic"><h5>{t.title}</h5><ul>{t.questions.map((q, i) => <li key={i}>{q}</li>)}</ul></div>
                      ))}
                    </div>
                  </div>
                </section>
              );
            })}
          </div>
            </>
          )}
        </div>
      )}

      {tab === 'rules' && (
        <div className="resource-content">
          <div className="rules-grid">
            {[
              { key: 'listening', icon: Headphones, title: 'Listening', time: '≈ 30 min + 2 min review', body: ['4 parts, 40 questions. Part 1 is a conversation in a social situation; Part 2 a social monologue; Part 3 a discussion in an educational context; Part 4 an academic monologue.', 'Each recording is played once only. In this simulator a progress bar shows your position and you can play or pause, but there are no back or forward (seek) controls; the countdown keeps running while paused. Inputs for a part lock the moment its recording ends, the next part starts automatically, and a 2-minute locked review period follows Part 4 before automatic submission.', 'One mark per question. Both US and UK spellings are accepted where given in the answer key.'] },
              { key: 'reading', icon: BookOpen, title: 'Academic Reading', time: '60 minutes', body: ['3 passages, 40 questions, one mark each. Question types include True/False/Not Given, Yes/No/Not Given, multiple choice, matching, summary and note completion.', 'No extra transfer time is given. You can move freely between passages and change answers at any time before submitting.', 'Gap-fill answers must fit the word limit and be grammatically correct. Accepted alternatives from the official key are applied automatically.'] },
              { key: 'writing', icon: PenLine, title: 'Academic Writing', time: '60 minutes', body: ['Task 1 (about 20 minutes, 150+ words): describe visual information — a graph, map, process or chart.', 'Task 2 (about 40 minutes, 250+ words): write a discursive essay responding to a point of view, argument or problem. Task 2 is worth twice as much as Task 1.', 'Both tasks are assessed on Task Achievement/Response, Coherence & Cohesion, Lexical Resource, and Grammatical Range & Accuracy. This simulator’s band is an offline estimate for practice, not an official score.'] },
              { key: 'speaking', icon: Mic, title: 'Speaking', time: '11–14 minutes', body: ['Part 1 (4–5 minutes): questions about yourself, your home, work/studies and familiar topics.', 'Part 2 (3–4 minutes): one minute to prepare, then speak for one to two minutes on a cue card.', 'Part 3 (4–5 minutes): a two-way discussion of abstract questions connected to the Part 2 topic.', 'Assessed on Fluency & Coherence, Lexical Resource, Grammatical Range & Accuracy, and Pronunciation. This simulator uses your self-rating for a practice band.'] },
            ].map((r) => {
              const Icon = r.icon;
              return (
                <section className="panel rules-card" key={r.key}>
                  <div className="rules-card-head"><span className={`recent-icon sec-${r.key}`}><Icon size={20} /></span><div><div className="eyebrow">{r.time}</div><h2>{r.title}</h2></div></div>
                  {r.body.map((p, i) => <p key={i}>{p}</p>)}
                </section>
              );
            })}
          </div>
          <section className="panel honesty-panel">
            <h2>What’s official and what’s estimated</h2>
            <div className="honesty-grid">
              <div><strong>Official key</strong><p>All Listening and Reading answers, accepted alternatives and band conversions are marked against the official answer key of the selected Cambridge book. Only {info.edition} resources are shown here. For Cambridge 21, Listening and Reading use the same interactive question forms as Cambridge 19 (type directly into blanks and option boxes); Cambridge 20 Listening still shows the original exam pages with an on-screen answer sheet. Official answer-key pages are available in the Band tables tab.</p></div>
              <div><strong>Writing estimate</strong><p>Task 1 and Task 2 are each estimated 1–9 on Task Achievement/Response, Coherence &amp; Cohesion, Lexical Resource, and Grammatical Range &amp; Accuracy. The offline estimate looks at length versus the minimum, overview/stance, paragraphing, linking devices, vocabulary variety and word length, sentence variety and detectable errors, with caps for under-length answers. Task 2 is weighted ⅔ and Task 1 ⅓. A human examiner may notice things the heuristic misses.</p></div>
              <div><strong>Speaking self-assessment</strong><p>Speaking audio is not uploaded or analysed by AI. After you finish you rate yourself 0–9 on Fluency &amp; Coherence, Lexical Resource, Grammatical Range &amp; Accuracy, and Pronunciation; the practice band is the average of those four ratings, rounded to the nearest 0.5. Full mocks use the same self-rating.</p></div>
              <div><strong>Your data</strong><p>Attempts, drafts and timer state are stored only in this browser’s local storage. Speaking recordings never leave the tab and are discarded when you leave the page.</p></div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
