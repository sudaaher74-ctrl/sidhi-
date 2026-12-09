/**
 * Procedural Web Audio synthesizer — lightweight, zero external assets,
 * unlocks gracefully on first user interaction, and respects mute state.
 */
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.trainInterval = null;
    this.trainActive = false;
  }

  ensureContext() {
    if (this.muted) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.muted) {
      this.stopTrainLoop();
    }
    return this.muted;
  }

  playTone(freq, duration = 0.25, type = 'sine', gainPeak = 0.08, delay = 0) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playClick() {
    this.playTone(640, 0.08, 'triangle', 0.06);
    this.playTone(960, 0.07, 'sine', 0.04, 0.03);
  }

  playPackSnap(index = 0) {
    const notes = [440, 554.37, 659.25];
    const base = notes[index % notes.length];
    this.playTone(base, 0.14, 'triangle', 0.09);
    this.playTone(base * 1.5, 0.18, 'sine', 0.06, 0.06);
  }

  playCaseClose() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.exponentialRampToValueAtTime(65, now + 0.12);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.16);
    this.playTone(523.25, 0.35, 'sine', 0.06, 0.12);
    this.playTone(659.25, 0.4, 'sine', 0.06, 0.22);
    this.playTone(783.99, 0.5, 'sine', 0.07, 0.32);
  }

  playMorningChime() {
    const chord = [523.25, 659.25, 783.99, 1046.5];
    chord.forEach((f, i) => {
      this.playTone(f, 0.65, 'sine', 0.055, i * 0.11);
    });
  }

  playBowDraw() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(95, now);
    osc.frequency.linearRampToValueAtTime(148, now + 0.35);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(320, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.035, now + 0.12);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.38);

    osc.connect(filter).connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.4);
  }

  playBowRelease() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Crisp string twang
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.exponentialRampToValueAtTime(88, now + 0.18);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.22);

    // Subtle arrow whoosh (filtered white noise)
    const bufferSize = ctx.sampleRate * 0.18;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1400, now);
    filter.frequency.exponentialRampToValueAtTime(550, now + 0.18);
    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.08, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    noise.connect(filter).connect(nGain).connect(ctx.destination);
    noise.start(now);
  }

  playTargetHit(score = 10) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Punchy foam-target thwack
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(145, now);
    osc.frequency.exponentialRampToValueAtTime(48, now + 0.11);
    gain.gain.setValueAtTime(0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.14);

    // Reward chime scaled by score
    if (score >= 9) {
      this.playTone(587.33, 0.35, 'triangle', 0.08, 0.06);
      this.playTone(880, 0.45, 'sine', 0.09, 0.14);
      this.playTone(1174.66, 0.6, 'sine', 0.08, 0.22);
    } else if (score >= 6) {
      this.playTone(523.25, 0.25, 'triangle', 0.06, 0.06);
      this.playTone(659.25, 0.3, 'sine', 0.06, 0.14);
    }
  }

  playVictoryFanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((f, idx) => {
      this.playTone(f, 0.55, 'triangle', 0.075, idx * 0.09);
    });
  }

  playTrainHorn() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [311.13, 392.0].forEach((freq) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, now);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(750, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.045, now + 0.08);
      gain.gain.setValueAtTime(0.045, now + 0.42);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.72);
      osc.connect(filter).connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.75);
    });
  }

  startTrainLoop() {
    if (this.muted || this.trainActive) return;
    this.trainActive = true;
    const clack = () => {
      if (this.muted || !this.trainActive) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      // Soft rhythmic rail-joint "da-dum ... da-dum"
      [0, 0.14].forEach((offset, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(i === 0 ? 85 : 105, now + offset);
        osc.frequency.exponentialRampToValueAtTime(42, now + offset + 0.06);
        gain.gain.setValueAtTime(0.032, now + offset);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.07);
        osc.connect(gain).connect(ctx.destination);
        osc.start(now + offset);
        osc.stop(now + offset + 0.08);
      });
    };
    clack();
    this.trainInterval = window.setInterval(clack, 720);
  }

  stopTrainLoop() {
    this.trainActive = false;
    if (this.trainInterval) {
      clearInterval(this.trainInterval);
      this.trainInterval = null;
    }
  }

  playScootyChime() {
    // Signature sleek Ola Electric futuristic welcome tone!
    const notes = [440, 554.37, 659.25, 880];
    notes.forEach((f, i) => this.playTone(f, 0.28, 'sine', 0.055, i * 0.07));
  }

  playBlessingGlow() {
    // Warm serene Indian tanpura/bell-like harmonic chime for Maa's Aashirwad
    const notes = [261.63, 392.0, 523.25, 659.25, 783.99];
    notes.forEach((f, i) => this.playTone(f, 0.9, 'sine', 0.055, i * 0.12));
  }

  playNightLullaby() {
    const notes = [392.0, 329.63, 293.66, 261.63];
    notes.forEach((f, i) => this.playTone(f, 0.8, 'sine', 0.04, i * 0.2));
  }

  playInspirationSparkle() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((f, i) => this.playTone(f, 0.45, 'triangle', 0.06, i * 0.065));
  }
}

export const soundEngine = new SoundEngine();
