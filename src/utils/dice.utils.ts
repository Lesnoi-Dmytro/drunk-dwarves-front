export const DiceThemeType = {
  DEFAULT: 'default',
  ROCK: 'rock',
  RUST: 'rust',
  SMOOTH: 'smooth',
} as const;

export type DiceThemeType = (typeof DiceThemeType)[keyof typeof DiceThemeType];

export interface DiceTheme {
  color?: string;
  type?: DiceThemeType;
}
