import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Info, StickyNote } from 'lucide-react';
import { getExamTips } from '../data/examTips.js';

const KIND_LABEL = {
  strategy: 'Strategy',
  trap: 'Trap',
  timing: 'Timing',
  language: 'Language',
  structure: 'Structure',
  checklist: 'Checklist',
  mindset: 'Mindset',
};

const SOURCE_BADGE = {
  guide: 'From the guide',
  applied: 'Applied from the video',
  'exam-essentials': 'Exam essential',
  mixed: 'Video + guide',
};

export function StickyNoteCard({ note, index = 0 }) {
  const kind = note.kind || 'strategy';
  const sourceBadge = SOURCE_BADGE[note.source];
  return (
    <article
      className={`sticky-note kind-${kind}`}
      style={{ '--i': index }}
    >
      <div className="sticky-top">
        <span className="sticky-kind">{KIND_LABEL[kind] || kind}</span>
        {sourceBadge && <span className="sticky-source">{sourceBadge}</span>}
      </div>
      <h4>{note.title}</h4>
      <p>{note.text}</p>
      {note.ref && (
        <div className="sticky-ref">
          <span className="sticky-play" aria-hidden="true">▶</span> {note.ref}
        </div>
      )}
    </article>
  );
}

export function StickyNotesGrid({ notes }) {
  return (
    <div className="sticky-board">
      {(notes || []).map((note, index) => (
        <StickyNoteCard key={note.id || `${note.title}-${index}`} note={note} index={index} />
      ))}
    </div>
  );
}

export function coverageMessage(coverage, label) {
  if (!coverage || coverage === 'video') return '';
  const name = label || 'this part';
  if (coverage === 'exam-essentials') {
    return `${name} is not covered in the source video or the preparation guide — these sticky notes are standard IELTS ${name} exam essentials.`;
  }
  if (coverage === 'applied') {
    return `These tips apply the source strategies specifically to ${name}.`;
  }
  if (coverage === 'guide') {
    return `These sticky notes come from “The Complete IELTS Preparation Guide” (PDF).`;
  }
  return `A mix of tips from the video, the preparation guide and exam-essentials items where marked.`;
}

export function CoverageNote({ coverage, label }) {
  const text = coverageMessage(coverage, label);
  if (!text) return null;
  return (
    <p className="tips-coverage-note">
      <Info size={14} />
      <span>{text}</span>
    </p>
  );
}

/**
 * Sticky notes shown on every exam / part intro screen.
 * - Part practice: sticky notes for that part only.
 * - Full section exam: exam essentials + a tab per part so nothing is missed.
 */
export default function IntroStickyNotes({ section, part = null }) {
  const data = getExamTips(section);
  const [tab, setTab] = useState('overview');

  useEffect(() => {
    setTab('overview');
  }, [section, part]);

  if (!data) return null;

  const partEntries = Object.entries(data.parts || {});
  const selectedKey = part != null ? String(part) : tab;
  const showingPart = selectedKey !== 'overview' ? data.parts?.[selectedKey] || null : null;
  const notes = showingPart?.notes?.length ? showingPart.notes : data.overview?.notes || [];
  const notesPart = part != null ? String(part) : showingPart ? selectedKey : null;
  const notesHref = `/notes?section=${section}${notesPart ? `&part=${notesPart}` : ''}`;
  const partLabel = showingPart?.label || (part != null ? `Part ${part}` : null);
  const heading = partLabel ? `${data.label} · ${partLabel}` : `${data.label} — exam essentials`;

  return (
    <section className="intro-tips" id="intro-tips" aria-label="Sticky notes before you start">
      <div className="intro-tips-head">
        <div>
          <div className="eyebrow"><StickyNote size={14} /> Sticky notes · quick tips before you start</div>
          <h2>{heading}</h2>
        </div>
        <Link to={notesHref} className="intro-tips-link">
          Open all sticky notes <ArrowRight size={15} />
        </Link>
      </div>

      {part == null && partEntries.length > 0 && (
        <div className="intro-tips-tabs" role="tablist" aria-label="Show sticky notes for">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'overview'}
            className={tab === 'overview' ? 'active' : ''}
            onClick={() => setTab('overview')}
          >
            Overview
          </button>
          {partEntries.map(([key, partData]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={tab === key}
              className={tab === key ? 'active' : ''}
              onClick={() => setTab(key)}
            >
              {partData.label}
            </button>
          ))}
        </div>
      )}

      {showingPart && <CoverageNote coverage={showingPart.coverage} label={partLabel} />}
      <StickyNotesGrid notes={notes} />
    </section>
  );
}
