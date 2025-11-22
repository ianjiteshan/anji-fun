/**
 * Audio Manager
 * Handles sound effects and background music with proper cleanup
 */

type SoundType = 'click' | 'success' | 'error' | 'point' | 'hover';

export class AudioManager {
  private audioContext: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isEnabled: boolean = true;
  private backgroundOscillator: OscillatorNode | null = null;
  private backgroundGain: GainNode | null = null;

  constructor() {
    this.initAudioContext();
  }

  /**
   * Initialize Web Audio API context
   */
  private initAudioContext() {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContextClass) {
        this.audioContext = new AudioContextClass();
        this.masterGain = this.audioContext.createGain();
        this.masterGain.connect(this.audioContext.destination);
        this.masterGain.gain.value = 0.3; // Reduce volume to 30%
      }
    } catch (error) {
      console.warn('Web Audio API not available:', error);
    }
  }

  /**
   * Resume audio context on user interaction (required for mobile)
   */
  public resumeAudioContext() {
    if (this.audioContext && this.audioContext.state === 'suspended') {
      this.audioContext.resume().catch(err => console.warn('Could not resume audio:', err));
    }
  }

  /**
   * Play a sound effect
   */
  public playSound(type: SoundType) {
    if (!this.isEnabled || !this.audioContext || !this.masterGain) return;

    this.resumeAudioContext();

    try {
      const now = this.audioContext.currentTime;
      const osc = this.audioContext.createOscillator();
      const gain = this.audioContext.createGain();

      osc.connect(gain);
      gain.connect(this.masterGain);

      switch (type) {
        case 'click':
          osc.frequency.value = 800;
          gain.gain.setValueAtTime(0.1, now);
          gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
          osc.start(now);
          osc.stop(now + 0.1);
          break;

        case 'success':
          osc.frequency.setValueAtTime(800, now);
          osc.frequency.linearRampToValueAtTime(1200, now + 0.2);
          gain.gain.setValueAtTime(0.15, now);
          gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
          osc.start(now);
          osc.stop(now + 0.3);
          break;

        case 'error':
          osc.frequency.setValueAtTime(400, now);
          osc.frequency.linearRampToValueAtTime(200, now + 0.2);
          gain.gain.setValueAtTime(0.1, now);
          gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
          osc.start(now);
          osc.stop(now + 0.2);
          break;

        case 'point':
          osc.frequency.value = 1000;
          gain.gain.setValueAtTime(0.08, now);
          gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
          osc.start(now);
          osc.stop(now + 0.15);
          break;

        case 'hover':
          osc.frequency.value = 600;
          gain.gain.setValueAtTime(0.05, now);
          gain.gain.exponentialRampToValueAtTime(0.01, now + 0.08);
          osc.start(now);
          osc.stop(now + 0.08);
          break;
      }
    } catch (error) {
      console.warn('Error playing sound:', error);
    }
  }

  /**
   * Start background music
   */
  public startBackgroundMusic() {
    if (!this.isEnabled || !this.audioContext || !this.masterGain) return;

    this.resumeAudioContext();

    try {
      const now = this.audioContext.currentTime;

      // Create a simple ambient tone
      this.backgroundOscillator = this.audioContext.createOscillator();
      this.backgroundGain = this.audioContext.createGain();

      this.backgroundOscillator.type = 'sine';
      this.backgroundOscillator.frequency.value = 110; // A2 note

      this.backgroundOscillator.connect(this.backgroundGain);
      this.backgroundGain.connect(this.masterGain);

      // Fade in
      this.backgroundGain.gain.setValueAtTime(0, now);
      this.backgroundGain.gain.linearRampToValueAtTime(0.05, now + 1);

      this.backgroundOscillator.start(now);
    } catch (error) {
      console.warn('Error starting background music:', error);
    }
  }

  /**
   * Stop background music
   */
  public stopBackgroundMusic() {
    try {
      if (this.backgroundOscillator && this.audioContext) {
        const now = this.audioContext.currentTime;

        // Fade out
        if (this.backgroundGain) {
          this.backgroundGain.gain.setValueAtTime(this.backgroundGain.gain.value, now);
          this.backgroundGain.gain.linearRampToValueAtTime(0, now + 0.5);
        }

        this.backgroundOscillator.stop(now + 0.5);
        this.backgroundOscillator = null;
        this.backgroundGain = null;
      }
    } catch (error) {
      console.warn('Error stopping background music:', error);
    }
  }

  /**
   * Enable/disable audio
   */
  public setEnabled(enabled: boolean) {
    this.isEnabled = enabled;

    if (!enabled) {
      this.stopBackgroundMusic();
    }
  }

  /**
   * Get enabled state
   */
  public getEnabled(): boolean {
    return this.isEnabled;
  }

  /**
   * Set master volume (0-1)
   */
  public setVolume(volume: number) {
    if (this.masterGain) {
      this.masterGain.gain.value = Math.max(0, Math.min(1, volume));
    }
  }

  /**
   * Clean up audio resources
   */
  public cleanup() {
    this.stopBackgroundMusic();
    if (this.audioContext) {
      this.audioContext.close().catch(err => console.warn('Error closing audio context:', err));
    }
  }
}

// Create a singleton instance
export const audioManager = new AudioManager();
