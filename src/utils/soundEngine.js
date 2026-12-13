// Gentle Web Audio API synthesizer + optional MP3 playback
// Provides warm ambient acoustic/music-box chords out-of-the-box if no external MP3 is configured,
// plus subtle tactile sound effects (wax crack, paper flip, butterfly chime).

class ScrapbookAudioEngine {
  constructor() {
    this.ctx = null;
    this.audioEl = null;
    this.isPlaying = false;
    this.isMuted = false;
    this.loopTimer = null;
    this.chordIndex = 0;
  }

  ensureContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playTone(freq, duration = 1.6, gainLevel = 0.035, type = 'sine', delay = 0) {
    if (this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainLevel, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  playWaxCrack() {
    this.playTone(180, 0.14, 0.05, 'triangle', 0);
    this.playTone(320, 0.18, 0.04, 'sine', 0.04);
    this.playTone(523.25, 0.6, 0.03, 'sine', 0.1);
  }

  playPaperFlip() {
    this.playTone(440, 0.25, 0.025, 'sine', 0);
    this.playTone(659.25, 0.35, 0.02, 'sine', 0.05);
  }

  playButterflyChime() {
    const notes = [659.25, 783.99, 987.77, 1318.51];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.9, 0.022, 'sine', idx * 0.07);
    });
  }

  playCelebrationChord() {
    const chord = [261.63, 329.63, 392.0, 493.88, 523.25, 659.25];
    chord.forEach((n, idx) => {
      this.playTone(n, 2.2, 0.03, 'sine', idx * 0.06);
    });
  }

  startAmbient(musicPath) {
    if (this.isPlaying) return;
    this.isPlaying = true;

    if (musicPath) {
      try {
        this.audioEl = new Audio(musicPath);
        this.audioEl.loop = true;
        this.audioEl.volume = 0.35;
        this.audioEl.muted = this.isMuted;
        const p = this.audioEl.play();
        if (p && typeof p.catch === 'function') {
          p.catch(() => this.startSynthLoop());
        }
        return;
      } catch {
        // Fallback to gentle Web Audio music box
      }
    }

    this.startSynthLoop();
  }

  startSynthLoop() {
    if (this.loopTimer) return;
    // Warm nostalgic progression: Cmaj7 -> Am9 -> Fmaj7 -> G6
    const progressions = [
      [261.63, 329.63, 392.0, 493.88],
      [220.0, 261.63, 329.63, 392.0],
      [174.61, 220.0, 261.63, 329.63],
      [196.0, 246.94, 293.66, 329.63],
    ];

    const triggerBar = () => {
      if (!this.isPlaying || this.isMuted) return;
      const chord = progressions[this.chordIndex % progressions.length];
      chord.forEach((freq, i) => {
        this.playTone(freq, 2.8, 0.018, 'sine', i * 0.32);
      });
      this.chordIndex += 1;
    };

    triggerBar();
    this.loopTimer = window.setInterval(triggerBar, 2600);
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.audioEl) {
      this.audioEl.muted = this.isMuted;
    }
    if (!this.isMuted && this.isPlaying && !this.audioEl && !this.loopTimer) {
      this.startSynthLoop();
    }
    return this.isMuted;
  }

  stop() {
    this.isPlaying = false;
    if (this.audioEl) {
      this.audioEl.pause();
      this.audioEl = null;
    }
    if (this.loopTimer) {
      window.clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
  }
}

export const soundEngine = new ScrapbookAudioEngine();
