import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, ArrowUpRight, CheckCircle2, Clock3, ExternalLink, Headphones, KeyRound, Mic, Play, Search,
  Settings, Sparkles, Trash2, TriangleAlert, Video,
} from 'lucide-react';
import Modal from '../components/Modal.jsx';
import {
  SPEAKING_SIMULATOR_PLAYLIST, SPEAKING_SIMULATOR_VIDEOS,
} from '../data/speakingSimulator.js';
import { getAiSettings, isAiConfigured } from '../lib/ai.js';
import { deleteSimulatorAttempt, getSimulatorAttempts } from '../lib/simulatorStorage.js';
import { formatDateTime } from '../lib/format.js';
import { bandColor } from '../lib/format.js';

function mmss(sec) {
  const s = Math.max(0, Math.round(Number(sec) || 0));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export default function SpeakingSimulatorPage() {
  const [query, setQuery] = useState('');
  const [sourceFilter, setSourceFilter] = useState('all');
  const [attempts, setAttempts] = useState(() => getSimulatorAttempts());
  const [deleteTarget, setDeleteTarget] = useState(null);
  const settings = getAiSettings();
  const aiReady = isAiConfigured(settings);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SPEAKING_SIMULATOR_VIDEOS.filter((v) => {
      if (sourceFilter === 'captions' && v.transcriptSource !== 'youtube-captions') return false;
      if (sourceFilter === 'ai' && v.transcriptSource !== 'whisper-base.en') return false;
      if (!q) return true;
      return `${v.title} ${v.number ?? ''} ${v.id}`.toLowerCase().includes(q);
    });
  }, [query, sourceFilter]);

  const captionCount = SPEAKING_SIMULATOR_VIDEOS.filter((v) => v.transcriptSource === 'youtube-captions').length;
  const aiTranscriptCount = SPEAKING_SIMULATOR_VIDEOS.filter((v) => v.transcriptSource === 'whisper-base.en').length;

  const confirmDelete = () => {
    if (!deleteTarget) return;
    deleteSimulatorAttempt(deleteTarget.id);
    setDeleteTarget(null);
    setAttempts(getSimulatorAttempts());
  };

  return (
    <div className="sim-page">
      <section className="sim-hero">
        <div className="sim-hero-copy">
          <div className="eyebrow"><Video size={14} /> Separate speaking section · not part of any Cambridge test or part mock</div>
          <h1>Speaking Simulator</h1>
          <p>Real IELTS Speaking examiner videos from <strong>Anfisa Vasilyeva’s “IELTS speaking simulator” playlist</strong>. Press start, answer aloud when the examiner pauses — your microphone records automatically whenever you speak. Then AI analyses <strong>both sides</strong> of the conversation (the examiner’s questions and your recorded answers) and grades your Speaking.</p>
          <div className="sim-hero-actions">
            <a href={SPEAKING_SIMULATOR_PLAYLIST.url} target="_blank" rel="noreferrer" className="btn btn-light btn-sm">
              <ExternalLink size={15} /> Open YouTube playlist
            </a>
            <Link to="/settings" className={`btn btn-sm ${aiReady ? 'btn-ghost-dark' : 'btn-accent'}`}>
              {aiReady ? <><Settings size={14} /> AI: {settings.model}</> : <><KeyRound size={14} /> Add OpenRouter key</>}
            </Link>
          </div>
          <div className="sim-hero-stats">
            <span><Video size={15} /> {SPEAKING_SIMULATOR_VIDEOS.length} examiner videos</span>
            <span><Mic size={15} /> Auto voice recording when you speak</span>
            <span><Sparkles size={15} /> AI grades both sides with OpenRouter</span>
          </div>
        </div>
        <div className="sim-hero-side">
          <div className="sim-step"><span>1</span><div><strong>Watch the examiner</strong><small>Play the video and listen to the questions. Live captions appear when available.</small></div></div>
          <div className="sim-step"><span>2</span><div><strong>Speak — recording starts itself</strong><small>Voice detection records each answer only while you are speaking; pauses are skipped.</small></div></div>
          <div className="sim-step"><span>3</span><div><strong>AI analyses both &amp; grades you</strong><small>Examiner transcript + your audio → IELTS criteria, strengths, improvements and question-by-question feedback.</small></div></div>
          <div className="sim-independence-note">
            <CheckCircle2 size={15} /> Simulator sessions live in this separate section only — they never appear under Cambridge parts, mocks, book Results or Dashboard skill bands.
          </div>
        </div>
      </section>

      {!aiReady && (
        <div className="ai-banner ai-disabled sim-ai-warning">
          <span className="ai-banner-icon"><KeyRound size={19} /></span>
          <div className="ai-banner-main">
            <strong>AI grading is not connected yet</strong>
            <span>Your voice recording still works, but the AI examiner needs an OpenRouter API key to analyse both speakings and give a band. Add it once in Settings — recordings stay on this device until grading.</span>
          </div>
          <Link to="/settings" className="btn btn-accent btn-sm">Open AI settings <ArrowRight size={14} /></Link>
        </div>
      )}

      <section className="sim-list-section">
        <div className="sim-list-head">
          <div>
            <div className="eyebrow">Playlist</div>
            <h2>Choose a speaking simulator</h2>
            <p className="sim-sub">Playlist order from “{SPEAKING_SIMULATOR_PLAYLIST.title}” · {SPEAKING_SIMULATOR_PLAYLIST.channel}. Four videos have official captions; the rest use an offline AI transcript of the examiner’s side.</p>
          </div>
          <div className="sim-filters">
            <div className="sim-search">
              <Search size={16} />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search simulator number or title…"
                aria-label="Search speaking simulator videos"
              />
            </div>
            <div className="sim-filter-chips" role="group" aria-label="Filter by transcript source">
              <button type="button" className={sourceFilter === 'all' ? 'active' : ''} onClick={() => setSourceFilter('all')}>All {SPEAKING_SIMULATOR_VIDEOS.length}</button>
              <button type="button" className={sourceFilter === 'captions' ? 'active' : ''} onClick={() => setSourceFilter('captions')}>Captions {captionCount}</button>
              <button type="button" className={sourceFilter === 'ai' ? 'active' : ''} onClick={() => setSourceFilter('ai')}>AI transcript {aiTranscriptCount}</button>
            </div>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state sim-empty"><h2>No simulator matches “{query}”</h2><p>Try a simulator number (for example “60” or “35”) or clear the search.</p></div>
        ) : (
          <div className="sim-grid">
            {filtered.map((v) => (
              <Link key={v.id} to={`/speaking-simulator/${v.id}`} className="sim-card">
                <span className="sim-card-num">{v.number != null ? String(v.number).padStart(2, '0') : '▶'}</span>
                <div className="sim-card-main">
                  <strong>{v.title}</strong>
                  <small><Clock3 size={12} /> {mmss(v.duration)} · {v.transcriptSource === 'youtube-captions' ? 'Official captions' : v.transcriptSource === 'whisper-base.en' ? 'AI-transcribed examiner' : 'No examiner transcript'}</small>
                </div>
                <span className="sim-card-play"><Play size={15} fill="currentColor" /> Start <ArrowRight size={14} /></span>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="sim-history-section">
        <div className="sim-list-head">
          <div>
            <div className="eyebrow">Your simulator sessions</div>
            <h2>Speaking Simulator results</h2>
            <p className="sim-sub">Kept separately from book results. Open a session to see the AI analysis of both the examiner and your answers, or retake the video.</p>
          </div>
        </div>
        {attempts.length === 0 ? (
          <div className="sim-history-empty">
            <Headphones size={20} />
            <div><strong>No simulator sessions yet</strong><span>Pick any video above, press Start, and answer aloud while the examiner pauses. Your first AI-graded session will appear here.</span></div>
          </div>
        ) : (
          <div className="sim-history-list">
            {attempts.map((a) => {
              const aiDone = a.ai?.status === 'done';
              const recs = a.speaking?.recordingsCount ?? 0;
              return (
                <div className="sim-history-row" key={a.id}>
                  <Link to={`/speaking-simulator/result/${a.id}`} className="sim-history-link">
                    <span className="sim-history-icon"><Mic size={18} /></span>
                    <div className="sim-history-main">
                      <strong>{a.videoTitle || a.videoId}</strong>
                      <small>{formatDateTime(a.date)} · {recs} recorded answer{recs === 1 ? '' : 's'} · {Math.round(a.speaking?.totalSpeechSec || 0)}s spoken · {aiDone ? `AI graded · ${a.ai.model}` : a.ai?.status === 'error' ? 'AI grade failed' : 'Not AI-graded yet'}</small>
                    </div>
                    <div className="sim-history-band" style={{ color: aiDone ? bandColor(a.band) : 'var(--muted)' }}>
                      {aiDone ? <><strong>{Number(a.band).toFixed(1)}</strong><small>band</small></> : <><TriangleAlert size={15} /><small>{a.ai?.status === 'error' ? 'retry' : 'pending'}</small></>}
                    </div>
                    <ArrowUpRight size={16} className="recent-arrow" />
                  </Link>
                  <button type="button" className="attempt-delete-btn" onClick={() => setDeleteTarget(a)} aria-label={`Delete simulator result: ${a.videoTitle}`} title="Delete result">
                    <Trash2 size={16} />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <Modal
        open={Boolean(deleteTarget)}
        title="Delete this simulator result?"
        onClose={() => setDeleteTarget(null)}
        footer={(
          <>
            <button type="button" className="btn btn-outline" onClick={() => setDeleteTarget(null)}>Cancel</button>
            <button type="button" className="btn btn-danger" onClick={confirmDelete}><Trash2 size={15} /> Delete result</button>
          </>
        )}
      >
        <p className="modal-lead">This permanently removes this Speaking Simulator session, its AI analysis and its recorded answers. Cambridge book results are not affected.</p>
        <div className="delete-result-summary">
          <strong>{deleteTarget?.videoTitle}</strong>
          <span>{deleteTarget ? formatDateTime(deleteTarget.date) : ''}{deleteTarget?.band != null ? ` · Band ${Number(deleteTarget.band).toFixed(1)}` : ''}</span>
        </div>
      </Modal>
    </div>
  );
}
