import React from 'react';
import { CheckCircle2, Clock3, Play, SkipForward } from 'lucide-react';
import Modal from './Modal.jsx';
import { SectionIcon } from './Icons.jsx';
import { SECTION_META, SECTION_ORDER } from '../data/tests.js';
import { bandColor, formatDateTime } from '../lib/format.js';

/**
 * Shown when starting a full mock for a test where some (or all) chapters/
 * sections have already been completed before. Lets the candidate skip the
 * completed sections and continue with the next chapter, view a combined mock
 * report (if everything is already done), or retake the full mock from scratch.
 */
export default function FullMockStartModal({ prompt, onClose, onSkipDone, onRetakeAll }) {
  if (!prompt) return null;
  const { testId, available, previous, remaining, allDone } = prompt;
  const doneSections = SECTION_ORDER.filter((s) => previous[s]);
  const todoSections = SECTION_ORDER.filter((s) => remaining.includes(s));
  const next = todoSections[0];
  const nextLabel = next ? SECTION_META[next].label : '';
  const doneCount = doneSections.length;

  return (
    <Modal
      open
      title={allDone ? `Test ${testId} — all sections already completed` : `Test ${testId} — ${doneCount} section${doneCount === 1 ? '' : 's'} already completed`}
      onClose={onClose}
      footer={(
        <>
          <button type="button" className="btn btn-outline" onClick={onClose}>Cancel</button>
          <button type="button" className="btn btn-outline" onClick={onRetakeAll}>
            <Play size={14} fill="currentColor" /> Retake full mock
          </button>
          <button type="button" className="btn btn-accent" onClick={onSkipDone}>
            {allDone ? <><CheckCircle2 size={15} /> View combined report</> : <><SkipForward size={15} /> Skip done &amp; continue: {nextLabel}</>}
          </button>
        </>
      )}
    >
      <p className="modal-lead">
        You have already completed {doneCount} of {available.length} section{doneCount === 1 ? '' : 's'} of Test {testId} before.
        {allDone
          ? ' All available sections are already complete — you can view a combined mock report from these results, or start a fresh full mock and retake everything.'
          : ` Skip the completed section${doneCount === 1 ? '' : 's'} and continue with ${todoSections.map((s) => SECTION_META[s].label).join(' → ')}, or retake the full mock from scratch.`}
      </p>

      <div className="full-mock-done-list">
        {doneSections.map((s) => {
          const a = previous[s];
          const Icon = SectionIcon[s];
          return (
            <div className="full-mock-done-row done" key={s}>
              <span className={`recent-icon sec-${s}`}><Icon size={17} /></span>
              <div className="full-mock-done-main">
                <strong>{SECTION_META[s].label}</strong>
                <small><CheckCircle2 size={12} /> Done previously · {formatDateTime(a.date)}</small>
              </div>
              <span className="full-mock-done-band" style={{ color: bandColor(a.band) }}>{Number(a.band).toFixed(1)}</span>
            </div>
          );
        })}
        {todoSections.map((s) => {
          const Icon = SectionIcon[s];
          return (
            <div className="full-mock-done-row todo" key={s}>
              <span className={`recent-icon sec-${s}`}><Icon size={17} /></span>
              <div className="full-mock-done-main">
                <strong>{SECTION_META[s].label}</strong>
                <small><Clock3 size={12} /> {s === next ? 'Next chapter' : 'Will follow'} · {SECTION_META[s].durationLabel}</small>
              </div>
              <span className="full-mock-done-band todo">To do</span>
            </div>
          );
        })}
      </div>

      <p className="modal-warn">
        {allDone
          ? '“View combined report” includes the completed results above. “Retake full mock” starts again from the first section.'
          : 'Skipped sections keep their existing results and are included in the final mock report — you only sit the remaining section(s). A mock-only sticky-note break comes before the next section.'}
      </p>
    </Modal>
  );
}
