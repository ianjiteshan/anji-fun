/**
 * Haptic Feedback Manager
 * Provides vibration feedback on supported mobile devices
 */

export type HapticPattern = 'light' | 'medium' | 'heavy' | 'success' | 'error' | 'warning';

export class HapticFeedback {
  private isSupported: boolean;

  constructor() {
    this.isSupported = 'vibrate' in navigator || 'webkitVibrate' in navigator;
  }

  /**
   * Check if haptic feedback is supported
   */
  public getSupported(): boolean {
    return this.isSupported;
  }

  /**
   * Trigger haptic feedback with a pattern
   */
  public trigger(pattern: HapticPattern) {
    if (!this.isSupported) return;

    const vibrate = navigator.vibrate || (navigator as any).webkitVibrate;
    if (!vibrate) return;

    let pattern_ms: number | number[];

    switch (pattern) {
      case 'light':
        pattern_ms = 10;
        break;
      case 'medium':
        pattern_ms = 30;
        break;
      case 'heavy':
        pattern_ms = 50;
        break;
      case 'success':
        // Short-short-long pattern
        pattern_ms = [30, 50, 30, 50, 100];
        break;
      case 'error':
        // Long-short-long pattern
        pattern_ms = [100, 50, 100];
        break;
      case 'warning':
        // Medium-medium pattern
        pattern_ms = [50, 30, 50];
        break;
      default:
        pattern_ms = 30;
    }

    try {
      vibrate(pattern_ms);
    } catch (error) {
      console.warn('Haptic feedback error:', error);
    }
  }

  /**
   * Trigger light tap
   */
  public tap() {
    this.trigger('light');
  }

  /**
   * Trigger success feedback
   */
  public success() {
    this.trigger('success');
  }

  /**
   * Trigger error feedback
   */
  public error() {
    this.trigger('error');
  }

  /**
   * Trigger warning feedback
   */
  public warning() {
    this.trigger('warning');
  }

  /**
   * Custom vibration pattern (in milliseconds)
   */
  public custom(pattern: number[]) {
    if (!this.isSupported) return;

    const vibrate = navigator.vibrate || (navigator as any).webkitVibrate;
    if (!vibrate) return;

    try {
      vibrate(pattern);
    } catch (error) {
      console.warn('Haptic feedback error:', error);
    }
  }
}

// Create a singleton instance
export const hapticFeedback = new HapticFeedback();
