import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Expand, PenLine, Timer, TriangleAlert } from 'lucide-react';
import ExamIntro from '../components/ExamIntro.jsx';
import ExamTopBar from '../components/ExamTopBar.jsx';
import Modal from '../components/Modal.jsx';
import { countWords, evaluateTask, evaluateWritingTest } from '../lib/writingEval.js';
import { isAiConfigured } from '../lib/ai.js';
import { clearSession, loadSession, makeId, recordMockAttempt, saveAttempt, saveSession } from '../lib/storage.js';
import { useCountdown } from '../lib/hooks.js';

export default function WritingExam({ testId, test, mockId, practiceTask = null, book = 19 }) {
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
  const [zoomOpen, setZoomOpen] = useState(false);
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
        id: makeId('att'),
        testId,
        section: 'writing', book,
        scope: 'part',
        partNo,
        date: new Date().toISOString(),
        raw: null,
        total: 1,
        band: evaluation.band,
        writing: { responses, evaluation },
        autoSubmitted: auto,
        mockId: null,
        aiRequested: aiOn,
        readiness: null,
      };
    } else {
      evaluation = evaluateWritingTest(test, responses);
      attempt = {
        id: makeId('att'),
        testId,
        section: 'writing', book,
        date: new Date().toISOString(),
        raw: null,
        total: 2,
        band: evaluation.band,
        writing: { responses, evaluation },
        autoSubmitted: auto,
        mockId: mockId || null,
        aiRequested: aiOn,
        readiness: null,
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
    const dl = Date.now() + taskDurationSec * 1000;
    setDeadline(dl);
    setResponses(initialResponses);
    setActiveTask(isPart ? partNo : 1);
    setPhase('exam');
    saveSession(book, testId, sessionName, { phase: 'exam', deadline: dl, responses: initialResponses, activeTask: isPart ? partNo : 1 });
  };

  if (phase === 'intro') {
    return (
      <ExamIntro
        testId={testId}
        test={test}
        sectionLabel="Writing"
        eyebrow={isPart ? `Academic Writing · Task ${partNo} practice · Test ${testId}` : `Academic Writing · Test ${testId}`}
        title={isPart
          ? (partNo === 1 ? 'One chart. Twenty minutes. Task 1 only.' : 'One essay. Forty minutes. Task 2 only.')
          : 'Two tasks. One hour. Make every word count.'}
        intro={isPart
          ? `Practise Writing Task ${partNo} on its own under a ${tasks[0].recommendedMinutes}-minute clock. You will get an estimated task band with criterion-by-criterion feedback and the official Band ${tasks[0].sample.band.toFixed(1)} sample answer.`
          : 'Write a report on visual data in Task 1 and a discursive essay in Task 2. Your writing is saved as you type, and an estimated practice band is generated from the official assessment criteria when you submit.'}
        duration={isPart ? `${tasks[0].recommendedMinutes} minutes · at least ${tasks[0].minWords} words` : '60 minutes'}
        icon={PenLine}
        tone="coral"
        rules={isPart ? [
          `This is Writing Task ${partNo} only: at least ${tasks[0].minWords} words.`,
          `You have ${tasks[0].recommendedMinutes} minutes. The clock cannot be paused and auto-submits at zero.`,
          'Your work is saved automatically as you type.',
          aiOn
            ? 'After you submit, your AI examiner grades the answer against the four official criteria; the offline estimate stays as a fallback.'
            : 'The band is an offline practice estimate based on the four official criteria.',
          'Plan, write and proofread — spelling and grammar count.',
        ] : [
          'Task 1: about 20 minutes, at least 150 words. Task 2: about 40 minutes, at least 250 words.',
          'Task 2 carries twice the weight of Task 1 in your Writing band.',
          'The 60-minute clock cannot be paused. When it reaches zero, both answers are submitted automatically.',
          'You can move between tasks at any time and edit your answers until you submit.',
          'Plan, write and proofread — spelling and grammar count.',
        ]}
        resume={saved ? `You have this Writing ${isPart ? 'task' : 'test'} in progress. Resume to continue.` : null}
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
        section="Writing"
        testId={testId}
        secondsLeft={secondsLeft}
        answered={startedCount}
        total={isPart ? 1 : 2}
        onSubmit={() => setConfirmOpen(true)}
        submitLabel={isPart ? 'Finish practice' : 'Finish Writing'}
        timerHint="time remaining"
        warnAt={300}
      />

      <div className="writing-tabs">
        {tasks.map((t) => {
          const n = countWords(responses[t.id] || '');
          const done = n >= t.minWords;
          return (
            <button
              type="button"
              key={t.id}
              className={`writing-tab ${activeTask === t.id ? 'active' : ''}`}
              onClick={() => { if (!isPart) setActiveTask(t.id); }}
            >
              <span className="writing-tab-icon">{done ? <CheckCircle2 size={17} /> : <PenLine size={17} />}</span>
              <span>
                <strong>{t.label}</strong>
                <small>{done ? `${n} words · minimum reached` : `${n} / ${t.minWords} words`}</small>
              </span>
            </button>
          );
        })}
        <div className="writing-tabs-note"><Timer size={14} /> {isPart ? `Task ${partNo} practice · ${task.recommendedMinutes} minutes` : 'Suggested timing: 20 min for Task 1, 40 min for Task 2'}</div>
      </div>

      <div className="writing-workspace">
        <section className="writing-brief">
          <div className="writing-brief-scroll">
            <div className="writing-task-head">
              <div className="eyebrow">Writing Task {task.id}</div>
              <h1>{task.label}</h1>
              <p className="writing-time-hint">You should spend about {task.recommendedMinutes} minutes on this task.</p>
            </div>
            <div className="prompt-box">
              {task.prompt.split('\n').filter(Boolean).map((p, i) => <p key={i}>{p}</p>)}
              {task.instructions.map((p, i) => <p key={`ins-${i}`} className={i === 0 ? 'prompt-ins' : 'prompt-ins strong'}>{p}</p>)}
            </div>
            {task.image && (
              <figure className="writing-figure">
                <button type="button" className="figure-zoom" onClick={() => setZoomOpen(true)} aria-label="Enlarge chart">
                  <Expand size={15} /> Enlarge
                </button>
                <img src={task.image} alt={task.imageAlt} />
                <figcaption>{task.chartSummary}</figcaption>
              </figure>
            )}
          </div>
        </section>

        <section className="writing-editor">
          <div className="editor-head">
            <div>
              <strong>Your answer</strong>
              <small>Saved automatically on this device</small>
            </div>
            <div className={`word-count ${underlength ? 'under' : 'ok'}`}>
              <strong>{wc}</strong>
              <span>words</span>
              <small>{underlength ? `${task.minWords - wc} below minimum` : `minimum ${task.minWords} met`}</small>
            </div>
          </div>
          <textarea
            className="writing-textarea"
            value={text}
            onChange={(e) => setResponses((prev) => ({ ...prev, [activeTask]: e.target.value }))}
            placeholder={task.id === 1 ? 'Write your Task 1 report here…' : 'Write your Task 2 essay here…'}
            spellCheck="true"
            aria-label={`Writing Task ${task.id} answer`}
          />
          <div className="editor-foot">
            <span className="editor-note">{isPart ? 'Your work is kept until you submit. The clock will auto-submit at zero.' : 'You can switch tasks at any time. Your work is kept until you submit.'}</span>
            {!isPart && activeTask === 1 ? (
              <button type="button" className="btn btn-primary" onClick={() => setActiveTask(2)}>
                Continue to Task 2
              </button>
            ) : (
              <button type="button" className="btn btn-accent" onClick={() => setConfirmOpen(true)}>
                Review &amp; submit
              </button>
            )}
          </div>
        </section>
      </div>

      <Modal open={zoomOpen} title={`Task ${task.id} · ${task.chartSummary}`} onClose={() => setZoomOpen(false)} size="xl">
        <div className="zoom-figure"><img src={task.image} alt={task.imageAlt} /></div>
      </Modal>

      <Modal
        open={confirmOpen}
        title={isPart ? `Submit Task ${partNo} practice?` : 'Submit Writing test?'}
        onClose={() => setConfirmOpen(false)}
        footer={(
          <>
            <button type="button" className="btn btn-outline" onClick={() => setConfirmOpen(false)}>Keep writing</button>
            <button type="button" className="btn btn-accent" onClick={() => finalize(false)}>{isPart ? 'Submit practice' : 'Submit Writing'}</button>
          </>
        )}
      >
        <p className="modal-lead">{isPart
          ? `Once submitted, your answer is locked. You will receive an estimated Task ${partNo} band with criterion-by-criterion feedback and the official sample answer with examiner comments.`
          : 'Once submitted, your answers are locked. You will receive an estimated practice band with criterion-by-criterion feedback and the official sample answers with examiner comments to compare against.'}</p>
        <div className="confirm-stats">
          {isPart ? (
            <div className={wc < task.minWords ? 'warn' : ''}><strong>{wc}</strong><span>Task {partNo} words (min {task.minWords})</span></div>
          ) : (
            <>
              <div className={wc1 < tasks[0].minWords ? 'warn' : ''}><strong>{wc1}</strong><span>Task 1 words (min 150)</span></div>
              <div className={wc2 < tasks[1].minWords ? 'warn' : ''}><strong>{wc2}</strong><span>Task 2 words (min 250)</span></div>
            </>
          )}
          <div><strong>{Math.ceil(secondsLeft / 60)} min</strong><span>left on the clock</span></div>
        </div>
        {isPart ? (
          wc < task.minWords ? <p className="modal-warn"><TriangleAlert size={15} /> Task {partNo} is below {task.minWords} words. Under-length answers lose marks in Task Achievement / Response.</p> : null
        ) : (
          <>
            {(wc1 < 150 || wc2 < 250) && (
              <p className="modal-warn"><TriangleAlert size={15} /> {wc1 < 150 && wc2 < 250 ? 'Both tasks are below the minimum length. ' : wc1 < 150 ? 'Task 1 is below 150 words. ' : 'Task 2 is below 250 words. '}Under-length answers lose marks in Task Achievement / Response.</p>
            )}
            {wc1 === 0 || wc2 === 0 ? <p className="modal-warn"><TriangleAlert size={15} /> One task is empty. An unanswered task receives a band 0 and pulls your Writing score down sharply.</p> : null}
          </>
        )}
      </Modal>
    </div>
  );
}
