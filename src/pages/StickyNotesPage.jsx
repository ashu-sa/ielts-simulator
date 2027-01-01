import React, { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowRight, FileText, Layers, PlayCircle, StickyNote } from 'lucide-react';
import { SectionIcon } from '../components/Icons.jsx';
import { CoverageNote, StickyNotesGrid } from '../components/StickyNotes.jsx';
import {
  EXAM_TIPS, TIPS_SECTION_ORDER, VIDEO_TIPS_SOURCE,
} from '../data/examTips.js';

function sectionNoteCount(section) {
  const overview = section.overview?.notes?.length || 0;
  return Object.values(section.parts || {}).reduce((sum, part) => sum + (part.notes?.length || 0), overview);
}

function isValidPart(section, partKey) {
  return partKey === 'overview' || partKey === 'all' || Boolean(section.parts?.[partKey]);
}

export default function StickyNotesPage() {
  const [params, setParams] = useSearchParams();
  const urlSection = params.get('section');
  const initialSection = urlSection && EXAM_TIPS[urlSection] ? urlSection : 'listening';
  const urlPart = params.get('part');
  const initialPart = isValidPart(EXAM_TIPS[initialSection], urlPart) ? urlPart : 'overview';

  const [sectionKey, setSectionKey] = useState(initialSection);
  const [partKey, setPartKey] = useState(initialPart);
  const topRef = useRef(null);
  const lastParamsRef = useRef(`${initialSection}:${initialPart}`);

  // Keep the page in sync when ?section= / ?part= change while already open
  // (e.g. following an intro link or using browser back/forward).
  useEffect(() => {
    const nextSection = urlSection && EXAM_TIPS[urlSection] ? urlSection : 'listening';
    const nextPart = isValidPart(EXAM_TIPS[nextSection], urlPart) ? urlPart : 'overview';
    const key = `${nextSection}:${nextPart}`;
    if (lastParamsRef.current === key) return;
    lastParamsRef.current = key;
    setSectionKey(nextSection);
    setPartKey(nextPart);
  }, [urlSection, urlPart]);

  const section = EXAM_TIPS[sectionKey];
  const partEntries = Object.entries(section.parts || {});
  const isAll = partKey === 'all';
  const activePart = partKey !== 'overview' && !isAll ? section.parts?.[partKey] || null : null;
  const overviewNotes = section.overview?.notes || [];
  const notes = activePart?.notes?.length ? activePart.notes : overviewNotes;
  const count = sectionNoteCount(section);

  const writeParams = (sec, part) => {
    const next = { section: sec };
    if (part && part !== 'overview') next.part = part;
    setParams(next, { replace: true });
  };

  const selectSection = (key) => {
    if (key === sectionKey) return;
    setSectionKey(key);
    setPartKey('overview');
    writeParams(key, 'overview');
  };

  const selectPart = (key) => {
    if (key === partKey) return;
    setPartKey(key);
    writeParams(sectionKey, key);
  };

  const heading = activePart
    ? `${activePart.label} — how to approach it`
    : isAll
      ? `${section.label} — every sticky note`
      : `${section.label} — exam essentials`;

  const subheading = activePart?.tagline || section.overview?.tagline || (isAll ? 'All overview and part-by-part sticky notes for this section.' : '');

  return (
    <div className="notes-page" ref={topRef}>
      <div className="page-heading notes-page-head">
        <div>
          <div className="eyebrow"><StickyNote size={14} /> Tips &amp; sticky notes · video + preparation guide</div>
          <h1>Sticky notes for every part.<br /><em>How to approach each one.</em></h1>
          <p>
            Distilled from <strong>{VIDEO_TIPS_SOURCE.channel}</strong>’s “{VIDEO_TIPS_SOURCE.title}” on YouTube <em>and</em>{' '}
            <strong>The Complete IELTS Preparation Guide</strong> PDF — every section, every part, plus vocabulary.
            The same relevant sticky notes appear on the start screen before any test or part.
          </p>
        </div>
      </div>

      <div className="flash-source-strip">
        <span><PlayCircle size={15} /> Video: {VIDEO_TIPS_SOURCE.channel} · {VIDEO_TIPS_SOURCE.title}</span>
        <a href={VIDEO_TIPS_SOURCE.url} target="_blank" rel="noreferrer">Watch on YouTube <ArrowRight size={13} /></a>
        <span><FileText size={15} /> PDF: The Complete IELTS Preparation Guide (237 slides)</span>
        <em>Every sticky note shows its source: video timestamp, guide slide number, or “Exam essential”. Writing Task 1 is not covered in either source and is clearly marked as standard exam essentials.</em>
      </div>

      <div className="flash-section-tabs" role="tablist" aria-label="Choose a skill section">
        {TIPS_SECTION_ORDER.map((key) => {
          const sec = EXAM_TIPS[key];
          const Icon = SectionIcon[key] || StickyNote;
          const active = key === sectionKey;
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={active}
              className={`flash-section-tab sec-${key} ${active ? 'active' : ''}`}
              onClick={() => selectSection(key)}
            >
              <Icon size={17} />
              <span>{sec.label}</span>
              <small>{sectionNoteCount(sec)} notes</small>
            </button>
          );
        })}
      </div>

      <div className="flash-part-bar">
        <div className="flash-part-tabs" role="tablist" aria-label={`${section.label} parts`}>
          <button
            type="button"
            role="tab"
            aria-selected={partKey === 'overview'}
            className={`flash-part-tab ${partKey === 'overview' ? 'active' : ''}`}
            onClick={() => selectPart('overview')}
          >
            Overview
          </button>
          {partEntries.map(([key, part]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={partKey === key}
              className={`flash-part-tab ${partKey === key ? 'active' : ''}`}
              onClick={() => selectPart(key)}
            >
              {part.label}
              <small>{part.notes.length}</small>
            </button>
          ))}
          <button
            type="button"
            role="tab"
            aria-selected={isAll}
            className={`flash-part-tab ${isAll ? 'active' : ''}`}
            onClick={() => selectPart('all')}
          >
            All notes
            <small>{count}</small>
          </button>
        </div>
        {subheading && <span className="flash-part-tagline">{subheading}</span>}
      </div>

      <section className="notes-board-section">
        <div className="flash-section-head">
          <div>
            <div className="eyebrow">{isAll ? 'All sticky notes' : activePart ? activePart.label : 'Exam essentials'}</div>
            <h2>{heading}</h2>
          </div>
          <span className="flash-count-pill"><Layers size={14} /> {isAll ? `${count} sticky notes` : `${notes.length} sticky notes`}</span>
        </div>

        {isAll ? (
          <div className="notes-all-groups">
            <section className="notes-group">
              <div className="notes-group-head">
                <div>
                  <div className="eyebrow">Overview</div>
                  <h3>{section.label} — exam essentials</h3>
                </div>
                <span className="flash-count-pill">{overviewNotes.length} notes</span>
              </div>
              <StickyNotesGrid notes={overviewNotes} />
            </section>
            {partEntries.map(([key, part]) => (
              <section className="notes-group" key={key}>
                <div className="notes-group-head">
                  <div>
                    <div className="eyebrow">{section.label}</div>
                    <h3>{part.label}{part.tagline ? ` — ${part.tagline}` : ''}</h3>
                  </div>
                  <span className="flash-count-pill">{part.notes.length} notes</span>
                </div>
                <CoverageNote coverage={part.coverage} label={part.label} />
                <StickyNotesGrid notes={part.notes} />
              </section>
            ))}
          </div>
        ) : (
          <>
            {activePart && <CoverageNote coverage={activePart.coverage} label={activePart.label} />}
            <StickyNotesGrid notes={notes} />
          </>
        )}
      </section>
    </div>
  );
}
