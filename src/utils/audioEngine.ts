import type { EqPreset, Track } from '../types/music';

/**
 * Polyphonic Web Audio API synthesizer that generates warm synthwave pads,
 * mellow lo-fi keys, or bright indie-pop arpeggios when playing tracks.
 */
class SoundWaveAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private lowFilter: BiquadFilterNode | null = null;
  private highFilter: BiquadFilterNode | null = null;
  private stepTimer: number | null = null;
  private stepIndex = 0;
  private isRunning = false;
  private currentTrack: Track | null = null;
  private eqPreset: EqPreset = 'Synthwave Boost';
  private normalized = true;

  private ensureContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.lowFilter = this.ctx.createBiquadFilter();
      this.lowFilter.type = 'lowshelf';
      this.lowFilter.frequency.value = 140;

      this.highFilter = this.ctx.createBiquadFilter();
      this.highFilter.type = 'highshelf';
      this.highFilter.frequency.value = 3200;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.16;

      this.lowFilter.connect(this.highFilter);
      this.highFilter.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
      this.applyEq();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private midiToFreq(midi: number) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  private applyEq() {
    if (!this.lowFilter || !this.highFilter || !this.masterGain || !this.ctx) return;
    const now = this.ctx.currentTime;
    switch (this.eqPreset) {
      case 'Synthwave Boost':
        this.lowFilter.gain.setTargetAtTime(4.5, now, 0.05);
        this.highFilter.gain.setTargetAtTime(3.0, now, 0.05);
        break;
      case 'Bass Boost':
        this.lowFilter.gain.setTargetAtTime(7.0, now, 0.05);
        this.highFilter.gain.setTargetAtTime(-1.0, now, 0.05);
        break;
      case 'Late Night':
        this.lowFilter.gain.setTargetAtTime(-2.0, now, 0.05);
        this.highFilter.gain.setTargetAtTime(-4.0, now, 0.05);
        break;
      case 'Flat':
      default:
        this.lowFilter.gain.setTargetAtTime(0, now, 0.05);
        this.highFilter.gain.setTargetAtTime(0, now, 0.05);
        break;
    }
    this.masterGain.gain.setTargetAtTime(this.normalized ? 0.14 : 0.18, now, 0.05);
  }

  public setSettings(eqPreset: EqPreset, normalized: boolean) {
    this.eqPreset = eqPreset;
    this.normalized = normalized;
    this.applyEq();
  }

  private playStep() {
    if (!this.isRunning || !this.currentTrack || !this.ctx || !this.lowFilter) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const track = this.currentTrack;
    const root = track.rootMidi;

    // 4-chord progression intervals (minor/dreamy synthwave & indie progressions)
    const chords = [
      [0, 3, 7, 10],
      [-4, 0, 3, 7],
      [-2, 2, 5, 9],
      [-5, -2, 2, 7],
    ];
    const bar = Math.floor(this.stepIndex / 4) % chords.length;
    const beatInBar = this.stepIndex % 4;
    const chord = chords[bar];

    // Warm pad on beat 0 of every bar
    if (beatInBar === 0) {
      const waveType: OscillatorType =
        track.genre === 'Lo-Fi Beats'
          ? 'sine'
          : track.genre === 'Indie Pop'
            ? 'triangle'
            : 'sawtooth';

      chord.slice(0, 3).forEach((interval) => {
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const env = ctx.createGain();

        osc.type = waveType;
        osc.frequency.setValueAtTime(this.midiToFreq(root + interval), now);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(track.genre === 'Lo-Fi Beats' ? 900 : 1600, now);

        env.gain.setValueAtTime(0.0001, now);
        env.gain.exponentialRampToValueAtTime(0.11, now + 0.18);
        env.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);

        osc.connect(filter);
        filter.connect(env);
        env.connect(this.lowFilter!);

        osc.start(now);
        osc.stop(now + 1.45);
      });
    }

    // Bass pulse + delicate arpeggio note per eighth/quarter step
    const arpNote = root + 12 + chord[this.stepIndex % chord.length];
    const arpOsc = ctx.createOscillator();
    const arpEnv = ctx.createGain();
    arpOsc.type = track.genre === 'Synthwave' ? 'triangle' : 'sine';
    arpOsc.frequency.setValueAtTime(this.midiToFreq(arpNote), now);

    arpEnv.gain.setValueAtTime(0.0001, now);
    arpEnv.gain.exponentialRampToValueAtTime(0.08, now + 0.02);
    arpEnv.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);

    arpOsc.connect(arpEnv);
    arpEnv.connect(this.lowFilter);
    arpOsc.start(now);
    arpOsc.stop(now + 0.36);

    // Subtle sub-bass pulse on beats 0 & 2
    if (beatInBar % 2 === 0) {
      const bassOsc = ctx.createOscillator();
      const bassEnv = ctx.createGain();
      bassOsc.type = 'sine';
      bassOsc.frequency.setValueAtTime(this.midiToFreq(root - 12 + chord[0]), now);

      bassEnv.gain.setValueAtTime(0.0001, now);
      bassEnv.gain.exponentialRampToValueAtTime(0.18, now + 0.03);
      bassEnv.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);

      bassOsc.connect(bassEnv);
      bassEnv.connect(this.lowFilter);
      bassOsc.start(now);
      bassOsc.stop(now + 0.45);
    }

    this.stepIndex += 1;
  }

  public start(track: Track) {
    this.stop();
    this.currentTrack = track;
    const ctx = this.ensureContext();
    if (!ctx) return;

    this.isRunning = true;
    this.stepIndex = 0;
    const intervalMs = Math.max(220, Math.round((60 / track.bpm) * 500));

    this.playStep();
    this.stepTimer = window.setInterval(() => {
      this.playStep();
    }, intervalMs);
  }

  public stop() {
    this.isRunning = false;
    if (this.stepTimer !== null) {
      window.clearInterval(this.stepTimer);
      this.stepTimer = null;
    }
  }
}

export const audioEngine = new SoundWaveAudioEngine();
