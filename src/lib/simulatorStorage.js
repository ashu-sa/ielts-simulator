// Separate persistence for the Speaking Simulator (YouTube playlist) section.
// Simulator attempts are intentionally NOT stored in the Cambridge book attempts
// list, so they never appear under any Cambridge part, mock or book Results.

import { deleteSpeakingAudio } from './speakingAudio.js';

const KEY = 'ielts19.speakingSimulator.v1';

function read() {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function write(list) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    // ignore storage errors
  }
}

export function getSimulatorAttempts() {
  return read().sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
}

export function getSimulatorAttempt(id) {
  return read().find((a) => a.id === id) || null;
}

export function saveSimulatorAttempt(attempt) {
  const saved = { ...attempt, simulator: true };
  const list = read();
  const next = [saved, ...list.filter((a) => a.id !== saved.id)].slice(0, 120);
  write(next);
  return saved;
}

export function updateSimulatorAttempt(id, patch) {
  if (!id) return null;
  const list = read();
  const idx = list.findIndex((a) => a.id === id);
  if (idx === -1) return null;
  const current = list[idx];
  const next = typeof patch === 'function' ? patch(current) : { ...current, ...patch };
  if (!next || typeof next !== 'object') return null;
  const saved = { ...next, id: current.id, simulator: true };
  list[idx] = saved;
  write(list);
  return saved;
}

export function deleteSimulatorAttempt(id) {
  if (!id) return false;
  const list = read();
  if (!list.some((a) => a.id === id)) return false;
  write(list.filter((a) => a.id !== id));
  deleteSpeakingAudio(id).catch(() => {});
  return true;
}
