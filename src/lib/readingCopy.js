import { useEffect, useState } from 'react';

// Shared helpers for the Reading "copy / paste / drag-drop from passage" tools.
// A small in-app clipboard keeps working on Android WebView even when the
// system clipboard API is unavailable, and is mirrored to the system clipboard
// when possible.

export const DRAG_MIME = 'application/x-ielts-answer';
const STORAGE_KEY = 'ielts.readingClipboard.v1';

export function cleanAnswerText(raw) {
  let s = String(raw ?? '')
    .replace(/\u00a0/g, ' ')
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!s) return '';
  // Selecting a word at the end of a sentence often grabs the full stop or
  // surrounding quotes/brackets. Strip those so the pasted answer is clean.
  s = s.replace(/^[\s"'“”‘’(\[]+/, '');
  let previous;
  do {
    previous = s;
    s = s.replace(/[\s"'“”‘’)\].,;:]+$/, '').trim();
  } while (s !== previous);
  return s;
}

function readStoredClipboard() {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.text === 'string' && parsed.text) return parsed;
    }
  } catch {
    // sessionStorage unavailable or malformed — start empty.
  }
  return null;
}

let clipboard = typeof window !== 'undefined' ? readStoredClipboard() : null;
const listeners = new Set();

function persist() {
  try {
    if (clipboard) window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(clipboard));
    else window.sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage limits — the in-memory clipboard still works.
  }
}

function emit() {
  listeners.forEach((listener) => listener(clipboard));
}

export function getReadingClipboard() {
  return clipboard;
}

export function useReadingClipboard() {
  const [value, setValue] = useState(clipboard);
  useEffect(() => {
    listeners.add(setValue);
    setValue(clipboard);
    return () => {
      listeners.delete(setValue);
    };
  }, []);
  return value;
}

export function rememberReadingText(raw) {
  const original = String(raw ?? '').replace(/\s+/g, ' ').trim();
  const text = cleanAnswerText(original);
  if (!text) return null;
  clipboard = { text, raw: original, at: Date.now() };
  persist();
  emit();
  return clipboard;
}

export function copyReadingText(raw) {
  const remembered = rememberReadingText(raw);
  if (!remembered) return null;
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(remembered.raw).catch(() => {});
    }
  } catch {
    // System clipboard is a bonus; the in-app clipboard still works.
  }
  return remembered;
}

export function clearReadingClipboard() {
  clipboard = null;
  persist();
  emit();
}

export function getAnswerInputInfo(el) {
  if (!(el instanceof HTMLInputElement) || el.disabled) return null;
  if (!el.classList.contains('gap-input') && !el.classList.contains('paper-gap')) return null;
  let q = NaN;
  if (el.id && el.id.startsWith('q-')) q = Number(el.id.slice(2));
  if (!Number.isFinite(q) && el.dataset?.q) q = Number(el.dataset.q);
  if (!Number.isFinite(q)) {
    const match = String(el.getAttribute('aria-label') || '').match(/question\s+(\d+)/i);
    if (match) q = Number(match[1]);
  }
  if (!Number.isFinite(q)) return null;
  return { el, q };
}

/**
 * Insert text into a gap answer input in a way that works for both React
 * controlled inputs (React Router/QuestionGroup/Papers) and the raw HTML
 * inputs injected by RichHtmlInputs.
 */
export function insertIntoAnswerInput(input, raw) {
  if (!(input instanceof HTMLInputElement) || input.disabled) return null;
  const text = cleanAnswerText(raw);
  if (!text) return null;
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
  if (typeof setter === 'function') setter.call(input, text);
  else input.value = text;
  input.dispatchEvent(new Event('input', { bubbles: true }));
  try {
    input.focus({ preventScroll: true });
    input.setSelectionRange(text.length, text.length);
  } catch {
    // Focus/selection is best-effort.
  }
  return text;
}

/**
 * Installs document-level drag/drop support:
 *  - dragging a selection from a `[data-copy-source="passage"]` container marks
 *    it as answer text;
 *  - dropping it on a gap answer input inserts the cleaned text.
 */
export function useReadingCopyTools() {
  useEffect(() => {
    if (typeof document === 'undefined') return undefined;

    const answerInputFrom = (target) => target?.closest?.('input.gap-input, input.paper-gap') || null;

    const onDragStart = (event) => {
      const selection = window.getSelection();
      if (!selection || selection.isCollapsed) return;
      const anchor = selection.anchorNode;
      const anchorEl = anchor?.nodeType === 1 ? anchor : anchor?.parentElement;
      if (!anchorEl?.closest?.('[data-copy-source="passage"]')) return;
      const raw = selection.toString();
      if (!raw.trim()) return;
      const remembered = rememberReadingText(raw);
      if (!remembered || !event.dataTransfer) return;
      event.dataTransfer.setData('text/plain', remembered.raw);
      event.dataTransfer.setData(DRAG_MIME, remembered.text);
      event.dataTransfer.effectAllowed = 'copy';
    };

    const onDragOver = (event) => {
      const input = answerInputFrom(event.target);
      if (!input || input.disabled) return;
      const types = Array.from(event.dataTransfer?.types || []);
      if (!types.includes('text/plain') && !types.includes(DRAG_MIME)) return;
      event.preventDefault();
      if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy';
      input.classList.add('drop-target');
    };

    const onDragLeave = (event) => {
      const input = answerInputFrom(event.target);
      if (input) input.classList.remove('drop-target');
    };

    const onDrop = (event) => {
      const input = answerInputFrom(event.target);
      if (!input || input.disabled) return;
      const raw = event.dataTransfer?.getData(DRAG_MIME) || event.dataTransfer?.getData('text/plain');
      if (!raw) return;
      event.preventDefault();
      input.classList.remove('drop-target');
      const inserted = insertIntoAnswerInput(input, raw);
      if (inserted) rememberReadingText(inserted);
    };

    const clearDropHighlights = () => {
      document.querySelectorAll('.drop-target').forEach((el) => el.classList.remove('drop-target'));
    };

    document.addEventListener('dragstart', onDragStart);
    document.addEventListener('dragover', onDragOver);
    document.addEventListener('dragleave', onDragLeave);
    document.addEventListener('drop', onDrop);
    document.addEventListener('dragend', clearDropHighlights);
    return () => {
      document.removeEventListener('dragstart', onDragStart);
      document.removeEventListener('dragover', onDragOver);
      document.removeEventListener('dragleave', onDragLeave);
      document.removeEventListener('drop', onDrop);
      document.removeEventListener('dragend', clearDropHighlights);
      clearDropHighlights();
    };
  }, []);
}
