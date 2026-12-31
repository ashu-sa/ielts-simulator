import React, { useEffect, useMemo, useRef } from 'react';
import { Check, Lock } from 'lucide-react';
import { getMultiSelected } from '../lib/scoring.js';

function GapInput({ q, value, onChange, locked, wide }) {
  const width = Math.max(wide ? 9 : 6, String(value || '').length + 1);
  return (
    <input
      id={`q-${q}`}
      className={`gap-input ${wide ? 'gap-wide' : ''}`}
      style={{ width: `${Math.min(26, width)}ch` }}
      value={value ?? ''}
      onChange={(e) => onChange(q, e.target.value)}
      disabled={locked}
      autoComplete="off"
      autoCorrect="off"
      autoCapitalize="off"
      spellCheck="false"
      aria-label={`Answer for question ${q}`}
      placeholder=""
    />
  );
}

function LetterSelect({ q, value, onChange, options, locked }) {
  return (
    <select
      id={`q-${q}`}
      className={`letter-select ${value ? 'has-value' : ''}`}
      value={value ?? ''}
      onChange={(e) => onChange(q, e.target.value)}
      disabled={locked}
      aria-label={`Select answer for question ${q}`}
    >
      <option value="">–</option>
      {options.map((o) => (
        <option key={o.key} value={o.key}>{o.key}</option>
      ))}
    </select>
  );
}

// Renders rich notes/tables/flowcharts and injects real inputs at `[[n]]`
// markers. The HTML skeleton is static; React syncs values into the injected
// controls and handles their bubbling input/change events.
function buildRichHtml(group) {
  return String(group.html).replace(/\[\[(\d+)(:select)?\]\]/g, (match, q, select) => {
    if (select && group.box?.options) {
      const opts = ['<option value="">–</option>', ...group.box.options.map((o) => `<option value="${o.key}">${o.key}</option>`)].join('');
      return `<select id="q-${q}" data-q="${q}" class="letter-select" aria-label="Select answer for question ${q}">${opts}</select>`;
    }
    const wide = group.kind === 'table' ? 'gap-wide' : '';
    return `<input id="q-${q}" data-q="${q}" class="gap-input ${wide}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" aria-label="Answer for question ${q}" />`;
  });
}

function RichHtmlInputs({ group, answers, onChange, locked }) {
  const ref = useRef(null);
  const html = useMemo(() => buildRichHtml(group), [group]);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    root.querySelectorAll('[data-q]').forEach((el) => {
      const q = Number(el.dataset.q);
      const val = answers[q] ?? '';
      if (el.value !== String(val)) el.value = val;
      el.disabled = locked;
      if (el.tagName === 'INPUT') {
        const min = group.kind === 'table' ? 9 : 6;
        el.style.width = `${Math.min(26, Math.max(min, String(val).length + 1))}ch`;
        el.classList.toggle('gap-wide', group.kind === 'table');
      }
      if (el.tagName === 'SELECT') el.classList.toggle('has-value', Boolean(val));
    });
  }, [answers, locked, group]);

  useEffect(() => {
    const root = ref.current;
    if (!root) return undefined;
    const handler = (e) => {
      const t = e.target;
      if (!locked && t?.dataset?.q && ['INPUT', 'SELECT'].includes(t.tagName)) {
        onChange(Number(t.dataset.q), t.value);
      }
    };
    root.addEventListener('input', handler);
    root.addEventListener('change', handler);
    return () => {
      root.removeEventListener('input', handler);
      root.removeEventListener('change', handler);
    };
  }, [locked, onChange]);

  return (
    <div
      ref={ref}
      className={`question-html ${group.kind === 'table' ? 'is-table' : ''}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

function OptionsBox({ box }) {
  if (!box || box.hide) return null;
  const isBlank = box.options.every((o) => !o.text);
  if (isBlank) return null;
  return (
    <div className="options-box">
      <div className="options-box-title">{box.title}</div>
      <ul>
        {box.options.map((o) => (
          <li key={o.key}><span className="opt-key">{o.key}</span><span>{o.text}</span></li>
        ))}
      </ul>
    </div>
  );
}

export default function QuestionGroup({ group, answers, onChange, onMultiChange, locked = false, compact = false }) {
  const { kind } = group;
  const boxOptions = group.box?.options || [];

  const header = (
    <div className="qgroup-head">
      <div className="qgroup-title-row">
        <span className="qgroup-title">{group.title}</span>
        {locked && <span className="lock-badge"><Lock size={12} /> Locked</span>}
      </div>
      {group.instructions?.map((line, i) => (
        <p key={i} className={`qgroup-instruction ${i === 0 ? 'lead' : ''}`}>{line}</p>
      ))}
    </div>
  );

  if (kind === 'notes' || kind === 'table') {
    return (
      <section className="qgroup" data-group={group.id}>
        {header}
        {group.box && <OptionsBox box={group.box} />}
        <RichHtmlInputs group={group} answers={answers} onChange={onChange} locked={locked} />
      </section>
    );
  }

  if (kind === 'multi') {
    const selected = getMultiSelected(answers, group);
    const need = group.to - group.from + 1;
    return (
      <section className="qgroup" data-group={group.id}>
        {header}
        <div className="multi-card" id={`q-${group.from}`}>
          <div className="multi-top">
            <p className="multi-prompt">{group.prompt}</p>
            <span className={`multi-count ${selected.length === need ? 'complete' : ''}`}>{selected.length} of {need} selected</span>
          </div>
          <div className="option-list multi-options">
            {group.options.map((o) => {
              const active = selected.includes(o.key);
              const disabled = locked || (!active && selected.length >= need);
              return (
                <button
                  type="button"
                  key={o.key}
                  className={`option-row ${active ? 'selected' : ''}`}
                  disabled={disabled}
                  onClick={() => {
                    const next = active ? selected.filter((l) => l !== o.key) : [...selected, o.key];
                    onMultiChange(group, next);
                  }}
                  aria-pressed={active}
                >
                  <span className="opt-letter">{active ? <Check size={16} strokeWidth={3} /> : o.key}</span>
                  <span className="opt-text">{o.text}</span>
                </button>
              );
            })}
          </div>
          <div className="multi-qnums">
            {Array.from({ length: need }, (_, i) => group.from + i).map((q, i) => (
              <span key={q} className={`qnum-dot ${selected[i] ? 'filled' : ''}`}>{q}</span>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (kind === 'matching') {
    return (
      <section className="qgroup" data-group={group.id}>
        {header}
        {group.image && (
          <figure className="exam-figure">
            <img src={group.image} alt={group.imageAlt || 'Question figure'} loading="lazy" />
          </figure>
        )}
        {!group.hideBox && group.box && <OptionsBox box={group.box} />}
        {group.flow ? (
          <RichHtmlInputs group={group} answers={answers} onChange={onChange} locked={locked} />
        ) : (
          <div className="match-list">
            {group.items.map((item) => (
              <div className="match-row" key={item.q}>
                <span className="qnum">{item.q}</span>
                <span className="match-text">{item.text}</span>
                <LetterSelect q={item.q} value={answers[item.q]} onChange={onChange} options={boxOptions} locked={locked} />
              </div>
            ))}
          </div>
        )}
      </section>
    );
  }

  if (kind === 'single') {
    return (
      <section className="qgroup" data-group={group.id}>
        {header}
        {group.blockTitle && <h3 className="block-title">{group.blockTitle}</h3>}
        <div className="mcq-list">
          {group.items.map((item) => (
            <div className="mcq-card" id={`q-${item.q}`} key={item.q}>
              <div className="mcq-stem"><span className="qnum">{item.q}</span><span>{item.text}</span></div>
              <div className="option-list">
                {item.options.map((o) => {
                  const active = String(answers[item.q] || '').toUpperCase() === o.key;
                  return (
                    <button
                      type="button"
                      key={o.key}
                      className={`option-row ${active ? 'selected' : ''}`}
                      disabled={locked}
                      onClick={() => onChange(item.q, active ? '' : o.key)}
                      aria-pressed={active}
                    >
                      <span className="opt-letter">{o.key}</span>
                      <span className="opt-text">{o.text}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (kind === 'tfng' || kind === 'ynng') {
    return (
      <section className="qgroup" data-group={group.id}>
        {header}
        <div className="tf-legend">
          {group.options.map((o) => (
            <div key={o.key}><strong>{o.key}</strong><span>{o.text}</span></div>
          ))}
        </div>
        <div className="tf-list">
          {group.items.map((item) => (
            <div className="tf-row" id={`q-${item.q}`} key={item.q}>
              <div className="tf-statement"><span className="qnum">{item.q}</span><span>{item.text}</span></div>
              <div className="tf-pills" role="group" aria-label={`Answer for question ${item.q}`}>
                {group.options.map((o) => {
                  const active = String(answers[item.q] || '').toUpperCase() === o.key;
                  return (
                    <button
                      type="button"
                      key={o.key}
                      className={`tf-pill ${active ? 'selected' : ''}`}
                      disabled={locked}
                      onClick={() => onChange(item.q, active ? '' : o.key)}
                      aria-pressed={active}
                    >
                      {o.key}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return null;
}
