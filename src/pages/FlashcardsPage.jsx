import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowRight, Check, ChevronLeft, ChevronRight, CircleCheck, CircleX, FileText, Layers, List, PlayCircle,
  RefreshCw, RotateCw, Shuffle, StickyNote,
} from 'lucide-react';
import { SectionIcon } from '../components/Icons.jsx';
import { CoverageNote, StickyNotesGrid } from '../components/StickyNotes.jsx';
import {
  EXAM_TIPS, TIPS_SECTION_ORDER, VIDEO_TIPS_SOURCE,
} from '../data/examTips.js';

const PROGRESS_KEY = 'ielts19.flashcards.v1';

const KIND_LABEL = {
  strategy: 'Strategy',
  trap: 'Trap',
  timing: 'Timing',
  language: 'Language',
  structure: 'Structure',
  checklist: 'Checklist',
  mindset: 'Mindset',
};

const SOURCE_LABEL = {
  video: 'From the video',
  guide: 'Preparation Guide',
  applied: 'Applied video strategy',
  'exam-essentials': 'Exam essential',
  mixed: 'Video + guide',
};

function loadProgress() {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveProgress(map) {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(map));
  } catch {
    // Storage may be unavailable; progress is a nice-to-have.
  }
}

function shuffleWithSeed(list, seed) {
  const arr = [...list];
  let s = seed + 7;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function deckCount(section) {
  const overview = section.overview?.cards?.length || 0;
  return Object.values(section.parts || {}).reduce((sum, part) => sum + (part.cards?.length || 0), overview);
}

export default function FlashcardsPage() {
  const [params, setParams] = useSearchParams();
  const urlSection = params.get('section');
  const initialSection = urlSection && EXAM_TIPS[urlSection] ? urlSection : 'listening';
  const urlPart = params.get('part');
  const initialPart =
    urlPart && EXAM_TIPS[initialSection].parts?.[urlPart] ? urlPart : 'overview';

  const [sectionKey, setSectionKey] = useState(initialSection);
  const [partKey, setPartKey] = useState(initialPart);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [shuffled, setShuffled] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [progress, setProgress] = useState(loadProgress);
  const deckTopRef = useRef(null);
  const lastParamsRef = useRef(`${initialSection}:${initialPart}`);

  // Keep the page in sync when ?section= / ?part= change while already open
  // (e.g. following an "Open flashcards" link or using browser back/forward).
  useEffect(() => {
    const nextSection = urlSection && EXAM_TIPS[urlSection] ? urlSection : 'listening';
    const nextPart = urlPart && EXAM_TIPS[nextSection].parts?.[urlPart] ? urlPart : 'overview';
    const key = `${nextSection}:${nextPart}`;
    if (lastParamsRef.current === key) return;
    lastParamsRef.current = key;
    setSectionKey(nextSection);
    setPartKey(nextPart);
    setIndex(0);
    setFlipped(false);
    setShuffled(false);
    setShuffleSeed(0);
    setShowAll(false);
  }, [urlSection, urlPart]);

  const section = EXAM_TIPS[sectionKey];
  const partEntries = Object.entries(section.parts || {});
  const activePart = partKey !== 'overview' ? section.parts?.[partKey] || null : null;
  const notes = activePart?.notes?.length ? activePart.notes : section.overview?.notes || [];
  const rawCards = activePart?.cards?.length ? activePart.cards : section.overview?.cards || [];

  const cards = useMemo(() => {
    if (!shuffled) return rawCards;
    const next = shuffleWithSeed(rawCards, shuffleSeed);
    // Make sure pressing Shuffle always visibly changes the first card.
    if (next.length > 1 && next[0].id === rawCards[0].id) next.push(next.shift());
    return next;
  }, [rawCards, shuffled, shuffleSeed]);

  useEffect(() => {
    if (index >= cards.length) setIndex(0);
  }, [cards.length, index]);

  const resetDeck = () => {
    setIndex(0);
    setFlipped(false);
    setShuffled(false);
    setShuffleSeed(0);
    setShowAll(false);
  };

  // Keep the URL shareable/bookmarkable and remember the selected section.
  const writeParams = (sec, part) => {
    const next = { section: sec };
    if (part && part !== 'overview') next.part = part;
    setParams(next, { replace: true });
  };

  const selectSection = (key) => {
    if (key === sectionKey) return;
    setSectionKey(key);
    setPartKey('overview');
    resetDeck();
    writeParams(key, 'overview');
  };

  const selectPart = (key) => {
    if (key === partKey) return;
    setPartKey(key);
    resetDeck();
    writeParams(sectionKey, key);
  };

  const card = cards[index] || null;
  const status = card ? progress[card.id] : null;
  const knownCount = cards.filter((c) => progress[c.id] === 'known').length;
  const reviewCount = cards.filter((c) => progress[c.id] === 'review').length;
  const progressPct = cards.length ? Math.round((knownCount / cards.length) * 100) : 0;
  const selectedLabel = activePart?.label || `${section.label} essentials`;

  const goPrev = () => {
    setFlipped(false);
    setIndex((i) => (i - 1 + cards.length) % cards.length);
  };
  const goNext = () => {
    setFlipped(false);
    setIndex((i) => (i + 1) % cards.length);
  };
  const toggleShuffle = () => {
    const next = !shuffled;
    setShuffled(next);
    if (next) setShuffleSeed((s) => s + 1);
    setIndex(0);
    setFlipped(false);
  };
  const markCard = (newStatus) => {
    if (!card) return;
    setProgress((prev) => {
      const next = { ...prev };
      if (next[card.id] === newStatus) delete next[card.id];
      else next[card.id] = newStatus;
      saveProgress(next);
      return next;
    });
    if (index < cards.length - 1) {
      setIndex((i) => i + 1);
      setFlipped(false);
    }
  };
  const resetDeckProgress = () => {
    setProgress((prev) => {
      const next = { ...prev };
      cards.forEach((c) => { delete next[c.id]; });
      saveProgress(next);
      return next;
    });
  };

  // Keyboard navigation (← → to move, Space/Enter to flip).
  useEffect(() => {
    const onKey = (event) => {
      const el = event.target;
      if (el && (['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON', 'A'].includes(el.tagName) || el.isContentEditable)) return;
      if (!cards.length) return;
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        setFlipped(false);
        setIndex((i) => (i + 1) % cards.length);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setFlipped(false);
        setIndex((i) => (i - 1 + cards.length) % cards.length);
      } else if (event.key === ' ' || event.key === 'Enter') {
        event.preventDefault();
        setFlipped((f) => !f);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [cards.length]);

  return (
    <div className="flashcards-page">
      <div className="page-heading flash-page-head">
        <div>
          <div className="eyebrow"><StickyNote size={14} /> Tips &amp; flashcards · from the video</div>
          <h1>Sticky notes for every part.<br /><em>Flashcards to make them stick.</em></h1>
          <p>
            Distilled from <strong>{VIDEO_TIPS_SOURCE.channel}</strong>’s “{VIDEO_TIPS_SOURCE.title}” on YouTube <em>and</em> the
            {' '}<strong>The Complete IELTS Preparation Guide</strong> PDF — every section, every part, plus vocabulary.
            Review the sticky notes, flip through the flashcards, then find the same relevant notes waiting on the start screen before any test or part.
          </p>
        </div>
      </div>

      <div className="flash-source-strip">
        <span><PlayCircle size={15} /> Video: {VIDEO_TIPS_SOURCE.channel} · {VIDEO_TIPS_SOURCE.title}</span>
        <a href={VIDEO_TIPS_SOURCE.url} target="_blank" rel="noreferrer">Watch on YouTube <ArrowRight size={13} /></a>
        <span><FileText size={15} /> PDF: The Complete IELTS Preparation Guide (237 slides)</span>
        <em>Every card shows its source: video timestamp, guide slide number, or “Exam essentials”. Writing Task 1 is not covered in either source and is clearly marked as standard exam essentials.</em>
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
              <small>{deckCount(sec)} cards</small>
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
            </button>
          ))}
        </div>
        {(activePart?.tagline || section.overview?.tagline) && (
          <span className="flash-part-tagline">{activePart?.tagline || section.overview?.tagline}</span>
        )}
      </div>

      {activePart && <CoverageNote coverage={activePart.coverage} label={activePart.label} />}

      <section className="flash-notes-section">
        <div className="flash-section-head">
          <div>
            <div className="eyebrow">Sticky notes</div>
            <h2>{selectedLabel} — how to approach it</h2>
          </div>
          <span className="flash-count-pill"><Layers size={14} /> {notes.length} sticky notes</span>
        </div>
        <StickyNotesGrid notes={notes} />
      </section>

      <section className="panel flash-deck-panel" ref={deckTopRef}>
        <div className="panel-head flash-deck-head">
          <div>
            <div className="eyebrow">Flashcards</div>
            <h2>{selectedLabel} · {cards.length} cards</h2>
          </div>
          <div className="flash-deck-head-right">
            <span className="flash-deck-stat"><strong>{knownCount}</strong> got it</span>
            <span className="flash-deck-stat"><strong>{reviewCount}</strong> still learning</span>
            <span className="flash-deck-stat"><strong>{cards.length - knownCount - reviewCount}</strong> new</span>
          </div>
        </div>

        {card && (
          <>
            <div
              className={`flashcard-scene ${flipped ? 'flipped' : ''}`}
              onClick={() => setFlipped((f) => !f)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setFlipped((f) => !f);
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={`Flashcard ${index + 1} of ${cards.length}. ${flipped ? 'Answer shown' : 'Question shown'}. Activate to flip.`}
            >
              <div className="flashcard-inner">
                <div className="flashcard-face flashcard-front">
                  <div className="flashcard-top">
                    <span className="flash-kind">{KIND_LABEL[card.kind] || 'Flashcard'}</span>
                    <span className="flash-counter">{index + 1} / {cards.length}</span>
                  </div>
                  <div className="flashcard-q">{card.front}</div>
                  <div className="flashcard-hint"><RotateCw size={14} /> Tap or press Space to reveal the answer</div>
                </div>
                <div className="flashcard-face flashcard-back">
                  <div className="flashcard-top">
                    <span className="flash-kind">{KIND_LABEL[card.kind] || 'Answer'}</span>
                    <span className="flash-counter">{index + 1} / {cards.length}</span>
                  </div>
                  <div className="flashcard-a">{card.back}</div>
                  <div className="flashcard-meta">
                    {card.ref && <span><PlayCircle size={13} /> {card.ref}</span>}
                    {card.source && card.source !== 'video' && <span>{SOURCE_LABEL[card.source] || card.source}</span>}
                  </div>
                </div>
              </div>
            </div>

            <div className="flash-deck-controls">
              <button type="button" className="btn btn-outline btn-sm" onClick={goPrev}><ChevronLeft size={16} /> Previous</button>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => setFlipped((f) => !f)}>
                <RotateCw size={15} /> {flipped ? 'Show question' : 'Flip card'}
              </button>
              <button type="button" className="btn btn-outline btn-sm" onClick={goNext}>Next <ChevronRight size={16} /></button>
              <button type="button" className={`btn btn-outline btn-sm flash-shuffle-btn ${shuffled ? 'active' : ''}`} onClick={toggleShuffle}>
                <Shuffle size={15} /> {shuffled ? 'Shuffled' : 'Shuffle'}
              </button>
            </div>

            <div className="flash-mark-row">
              <button
                type="button"
                className={`flash-mark-btn learning ${status === 'review' ? 'active' : ''}`}
                onClick={() => markCard('review')}
              >
                <CircleX size={16} /> Still learning
              </button>
              <button
                type="button"
                className={`flash-mark-btn known ${status === 'known' ? 'active' : ''}`}
                onClick={() => markCard('known')}
              >
                <CircleCheck size={16} /> Got it
              </button>
              {status && (
                <span className="flash-status-note">
                  <Check size={13} /> Marked “{status === 'known' ? 'Got it' : 'Still learning'}” — tap again to undo
                </span>
              )}
            </div>

            <div className="flash-progress" aria-label={`${knownCount} of ${cards.length} cards marked as got it`}>
              <div className="flash-progress-fill" style={{ width: `${progressPct}%` }} />
            </div>
            <div className="flash-progress-caption">
              <span>{knownCount} of {cards.length} marked “Got it” ({progressPct}%)</span>
              {(knownCount > 0 || reviewCount > 0) && (
                <button type="button" className="flash-reset-link" onClick={resetDeckProgress}>
                  <RefreshCw size={12} /> Reset this deck’s progress
                </button>
              )}
            </div>
          </>
        )}

        <div className="flash-all-toggle-row">
          <button type="button" className="btn btn-outline btn-sm" onClick={() => setShowAll((v) => !v)}>
            <List size={15} /> {showAll ? 'Hide all cards' : `Show all ${rawCards.length} cards as a list`}
          </button>
          <span className="flash-keyboard-hint">Keyboard: ← → move · Space flips</span>
        </div>

        {showAll && (
          <div className="flash-all-list">
            {rawCards.map((c, i) => (
              <div className="flash-all-item" key={c.id}>
                <div className="flash-all-q"><span className="flash-all-num">{i + 1}</span>{c.front}</div>
                <div className="flash-all-a">{c.back}</div>
                <div className="flash-all-ref">
                  {KIND_LABEL[c.kind] || 'Flashcard'}
                  {c.ref ? ` · ▶ ${c.ref}` : ''}
                  {c.source && c.source !== 'video' ? ` · ${SOURCE_LABEL[c.source] || c.source}` : ''}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
