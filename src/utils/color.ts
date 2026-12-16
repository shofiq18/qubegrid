import type { CSSProperties } from 'react';
import { FONT_OPTIONS } from '@/data/defaultTheme';
import type { ThemeConfig } from '@/types/theme';

const HEX_REGEX = /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/;

export function normalizeHex(color: string, fallback = '#C21862'): string {
  const trimmed = color.trim();
  if (!HEX_REGEX.test(trimmed)) return fallback;
  if (trimmed.length === 4) {
    const [, r, g, b] = trimmed;
    return `#${r}${r}${g}${g}${b}${b}`.toUpperCase();
  }
  return trimmed.toUpperCase();
}

export function isValidHex(color: string): boolean {
  return HEX_REGEX.test(color.trim());
}

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const normalized = normalizeHex(hex);
  const intVal = parseInt(normalized.slice(1), 16);
  return {
    r: (intVal >> 16) & 255,
    g: (intVal >> 8) & 255,
    b: intVal & 255,
  };
}

function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  return (
    '#' +
    [clamp(r), clamp(g), clamp(b)]
      .map((val) => val.toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase()
  );
}

export function mixColors(hexA: string, hexB: string, weightA: number): string {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  const w = Math.max(0, Math.min(1, weightA));
  return rgbToHex(
    a.r * w + b.r * (1 - w),
    a.g * w + b.g * (1 - w),
    a.b * w + b.b * (1 - w)
  );
}

export function getContrastText(bgHex: string): '#FFFFFF' | '#201A2D' {
  const { r, g, b } = hexToRgb(bgHex);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.62 ? '#201A2D' : '#FFFFFF';
}

export function buildStorefrontCssVariables(theme: ThemeConfig): CSSProperties {
  const primary = normalizeHex(theme.general.primaryColor, '#C21862');
  const secondary = normalizeHex(theme.general.secondaryColor, '#FFF9FB');

  const primaryDeep = mixColors(primary, '#1E0E18', 0.72);
  const primarySoft = mixColors(primary, '#FFFFFF', 0.14);
  const primaryPanel = mixColors(primary, '#FFFFFF', 0.17);
  const primaryBorder = mixColors(primary, '#FFFFFF', 0.22);
  const footerSurface = mixColors(primary, '#1F111A', 0.24);
  const footerBottom = mixColors(primary, '#160B12', 0.18);
  const footerSubtle = mixColors(primary, '#FFFFFF', 0.24);
  const newsletterBg = mixColors(secondary, '#DCEEF8', 0.38);

  const fontOption =
    FONT_OPTIONS.find((item) => item.id === theme.general.font) ??
    FONT_OPTIONS[0];

  return {
    '--store-primary': primary,
    '--store-primary-deep': primaryDeep,
    '--store-primary-soft': primarySoft,
    '--store-primary-panel': primaryPanel,
    '--store-primary-border': primaryBorder,
    '--store-primary-contrast': getContrastText(primary),
    '--store-secondary': secondary,
    '--store-secondary-contrast': getContrastText(secondary),
    '--store-footer-bg': footerSurface,
    '--store-footer-bottom': footerBottom,
    '--store-footer-muted': footerSubtle,
    '--store-newsletter-bg': newsletterBg,
    '--store-font-display': `${fontOption.cssVariable}, ${fontOption.fallbackStack}`,
    '--store-font-body': 'var(--font-dm-sans), "DM Sans", system-ui, sans-serif',
  } as CSSProperties;
}
