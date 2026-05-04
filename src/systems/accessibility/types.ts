export type ComfortMode = 'standard' | 'large' | 'highContrast';

export interface AccessibilitySettings {
  comfortMode: ComfortMode;
  fontScale: number;
  reduceMotion: boolean;
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  leftHandedMode: boolean;
  confirmMoves: boolean;
}

export const defaultAccessibilitySettings: AccessibilitySettings = {
  comfortMode: 'large',
  fontScale: 1.15,
  reduceMotion: false,
  soundEnabled: true,
  hapticsEnabled: true,
  leftHandedMode: false,
  confirmMoves: false,
};
