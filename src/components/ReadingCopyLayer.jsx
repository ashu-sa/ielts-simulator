import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ClipboardPaste, Copy, X } from 'lucide-react';
import {
  clearReadingClipboard,
  copyReadingText,
  getAnswerInputInfo,
  insertIntoAnswerInput,
  useReadingClipboard,
  useReadingCopyTools,
} from '../lib/readingCopy.js';

function shorten(text, max = 26) {
  const t = String(text || '').replace(/\s+/g, ' ').trim();
  return t.length > max ? `${t.slice(0, max - 1)}…` : t;
}

/**
 * Reading copy/paste/drag-drop layer. Mount once per Reading exam screen.
 *
 *  - Selecting text inside any [data-copy-source="passage"] container shows a
 *    floating Copy toolbar.
 *  - Copy stores the cleaned text in an in-app clipboard (and the system
 *    clipboard where available).
 *  - Focusing a gap answer input shows a "Paste → Qn" pill that inserts the
 *    copied word/phrase in one tap — designed for tablets.
 *  - On desktop/pointer devices, the selected passage text can also be dragged
 *    straight onto a gap input and dropped.
 */
export default function ReadingCopyLayer() {
  useReadingCopyTools();
  const clip = useReadingClipboard();
  const [selection, setSelection] = useState(null);
  const [target, setTarget] = useState(null);
  const [notice, setNotice] = useState('');
  const noticeTimerRef = useRef(null);
  const toolbarPressRef = useRef(0);
  const selectionTextRef = useRef('');

  const showNotice = useCallback((message) => {
    setNotice(message);
    if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
    noticeTimerRef.current = window.setTimeout(() => setNotice(''), 2600);
  }, []);

  useEffect(() => () => {
    if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
  }, []);

  // Track text selections made inside the passage.
  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    let frame = 0;
    const hide = () => setSelection(null);

    const update = () => {
      frame = 0;
      // Ignore the selection collapsing while the user taps the toolbar itself.
      if (Date.now() - toolbarPressRef.current < 600) return;
      const sel = window.getSelection();
      if (!sel || sel.rangeCount === 0 || sel.isCollapsed) {
        setSelection(null);
        return;
      }
      const text = sel.toString().replace(/\s+/g, ' ').trim();
      if (!text) {
        setSelection(null);
        return;
      }
      const range = sel.getRangeAt(0);
      const common = range.commonAncestorContainer;
      const commonEl = common?.nodeType === 1 ? common : common?.parentElement;
      if (!commonEl?.closest?.('[data-copy-source="passage"]')) {
        setSelection(null);
        return;
      }
      const rects = Array.from(range.getClientRects()).filter((r) => r.width > 0 && r.height > 0);
      const rect = rects.length ? rects[rects.length - 1] : range.getBoundingClientRect();
      if (!rect || (rect.width === 0 && rect.height === 0)) {
        setSelection(null);
        return;
      }
      const toolbarWidth = Math.min(310, window.innerWidth - 16);
      const left = Math.max(8, Math.min(rect.left, window.innerWidth - toolbarWidth - 8));
      const placeAbove = rect.top > 78;
      const top = placeAbove ? rect.top - 54 : Math.min(window.innerHeight - 64, rect.bottom + 10);
      selectionTextRef.current = text;
      setSelection({ text, top: Math.max(8, top), left });
    };

    const schedule = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    document.addEventListener('selectionchange', schedule);
    document.addEventListener('mouseup', schedule);
    document.addEventListener('touchend', schedule);
    document.addEventListener('keyup', schedule);
    window.addEventListener('scroll', hide, true);
    window.addEventListener('resize', hide);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      document.removeEventListener('selectionchange', schedule);
      document.removeEventListener('mouseup', schedule);
      document.removeEventListener('touchend', schedule);
      document.removeEventListener('keyup', schedule);
      window.removeEventListener('scroll', hide, true);
      window.removeEventListener('resize', hide);
    };
  }, []);

  // Remember the last focused gap-answer input so the paste pill can target it
  // even after the tap moves focus to the pill button.
  useEffect(() => {
    const onFocus = (event) => {
      const info = getAnswerInputInfo(event.target);
      if (info) setTarget(info);
    };
    document.addEventListener('focusin', onFocus);
    return () => document.removeEventListener('focusin', onFocus);
  }, []);

  const handleCopy = () => {
    const text = selection?.text || selectionTextRef.current;
    if (!text) return;
    copyReadingText(text);
    try {
      window.getSelection()?.removeAllRanges();
    } catch {
      // Ignore selection cleanup failures.
    }
    selectionTextRef.current = '';
    setSelection(null);
    showNotice(`Copied “${shorten(text, 28)}” — tap an answer box, then Paste`);
  };

  const targetAlive = Boolean(target?.el?.isConnected && !target.el.disabled);

  const handlePaste = () => {
    if (!clip?.text || !targetAlive) return;
    const inserted = insertIntoAnswerInput(target.el, clip.text);
    if (inserted) showNotice(`Pasted into question ${target.q}`);
  };

  return (
    <>
      {selection && (
        <div
          className="passage-copy-toolbar"
          style={{ top: selection.top, left: selection.left }}
          role="toolbar"
          aria-label="Copy passage text"
          onPointerDown={() => { toolbarPressRef.current = Date.now(); }}
          onMouseDown={(e) => e.preventDefault()}
        >
          <span className="pct-preview">{shorten(selection.text, 26)}</span>
          <button type="button" className="pct-copy" onClick={handleCopy}>
            <Copy size={14} /> Copy
          </button>
          <span className="pct-hint">or drag into a blank</span>
        </div>
      )}

      {clip?.text && targetAlive && (
        <div className="reading-paste-pill" role="status">
          <ClipboardPaste size={17} />
          <span className="rpp-text">“{shorten(clip.text, 22)}”</span>
          <button type="button" className="rpp-btn" onClick={handlePaste}>
            Paste → Q{target.q}
          </button>
          <button
            type="button"
            className="rpp-close"
            aria-label="Clear copied text"
            onClick={() => clearReadingClipboard()}
          >
            <X size={15} />
          </button>
        </div>
      )}

      {notice && (
        <div className="reading-copy-notice" role="status" aria-live="polite">
          {notice}
        </div>
      )}
    </>
  );
}
