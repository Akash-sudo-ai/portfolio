/**
 * Synthesized 16-bit inspired UI sound effects using Web Audio API.
 * Strictly muted by default; only produces sound once the user enables audio.
 */

type SoundKind = 'hover' | 'select' | 'open' | 'close' | 'confirm' | 'toggle';

class RetroAudioEngine {
  private ctx: AudioContext | null = null;
  private enabled = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    if (enabled) {
      this.ensureContext();
      this.playTone(440, 0.055, 'square', 0.03);
      setTimeout(() => this.playTone(660, 0.07, 'square', 0.03), 55);
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'square',
    volume = 0.025,
    endFreq?: number
  ): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(
        Math.max(40, endFreq),
        now + duration
      );
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.01);
  }

  public play(kind: SoundKind): void {
    if (!this.enabled) return;

    switch (kind) {
      case 'hover':
        this.playTone(520, 0.025, 'triangle', 0.016);
        break;
      case 'select':
        this.playTone(392, 0.05, 'square', 0.025, 523.25);
        break;
      case 'open':
        this.playTone(330, 0.06, 'square', 0.024);
        setTimeout(() => this.playTone(494, 0.08, 'square', 0.024), 50);
        break;
      case 'close':
        this.playTone(392, 0.06, 'square', 0.022, 246.94);
        break;
      case 'confirm':
        this.playTone(523.25, 0.055, 'square', 0.026);
        setTimeout(() => this.playTone(659.25, 0.06, 'square', 0.026), 55);
        setTimeout(() => this.playTone(783.99, 0.1, 'square', 0.024), 110);
        break;
      case 'toggle':
        this.playTone(440, 0.04, 'triangle', 0.022, 587.33);
        break;
    }
  }
}

export const retroAudio = new RetroAudioEngine();
