import React, { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Clock3, Headphones, Play } from 'lucide-react';
import { SectionIcon } from '../components/Icons.jsx';
import { SECTION_META, SECTION_ORDER } from '../data/tests.js';
import { useBook } from '../context/BookContext.jsx';
import { getBestBySection, getMocks } from '../lib/storage.js';
import { useFullMockStart } from '../lib/useFullMockStart.js';
import FullMockStartModal from '../components/FullMockStartModal.jsx';
import { bandColor } from '../lib/format.js';
import { mockNextPath } from '../lib/mockFlow.js';

export default function TestsPage() {
  const navigate = useNavigate();
  const { book, info, meta: TEST_META, getTest } = useBook();
  const { prompt: fullMockPrompt, requestFullMock, closePrompt, skipDone, retakeAll } = useFullMockStart(book, getTest);
  const best = useMemo(() => getBestBySection(book), [book]);
  const mocks = useMemo(() => getMocks(book), [book]);

  const launchMock = (testId) => {
    requestFullMock(testId);
  };

  return (
    <div className="tests-page">
      <div className="page-heading">
        <div>
          <div className="eyebrow">Practice tests</div>
          <h1>Four authentic papers.<br /><em>Pick your moment.</em></h1>
          <p>Every test includes real timers and the official Listening and Reading answer keys from {info.edition}.</p>
        </div>
      </div>

      <div className="tests-list">
        {TEST_META.map((meta) => {
          const found = best[meta.id] || {};
          const active = mocks.find((m) => m.testId === meta.id && m.next !== 'complete') || null;
          const available = getTest(meta.id)?.availableSections || SECTION_ORDER;
          return (
            <article className="test-row-card" key={meta.id} style={{ '--card-accent': meta.accent }}>
              <div className="test-row-left">
                <div className="test-row-number">0{meta.id}</div>
                <div>
                  <div className="eyebrow">Test {meta.id} · Academic</div>
                  <h2>{meta.theme}</h2>
                  <p>{meta.blurb}</p>
                  <div className="topic-chips">
                    {meta.topics.map((t) => <span key={t}>{t}</span>)}
                  </div>
                </div>
              </div>

              <div className="test-row-right">
                <div className="test-row-mock">
                  <div>
                    <strong>{available.length === 4 ? 'Full mock test' : 'Listening + Reading mock'}</strong>
                    <span><Clock3 size={13} /> {available.length === 4 ? '4 sections · ≈ 2 h 45 min' : `${available.length} sections · ≈ 1 h 32 min`}</span>
                  </div>
                  {active ? (
                    <Link to={mockNextPath(active)} className="btn btn-accent btn-sm">
                      Continue · {SECTION_META[active.next].label} <ArrowRight size={15} />
                    </Link>
                  ) : (
                    <button type="button" className="btn btn-accent btn-sm" onClick={() => launchMock(meta.id)}>
                      <Play size={14} fill="currentColor" /> {available.length === 4 ? 'Start full mock' : 'Start mock'}
                    </button>
                  )}
                </div>
                <div className="test-row-skills">
                  {SECTION_ORDER.map((s) => {
                    const Icon = SectionIcon[s];
                    const a = found[s];
                    return (
                      available.includes(s) ? (
                        <Link to={`/test/${meta.id}`} key={s} className="test-row-skill">
                          <span className="trs-icon"><Icon size={18} /></span>
                          <div><strong>{SECTION_META[s].label}</strong><small>{SECTION_META[s].durationLabel}</small></div>
                          <span className="trs-band" style={{ color: a ? bandColor(a.band) : undefined }}>{a ? a.band.toFixed(1) : '—'}</span>
                        </Link>
                      ) : (
                        <div key={s} className="test-row-skill unavailable">
                          <span className="trs-icon"><Icon size={18} /></span>
                          <div><strong>{SECTION_META[s].label}</strong><small>Not in supplied book</small></div>
                          <span className="trs-band">–</span>
                        </div>
                      )
                    );
                  })}
                </div>
                <Link to={`/test/${meta.id}`} className="text-link">Open Test {meta.id} <ArrowRight size={15} /></Link>
              </div>
            </article>
          );
        })}
      </div>

      <FullMockStartModal prompt={fullMockPrompt} onClose={closePrompt} onSkipDone={skipDone} onRetakeAll={retakeAll} />
    </div>
  );
}
