export type GoalKey =
  | 'all'
  | 'intro'
  | 'trust'
  | 'explain'
  | 'showcase'
  | 'convert'
  | 'compare'
  | 'content'
  | 'support'
  | 'navigate';

export type AnimationType = 'none' | 'fade' | 'slide' | 'scale' | 'blur' | 'stagger';

export type ViewportWidth = '100%' | '768px' | '390px';

export type TextMotionType = 'rise' | 'fade' | 'none';
export type IconMotionType = 'pop' | 'turn' | 'none';
export type ImageMotionType = 'zoom' | 'rise' | 'none';

export type VariantIndex = 0 | 1 | 2;

export interface DesignTokens {
  headingFont: string;
  bodyFont: string;
  accentColor: string;
  textColor: string;
  backgroundColor: string;
  sectionSpacing: number;
  cornerRadius: number;
  cardPadding: number;
  gridGap: number;
  sectionAnimations: boolean;
  kineticTypography: boolean;
  layeredMotion: boolean;
  textMotion: TextMotionType;
  iconMotion: IconMotionType;
  imageMotion: ImageMotionType;
  motionDuration: number;
}

export interface ComputedPalette {
  isDark: boolean;
  fg: string;
  bg: string;
  accent: string;
  safeAccent: string;
  safeAccentText: string;
  onAccent: string;
  muted: string;
  border: string;
  tint: string;
  tintInk: string;
  soft: string;
  placeholder: string;
  ratios: {
    textOnSurface: number;
    accentOnSurface: number;
    onAccentLabel: number;
    tintLabel: number;
  };
}

export interface LayoutMeta {
  id: string;
  index: number;
  numberLabel: string;
  name: string;
  category: string;
  goal: Exclude<GoalKey, 'all'>;
  defaultAnimation: AnimationType;
  description: string;
  interactions: string;
  wordCounts: string[];
  sectionTitle?: string;
}

export interface ComposerItem {
  uid: string;
  layoutId: string;
  variant: VariantIndex;
}

export interface AuditIssue {
  layoutId: string;
  layoutNumber: string;
  layoutName: string;
  severity: 'warn' | 'pass';
  message: string;
}

export type ActiveModalType = 'login' | 'demo' | 'lightbox' | null;

export interface LightboxState {
  index: number;
  items: { label: string; src?: string }[];
}
