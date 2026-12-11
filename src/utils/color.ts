import type { ComputedPalette, DesignTokens } from '../types/studio';

function parseHex(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const expanded =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean.padEnd(6, '0').slice(0, 6);
  const r = parseInt(expanded.slice(0, 2), 16) || 0;
  const g = parseInt(expanded.slice(2, 4), 16) || 0;
  const b = parseInt(expanded.slice(4, 6), 16) || 0;
  return [r, g, b];
}

function toHex(rgb: [number, number, number]): string {
  return (
    '#' +
    rgb
      .map((channel) =>
        Math.max(0, Math.min(255, Math.round(channel)))
          .toString(16)
          .padStart(2, '0')
      )
      .join('')
  );
}

export function luminance(hex: string): number {
  const [r, g, b] = parseHex(hex).map((v) => {
    const s = v / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(hexA: string, hexB: string): number {
  const lA = luminance(hexA);
  const lB = luminance(hexB);
  const lighter = Math.max(lA, lB);
  const darker = Math.min(lA, lB);
  return (lighter + 0.05) / (darker + 0.05);
}

export function bestInkFor(surfaceHex: string): '#111111' | '#ffffff' {
  return contrastRatio('#111111', surfaceHex) > contrastRatio('#ffffff', surfaceHex)
    ? '#111111'
    : '#ffffff';
}

export function mixHex(hexA: string, hexB: string, ratioB: number): string {
  const a = parseHex(hexA);
  const b = parseHex(hexB);
  return toHex([
    a[0] * (1 - ratioB) + b[0] * ratioB,
    a[1] * (1 - ratioB) + b[1] * ratioB,
    a[2] * (1 - ratioB) + b[2] * ratioB,
  ]);
}

export function ensureAccessibleColor(
  desiredHex: string,
  surfaceHex: string,
  targetRatio = 4.5
): string {
  if (contrastRatio(desiredHex, surfaceHex) >= targetRatio) {
    return desiredHex.toLowerCase();
  }
  const targetInk = bestInkFor(surfaceHex);
  for (let i = 1; i <= 100; i++) {
    const candidate = mixHex(desiredHex, targetInk, i / 100);
    if (contrastRatio(candidate, surfaceHex) >= targetRatio) {
      return candidate.toLowerCase();
    }
  }
  return targetInk;
}

export function computeAccessiblePalette(tokens: DesignTokens): ComputedPalette {
  const bg = tokens.backgroundColor.toLowerCase();
  const isDark = luminance(bg) < 0.2;

  // Enforce AAA (>= 7:1) foreground text contrast on both light and dark surfaces
  const fg = ensureAccessibleColor(tokens.textColor, bg, 7);

  // Keep true vibrant brand accent (e.g. Swiggy Orange #FC8019) unified across fills,
  // eyebrow labels, and tinted badges so one orange tone stays consistent everywhere.
  const brandFill = tokens.accentColor.toLowerCase();
  const onAccent = bestInkFor(brandFill);

  // Preserve the brand hue directly unless visibility drops below 2.2:1 (e.g. pale yellow on white)
  const safeAccentText =
    contrastRatio(brandFill, bg) >= 2.2
      ? brandFill
      : ensureAccessibleColor(brandFill, bg, 4.5);

  // Calibrated surface pairing within <= 12% dark brightness delta / <= 7% light brightness delta
  const tint = isDark ? mixHex(brandFill, bg, 0.84) : mixHex(brandFill, bg, 0.92);
  const tintInk =
    contrastRatio(brandFill, tint) >= 2.1
      ? brandFill
      : ensureAccessibleColor(brandFill, tint, 4.5);

  const muted = ensureAccessibleColor(mixHex(fg, bg, isDark ? 0.34 : 0.36), bg, 4.5);
  const border = isDark ? mixHex(bg, '#ffffff', 0.14) : mixHex(fg, bg, 0.915);
  const soft = isDark ? mixHex(bg, '#ffffff', 0.065) : mixHex(fg, bg, 0.962);
  const placeholder = isDark ? mixHex(bg, '#ffffff', 0.09) : mixHex(fg, bg, 0.95);

  return {
    isDark,
    fg,
    bg,
    accent: brandFill,
    safeAccent: brandFill,
    safeAccentText,
    onAccent,
    muted,
    border,
    tint,
    tintInk,
    soft,
    placeholder,
    ratios: {
      textOnSurface: contrastRatio(fg, bg),
      accentOnSurface: contrastRatio(safeAccentText, bg),
      onAccentLabel: contrastRatio(onAccent, brandFill),
      tintLabel: contrastRatio(tintInk, tint),
    },
  };
}

export const SWIGGY_ORANGE = '#fc8019';

export const COLOR_PRESETS = [
  { name: 'Swiggy Orange (Light)', accent: '#fc8019', text: '#1d1d1f', bg: '#ffffff', mode: 'light' },
  { name: 'OLED Black (Dark)', accent: '#fc8019', text: '#f5f5f7', bg: '#000000', mode: 'dark' },
  { name: 'Apple Slate (Dark)', accent: '#fc8019', text: '#f5f5f7', bg: '#1c1c1e', mode: 'dark' },
  { name: 'Midnight Blue (Dark)', accent: '#38bdf8', text: '#f1f5f9', bg: '#0b1120', mode: 'dark' },
  { name: 'Apple Blue (Light)', accent: '#0071e3', text: '#1d1d1f', bg: '#ffffff', mode: 'light' },
  { name: 'Monochrome (Light)', accent: '#1d1d1f', text: '#1d1d1f', bg: '#ffffff', mode: 'light' },
] as const;

export const SURFACE_MODES = [
  { id: 'light', label: 'Light', bg: '#ffffff', text: '#1d1d1f' },
  { id: 'oled', label: 'OLED', bg: '#000000', text: '#f5f5f7' },
  { id: 'slate', label: 'Slate', bg: '#1c1c1e', text: '#f5f5f7' },
] as const;

export const FONT_OPTIONS = [
  // Sans-Serif
  'Plus Jakarta Sans',
  'Inter',
  'DM Sans',
  'Manrope',
  'Outfit',
  'Sora',
  'Poppins',
  'Space Grotesk',
  'Geist',
  'Work Sans',
  'Figtree',
  'Rubik',
  'Nunito',
  'Lato',
  'Montserrat',
  'Raleway',
  // Serif
  'Playfair Display',
  'Instrument Serif',
  'Fraunces',
  'Lora',
  'Merriweather',
  'Cormorant Garamond',
  'Libre Baskerville',
  'Newsreader',
  'DM Serif Display',
  'Source Serif 4',
  // Display
  'Syne',
  'Bebas Neue',
  'Clash Display',
  'Archivo Black',
  'Righteous',
  'Oswald',
  'Bricolage Grotesque',
  // Handwriting & Script
  'Caveat',
  'Dancing Script',
  'Pacifico',
  'Satisfy',
  'Kalam',
  'Shadows Into Light',
  'Patrick Hand',
  // Monospace
  'JetBrains Mono',
  'Fira Code',
  'Space Mono',
  'IBM Plex Mono',
] as const;

export const APPLE_SWATCHES = [
  '#fc8019',
  '#ff3b30',
  '#ff9500',
  '#ffcc00',
  '#34c759',
  '#00c7be',
  '#0071e3',
  '#5856d6',
  '#af52de',
  '#ff2d55',
  '#a2845e',
  '#8e8e93',
  '#1c1c1e',
  '#1d1d1f',
  '#000000',
  '#ffffff',
] as const;

export const DEFAULT_TOKENS: DesignTokens = {
  headingFont: 'Plus Jakarta Sans',
  bodyFont: 'DM Sans',
  accentColor: '#fc8019',
  textColor: '#1d1d1f',
  backgroundColor: '#ffffff',
  sectionSpacing: 64,
  cornerRadius: 20,
  cardPadding: 24,
  gridGap: 20,
  sectionAnimations: true,
  kineticTypography: true,
  layeredMotion: true,
  textMotion: 'rise',
  iconMotion: 'pop',
  imageMotion: 'zoom',
  motionDuration: 600,
};
