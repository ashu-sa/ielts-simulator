import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft, ArrowRight, Clock3, ExternalLink, Headphones, KeyRound, Loader2, Mic, MicOff, Play, RotateCcw,
  Settings, Sparkles, TriangleAlert, Video, Volume2,
} from 'lucide-react';
import Modal from '../components/Modal.jsx';
import { SPEAKING_SIMULATOR_PLAYLIST, SPEAKING_SIMULATOR_VIDEOS, getSimulatorVideo } from '../data/speakingSimulator.js';
import { isAiConfigured } from '../lib/ai.js';
import { SpeechVadRecorder } from '../lib/speechVad.js';
import { makeId } from '../lib/storage.js';
import { saveSimulatorAttempt } from '../lib/simulatorStorage.js';
import { saveSpeakingAudio } from '../lib/speakingAudio.js';
import { formatClock } from '../lib/format.js';

let ytApiPromise = null;
function loadYouTubeApi() {
  if (typeof window !== 'undefined' && window.YT && window.YT.Player) return Promise.resolve(window.YT);
  if (ytApiPromise) return ytApiPromise;
  ytApiPromise = new Promise((resolve, reject) => {
    let settled = false;
    const finish = (fn, arg) => { if (!settled) { settled = true; fn(arg); } };
    const timer = setTimeout(() => finish(reject, new Error('YouTube player timed out. Check your internet connection.')), 15000);
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      clearTimeout(timer);
      try { prev?.(); } catch { /* ignore */ }
      if (window.YT && window.YT.Player) finish(resolve, window.YT);
      else finish(reject, new Error('YouTube player API did not initialise.'));
    };
    if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
      const s = document.createElement('script');
      s.src = 'https://www.youtube.com/iframe_api';
      s.async = true;
      s.onerror = () => { clearTimeout(timer); finish(reject, new Error('Could not load the YouTube player. Check your internet connection.')); };
      document.head.appendChild(s);
    }
  });
  return ytApiPromise;
}

function mmss(sec) {
  const s = Math.max(0, Math.round(Number(sec) || 0));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export default function SpeakingSimulatorSessionPage() {
  const { videoId } = useParams();
  const navigate = useNavigate();
  const video = useMemo(() => getSimulatorVideo(videoId), [videoId]);
  const playlistIndex = useMemo(() => SPEAKING_SIMULATOR_VIDEOS.findIndex((v) => v.id === videoId), [videoId]);
  const [phase, setPhase] = useState('intro');
  const [micError, setMicError] = useState('');
  const [playerError, setPlayerError] = useState('');
  const [playerReady, setPlayerReady] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [level, setLevel] = useState(0);
  const [segments, setSegments] = useState([]);
  const [videoTime, setVideoTime] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [saving, setSaving] = useState(false);
  const [emptyOpen, setEmptyOpen] = useState(false);

  const playerRef = useRef(null);
  const recorderRef = useRef(null);
  const segmentsRef = useRef([]);
  const urlsRef = useRef([]);
  const timeRef = useRef(0);
  const startRef = useRef(0);
  const finishingRef = useRef(false);
  const finishRef = useRef(() => {});
  const settings = { aiReady: isAiConfigured() };

  if (!video) {
    return (
      <div className="empty-state">
        <div className="empty-icon"><Video size={26} /></div>
        <h2>Simulator video not found</h2>
        <p>This video is not part of the supplied Speaking Simulator playlist data.</p>
        <Link to="/speaking-simulator" className="btn btn-primary">Back to Speaking Simulator</Link>
      </div>
    );
  }

  const finishSession = useCallback(async () => {
    if (finishingRef.current || saving) return;
    const rec = recorderRef.current;
    const segs = rec ? rec.stop() : segmentsRef.current.slice();
    recorderRef.current = null;
    try { playerRef.current?.pauseVideo?.(); } catch { /* ignore */ }
    setSpeaking(false);
    setLevel(0);
    if (!segs.length) {
      setEmptyOpen(true);
      return;
    }
    finishingRef.current = true;
    setSaving(true);
    try {
      const aiOn = isAiConfigured();
      const totalSpeechSec = segs.reduce((sum, s) => sum + (Number(s.seconds) || 0), 0);
      const durationSec = Math.max(1, Math.round(timeRef.current || Math.floor((Date.now() - startRef.current) / 1000)));
      const attempt = {
        id: makeId('sim'),
        simulator: true,
        section: 'speaking',
        videoId: video.id,
        videoTitle: video.title,
        videoNumber: video.number ?? null,
        playlistIndex,
        videoUrl: video.url,
        date: new Date().toISOString(),
        durationSec,
        videoDurationSec: video.duration,
        examinerTranscript: video.transcript || '',
        examinerSegments: video.segments || [],
        transcriptSource: video.transcriptSource || 'none',
        speaking: {
          recordingsCount: segs.length,
          totalSpeechSec: Math.round(totalSpeechSec),
          recordings: segs.map((s) => ({
            id: s.id, index: s.index, label: s.label, seconds: s.seconds, startSec: s.startSec, endSec: s.endSec, size: s.size,
          })),
        },
        band: null,
        ai: null,
        aiRequested: Boolean(aiOn),
      };
      saveSimulatorAttempt(attempt);
      await saveSpeakingAudio(attempt.id, segs);
      navigate(`/speaking-simulator/result/${attempt.id}`, { replace: true });
    } catch (err) {
      finishingRef.current = false;
      setSaving(false);
      setMicError(err?.message || 'Could not save this simulator session.');
    }
  }, [video, playlistIndex, navigate, saving]);
  finishRef.current = finishSession;

  const startSession = async () => {
    setMicError('');
    setPlayerError('');
    setPlayerReady(false);
    setSaving(false);
    setEmptyOpen(false);
    finishingRef.current = false;
    segmentsRef.current = [];
    setSegments([]);
    setVideoTime(0);
    setElapsed(0);
    timeRef.current = 0;
    const recorder = new SpeechVadRecorder({
      getTime: () => {
        const p = playerRef.current;
        const t = p && typeof p.getCurrentTime === 'function' ? p.getCurrentTime() : null;
        return typeof t === 'number' && Number.isFinite(t) ? t : Math.max(0, (Date.now() - startRef.current) / 1000);
      },
      onLevel: (rms) => setLevel(rms),
      onStateChange: (sp) => setSpeaking(sp),
      onSegment: (seg) => {
        const url = URL.createObjectURL(seg.blob);
        urlsRef.current.push(url);
        const item = { ...seg, url };
        segmentsRef.current = [...segmentsRef.current, item];
        setSegments(segmentsRef.current);
      },
      onError: (msg) => setMicError(msg || 'Microphone processing error.'),
    });
    try {
      await recorder.start();
    } catch (err) {
      setMicError(err?.message || 'Could not start the microphone.');
      return;
    }
    recorderRef.current = recorder;
    startRef.current = Date.now();
    setPhase('session');
  };

  const resetSession = () => {
    finishingRef.current = false;
    setSaving(false);
    setEmptyOpen(false);
    try { playerRef.current?.destroy?.(); } catch { /* ignore */ }
    playerRef.current = null;
    urlsRef.current.forEach((u) => { try { URL.revokeObjectURL(u); } catch { /* ignore */ } });
    urlsRef.current = [];
    segmentsRef.current = [];
    setSegments([]);
    setSpeaking(false);
    setLevel(0);
    setPlayerReady(false);
    setPlayerError('');
    setMicError('');
    setVideoTime(0);
    setElapsed(0);
    setPhase('intro');
  };

  // YouTube IFrame player lifecycle (created after Start so autoplay is allowed).
  useEffect(() => {
    if (phase !== 'session') return undefined;
    let cancelled = false;
    let timer = null;
    setPlayerReady(false);
    setPlayerError('');
    loadYouTubeApi()
      .then((YT) => {
        if (cancelled) return;
        try {
          playerRef.current = new YT.Player('sim-yt-player', {
            videoId: video.id,
            playerVars: {
              autoplay: 1,
              controls: 1,
              rel: 0,
              modestbranding: 1,
              playsinline: 1,
              ...(/^https?:/i.test(window.location.origin) ? { origin: window.location.origin } : {}),
            },
            events: {
              onReady: (e) => {
                if (cancelled) return;
                setPlayerReady(true);
                try { e.target.playVideo(); } catch { /* ignore */ }
              },
              onStateChange: (e) => {
                if (cancelled) return;
                if (e.data === 0) {
                  try { finishRef.current?.(); } catch { /* ignore */ }
                }
              },
              onError: () => {
                if (!cancelled) setPlayerError('This YouTube video could not be embedded or played. Check your internet connection, or open it directly on YouTube.');
              },
            },
          });
        } catch (err) {
          setPlayerError(err?.message || 'Could not start the YouTube player.');
        }
      })
      .catch((err) => { if (!cancelled) setPlayerError(err?.message || 'Could not load the YouTube player.'); });
    timer = setInterval(() => {
      const p = playerRef.current;
      const t = p && typeof p.getCurrentTime === 'function' ? p.getCurrentTime() : null;
      if (typeof t === 'number' && Number.isFinite(t)) {
        timeRef.current = t;
        setVideoTime(t);
      }
      setElapsed(Math.floor((Date.now() - startRef.current) / 1000));
    }, 400);
    return () => {
      cancelled = true;
      if (timer) clearInterval(timer);
      try { playerRef.current?.destroy?.(); } catch { /* ignore */ }
      playerRef.current = null;
    };
  }, [phase, video]);

  // Clean up microphone, player and object URLs on unmount.
  useEffect(() => () => {
    try { recorderRef.current?.stop(); } catch { /* ignore */ }
    urlsRef.current.forEach((u) => { try { URL.revokeObjectURL(u); } catch { /* ignore */ } });
  }, []);

  useEffect(() => {
    if (phase !== 'session' || saving) return undefined;
    const handler = (e) => { e.preventDefault(); e.returnValue = ''; };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, [phase, saving]);

  const leaveSession = () => {
    if (phase === 'session' && !saving) {
      try {
        if (!window.confirm('Leave the Speaking Simulator? Your current recording will be discarded.')) return;
      } catch { /* ignore */ }
    }
    navigate('/speaking-simulator');
  };

  const liveSegments = video.segments || [];
  const activeLineIdx = useMemo(() => {
    if (!liveSegments.length) return -1;
    let idx = -1;
    for (let i = 0; i < liveSegments.length; i += 1) {
      if (liveSegments[i].t <= videoTime + 0.5) idx = i;
      else break;
    }
    return idx;
  }, [liveSegments, videoTime]);
  const liveLines = activeLineIdx >= 0
    ? liveSegments.slice(Math.max(0, activeLineIdx - 2), activeLineIdx + 1)
    : liveSegments.slice(0, 3);
  const totalSpeechSec = segments.reduce((sum, s) => sum + (Number(s.seconds) || 0), 0);

  if (phase === 'intro') {
    return (
      <div className="sim-session-page">
        <div className="result-topline">
          <Link to="/speaking-simulator" className="back-link"><ArrowLeft size={15} /> Back to Speaking Simulator</Link>
          <div className="result-topline-actions">
            <span className="result-section-chip"><Video size={14} /> Speaking Simulator · separate section</span>
          </div>
        </div>
        <section className="sim-intro-hero">
          <div className="sim-intro-copy">
            <div className="eyebrow">IELTS speaking simulator · {video.transcriptSource === 'youtube-captions' ? 'official captions' : 'AI-transcribed examiner'} · {mmss(video.duration)}</div>
            <h1>{video.title}</h1>
            <p>Play the examiner’s video and answer aloud exactly as you would in the real Speaking test. Your microphone listens continuously but <strong>records only when you speak</strong> — pauses while the examiner talks or while you think are skipped automatically.</p>
            <div className="sim-intro-steps">
              <div><span>1</span><strong>Start simulator</strong><small>Allow microphone access. The YouTube video starts automatically.</small></div>
              <div><span>2</span><strong>Speak when the examiner pauses</strong><small>Each spoken answer is recorded as a separate clip with a timestamp.</small></div>
              <div><span>3</span><strong>Finish &amp; get AI analysis</strong><small>AI reads the examiner transcript, listens to your answers, analyses both sides and grades your Speaking.</small></div>
            </div>
            {micError && <div className="sim-inline-error" role="alert"><MicOff size={16} /> {micError}</div>}
            {!settings.aiReady && (
              <div className="ai-banner ai-disabled sim-intro-ai-off">
                <span className="ai-banner-icon"><KeyRound size={19} /></span>
                <div className="ai-banner-main">
                  <strong>AI grading is off</strong>
                  <span>You can still record your speaking now; add an OpenRouter key in Settings to grade this session afterwards.</span>
                </div>
                <Link to="/settings" className="btn btn-outline btn-sm"><Settings size={14} /> AI settings</Link>
              </div>
            )}
            <div className="sim-intro-actions">
              <button type="button" className="btn btn-accent btn-lg" onClick={startSession}>
                <Mic size={18} /> Start simulator &amp; record my voice
              </button>
              <a href={video.url} target="_blank" rel="noreferrer" className="btn btn-outline"><ExternalLink size={15} /> Open on YouTube</a>
            </div>
            <p className="sim-headphone-tip"><Headphones size={14} /> Headphones are recommended so the examiner’s voice does not echo through your microphone.</p>
          </div>
          <aside className="sim-intro-side">
            <div className="sim-preview-card">
              <div className="sim-preview-head">
                <span className="sim-preview-icon"><Mic size={18} /></span>
                <div><strong>{video.title}</strong><small>{mmss(video.duration)} · {SPEAKING_SIMULATOR_PLAYLIST.channel}</small></div>
              </div>
              <ul>
                <li><strong>Examiner side:</strong> video questions and prompts are read from the transcript ({video.transcriptSource === 'youtube-captions' ? 'YouTube captions' : 'offline Whisper transcription'}).</li>
                <li><strong>Your side:</strong> audio is captured in 16 kHz mono WAV only while your voice is detected.</li>
                <li><strong>AI analysis:</strong> compares what the examiner asked with what you answered, transcribes your speech and scores Fluency &amp; Coherence, Lexical Resource, Grammar and Pronunciation.</li>
                <li><strong>Separate results:</strong> saved under Speaking Simulator only — never under Cambridge parts, mocks or book results.</li>
              </ul>
            </div>
            {video.transcript && (
              <details className="sim-preview-transcript">
                <summary>Preview examiner transcript ({video.segments?.length ? 'timestamped captions' : 'AI-transcribed'})</summary>
                {video.segments?.length ? (
                  <div className="sim-mini-transcript">
                    {video.segments.slice(0, 25).map((s, i) => <p key={i}><span>{mmss(s.t)}</span>{s.text}</p>)}
                    {video.segments.length > 25 && <small>…{video.segments.length - 25} more lines during the session.</small>}
                  </div>
                ) : (
                  <p className="sim-plain-transcript-preview">{video.transcript.slice(0, 1500)}{video.transcript.length > 1500 ? '…' : ''}</p>
                )}
              </details>
            )}
          </aside>
        </section>
      </div>
    );
  }

  return (
    <div className="sim-session-page sim-live-page">
      <header className="sim-session-top">
        <button type="button" className="back-link" onClick={leaveSession}><ArrowLeft size={15} /> Exit simulator</button>
        <div className="sim-session-title">
          <strong>{video.title}</strong>
          <small>Speaking Simulator · separate section</small>
        </div>
        <div className="sim-session-top-right">
          <span className="sim-session-timer"><Clock3 size={15} /> {formatClock(elapsed)}</span>
          <button type="button" className="btn btn-accent" onClick={() => finishRef.current?.()} disabled={saving}>
            {saving ? <><Loader2 size={16} className="ai-spin" /> Saving…</> : <><Sparkles size={16} /> Finish &amp; grade</>}
          </button>
        </div>
      </header>

      <div className="sim-session-grid">
        <section className="sim-player-col">
          <div className="sim-player-frame">
            <div id="sim-yt-player" className="sim-yt-player" />
            {!playerReady && !playerError && (
              <div className="sim-player-overlay"><Loader2 size={22} className="ai-spin" /><span>Loading examiner video…</span></div>
            )}
            {playerError && (
              <div className="sim-player-overlay sim-player-error">
                <TriangleAlert size={24} />
                <strong>Video unavailable</strong>
                <span>{playerError}</span>
                <a href={video.url} target="_blank" rel="noreferrer" className="btn btn-light btn-sm"><ExternalLink size={14} /> Open on YouTube</a>
              </div>
            )}
          </div>

          <div className="sim-live-transcript panel">
            <div className="panel-head">
              <div>
                <div className="eyebrow"><Volume2 size={13} /> Examiner side · live captions</div>
                <h2>What the examiner is asking</h2>
              </div>
              <span className="sim-source-pill">{video.transcriptSource === 'youtube-captions' ? 'YouTube captions' : 'AI transcript of video'}</span>
            </div>
            {liveSegments.length ? (
              <div className="sim-live-lines">
                {liveLines.map((s, i) => {
                  const isLast = i === liveLines.length - 1;
                  return (
                    <p key={`${s.t}-${i}`} className={isLast ? 'current' : ''}>
                      <span>{mmss(s.t)}</span>{s.text}
                    </p>
                  );
                })}
              </div>
            ) : (
              <div className="sim-live-lines sim-live-plain">
                <p className="current">Live captions are not available for this video. Listen to the examiner’s questions in the player — the full examiner transcript is still sent to the AI for two-sided analysis when you finish.</p>
              </div>
            )}
          </div>
        </section>

        <aside className="sim-rec-col">
          <div className={`sim-rec-card panel ${speaking ? 'is-recording' : ''}`}>
            <div className="sim-rec-head">
              <span className={`sim-rec-dot ${speaking ? 'on' : ''}`}><Mic size={19} /></span>
              <div>
                <strong>{speaking ? 'Recording your answer…' : 'Listening for your voice…'}</strong>
                <small>{speaking ? 'Speak naturally — recording stops automatically after ~1 second of silence.' : 'Speak aloud when the examiner pauses. Silence is not recorded.'}</small>
              </div>
            </div>
            <div className="sim-level-meter" aria-hidden="true">
              <div className="sim-level-fill" style={{ width: `${Math.min(100, Math.round(level * 450))}%` }} />
            </div>
            <div className="sim-rec-stats">
              <div><strong>{segments.length}</strong><span>answers recorded</span></div>
              <div><strong>{Math.round(totalSpeechSec)}s</strong><span>voice captured</span></div>
              <div><strong>{playerReady ? 'HD' : '…'}</strong><span>video ready</span></div>
            </div>
          </div>

          <div className="sim-segments panel">
            <div className="panel-head">
              <div><div className="eyebrow">Your side</div><h2>Recorded answers</h2></div>
            </div>
            {segments.length === 0 ? (
              <p className="muted-note sim-no-answers"><Mic size={16} /> Nothing recorded yet. When you start speaking, each answer appears here with its timestamp and playback.</p>
            ) : (
              <div className="sim-segment-list">
                {segments.map((seg) => (
                  <div className="sim-segment-item" key={seg.id}>
                    <div className="sim-segment-head">
                      <span className="sim-segment-num"><Play size={12} fill="currentColor" /></span>
                      <div><strong>{seg.label}</strong><small>at {mmss(seg.startSec)} · {Math.round(seg.seconds)}s</small></div>
                    </div>
                    <audio controls src={seg.url} preload="metadata" />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="sim-session-note">
            <Sparkles size={16} />
            <p>{settings.aiReady
              ? 'When you finish, the AI examiner analyses both sides of the conversation: the examiner transcript/questions and your recorded answers. It returns your IELTS band, four criterion scores, a question-by-question breakdown and strengths/improvements.'
              : 'AI grading is currently off — your recorded answers will be saved so you can add an OpenRouter key in Settings and grade this session afterwards. Nothing from this section appears under Cambridge parts or book results.'}</p>
          </div>
        </aside>
      </div>

      <Modal
        open={emptyOpen}
        title="No voice was detected"
        onClose={resetSession}
        footer={(
          <>
            <button type="button" className="btn btn-outline" onClick={() => navigate('/speaking-simulator')}>Back to playlist</button>
            <button type="button" className="btn btn-accent" onClick={resetSession}><RotateCcw size={15} /> Try again</button>
          </>
        )}
      >
        <p className="modal-lead">The simulator did not detect any speech during this run, so there is nothing for the AI examiner to analyse.</p>
        <ul className="sim-empty-tips">
          <li>Check that microphone permission is allowed for this app.</li>
          <li>Speak clearly when the examiner pauses — the level meter should move.</li>
          <li>Use headphones so the video audio is not picked up as speech.</li>
        </ul>
      </Modal>
    </div>
  );
}
