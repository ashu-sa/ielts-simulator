// Browser voice-activity recorder for the Speaking Simulator.
// Captures microphone PCM through the Web Audio API, detects when the
// candidate is speaking, and emits one short 16 kHz mono WAV segment per
// spoken answer. Silence (examiner talking, thinking pauses) is not recorded.

import { encodeWavPcm16 } from './ai.js';

export const VAD_SAMPLE_RATE = 16000;
const FRAME_SIZE = 2048; // ~128 ms at 16 kHz
const PREROLL_FRAMES = 3; // ~0.38 s captured before speech onset
const HANGOVER_FRAMES = 8; // ~1.02 s of silence ends an answer
const MIN_ANSWER_SECONDS = 0.35;

export function computeRms(samples) {
  if (!samples || !samples.length) return 0;
  let sum = 0;
  for (let i = 0; i < samples.length; i += 1) sum += samples[i] * samples[i];
  return Math.sqrt(sum / samples.length);
}

export function downsampleFloat32(input, inputRate, outputRate = VAD_SAMPLE_RATE) {
  if (!input || !input.length) return new Float32Array(0);
  if (inputRate === outputRate) return new Float32Array(input);
  const ratio = inputRate / outputRate;
  const outLength = Math.max(1, Math.round(input.length / ratio));
  const out = new Float32Array(outLength);
  for (let i = 0; i < outLength; i += 1) {
    const pos = i * ratio;
    const i0 = Math.floor(pos);
    const i1 = Math.min(input.length - 1, i0 + 1);
    const frac = pos - i0;
    out[i] = input[i0] * (1 - frac) + input[i1] * frac;
  }
  return out;
}

export function concatFloat32(chunks) {
  const total = chunks.reduce((sum, c) => sum + c.length, 0);
  const out = new Float32Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    out.set(chunk, offset);
    offset += chunk.length;
  }
  return out;
}

function micErrorMessage(err) {
  const name = err?.name || '';
  if (name === 'NotAllowedError' || name === 'SecurityError') {
    return 'Microphone permission was blocked. Allow microphone access in the browser/Android app settings and try again.';
  }
  if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
    return 'No microphone was found on this device.';
  }
  if (name === 'NotReadableError' || name === 'TrackStartError') {
    return 'The microphone is already in use by another app. Close it and try again.';
  }
  return err?.message || 'Could not start the microphone.';
}

export class SpeechVadRecorder {
  constructor({ getTime = () => 0, onLevel, onStateChange, onSegment, onError } = {}) {
    this.getTime = getTime;
    this.onLevel = onLevel;
    this.onStateChange = onStateChange;
    this.onSegment = onSegment;
    this.onError = onError;
    this.running = false;
    this.speaking = false;
    this.noiseFloor = 0.008;
    this.preRoll = [];
    this.current = [];
    this.silenceFrames = 0;
    this.segments = [];
    this.segCount = 0;
    this.stream = null;
    this.audioCtx = null;
    this.source = null;
    this.processor = null;
    this.sink = null;
    this.inputRate = VAD_SAMPLE_RATE;
    this._handleFrame = this._handleFrame.bind(this);
  }

  async start() {
    if (this.running) return { sampleRate: this.inputRate };
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      throw new Error('Microphone recording is not supported in this browser.');
    }
    const AC = (typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext)) || null;
    if (!AC) throw new Error('Web Audio is not supported in this browser.');
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
      });
    } catch (err) {
      throw new Error(micErrorMessage(err));
    }
    this.stream = stream;
    let ctx;
    try {
      ctx = new AC({ sampleRate: VAD_SAMPLE_RATE });
    } catch {
      ctx = new AC();
    }
    this.audioCtx = ctx;
    try { await ctx.resume?.(); } catch { /* ignore */ }
    this.inputRate = ctx.sampleRate || VAD_SAMPLE_RATE;
    this.source = ctx.createMediaStreamSource(stream);
    const Processor = window.ScriptProcessorNode ? ctx.createScriptProcessor : ctx.createJavaScriptNode;
    // ScriptProcessorNode is deprecated but supported across Chrome, Safari and
    // Android WebView; it gives us raw PCM so we can gate on speech energy.
    this.processor = ctx.createScriptProcessor(FRAME_SIZE, 1, 1);
    this.sink = ctx.createGain();
    this.sink.gain.value = 0; // prevent microphone feedback
    this.source.connect(this.processor);
    this.processor.connect(this.sink);
    this.sink.connect(ctx.destination);
    this.processor.onaudioprocess = this._handleFrame;
    this.running = true;
    this.speaking = false;
    this.preRoll = [];
    this.current = [];
    this.silenceFrames = 0;
    this.segments = [];
    this.segCount = 0;
    this.noiseFloor = 0.008;
    this.onStateChange?.(false);
    return { sampleRate: this.inputRate };
  }

  _handleFrame(event) {
    if (!this.running) return;
    try {
      const input = event.inputBuffer.getChannelData(0);
      const frame = downsampleFloat32(input, this.inputRate, VAD_SAMPLE_RATE);
      const rms = computeRms(frame);

      // Adapt to background noise while the candidate is quiet.
      if (!this.speaking) {
        this.noiseFloor = this.noiseFloor * 0.97 + Math.min(rms, 0.08) * 0.03;
      }
      const speechOn = Math.max(0.022, this.noiseFloor * 2.6);
      const speechOff = Math.max(0.014, this.noiseFloor * 1.7);

      if (!this.speaking) {
        this.preRoll.push(frame);
        if (this.preRoll.length > PREROLL_FRAMES) this.preRoll.shift();
        if (rms > speechOn) {
          this.speaking = true;
          this.silenceFrames = 0;
          this.current = this.preRoll.slice();
          this.preRoll = [];
          this.onStateChange?.(true);
        }
      } else {
        this.current.push(frame);
        if (rms < speechOff) this.silenceFrames += 1;
        else this.silenceFrames = 0;
        if (this.silenceFrames >= HANGOVER_FRAMES) {
          this._finishUtterance();
        }
      }
      this.onLevel?.(rms, this.speaking);
    } catch (err) {
      this.onError?.(err?.message || 'Microphone processing error');
    }
  }

  _finishUtterance() {
    const keepFrames = Math.max(0, this.current.length - Math.max(0, this.silenceFrames - 2));
    const chunks = this.current.slice(0, keepFrames);
    this.current = [];
    this.silenceFrames = 0;
    this.speaking = false;
    this.onStateChange?.(false);
    if (!chunks.length) return;
    const samples = concatFloat32(chunks);
    const seconds = samples.length / VAD_SAMPLE_RATE;
    if (seconds < MIN_ANSWER_SECONDS) return;
    this.segCount += 1;
    const endSec = Math.max(0, Number(this.getTime?.()) || 0);
    const startSec = Math.max(0, endSec - seconds);
    const bytes = encodeWavPcm16(samples, VAD_SAMPLE_RATE);
    const blob = new Blob([bytes], { type: 'audio/wav' });
    const seg = {
      id: `vad_${Date.now().toString(36)}_${this.segCount}`,
      index: this.segCount,
      label: `Answer ${this.segCount}`,
      seconds,
      startSec,
      endSec,
      mimeType: 'audio/wav',
      size: blob.size,
      blob,
    };
    this.segments.push(seg);
    this.onSegment?.(seg);
  }

  stop() {
    if (!this.running) return this.segments.slice();
    if (this.speaking && this.current.length) {
      this.silenceFrames = Math.max(this.silenceFrames, 2);
      this._finishUtterance();
    }
    this.running = false;
    try { this.processor && (this.processor.onaudioprocess = null); } catch { /* ignore */ }
    try { this.source?.disconnect(); } catch { /* ignore */ }
    try { this.processor?.disconnect(); } catch { /* ignore */ }
    try { this.sink?.disconnect(); } catch { /* ignore */ }
    try { this.audioCtx?.close?.(); } catch { /* ignore */ }
    try { this.stream?.getTracks().forEach((t) => t.stop()); } catch { /* ignore */ }
    this.audioCtx = null;
    this.processor = null;
    this.source = null;
    this.sink = null;
    this.stream = null;
    this.onStateChange?.(false);
    this.onLevel?.(0, false);
    return this.segments.slice();
  }
}
