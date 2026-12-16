import { DEFAULT_THEME_CONFIG } from '@/data/defaultTheme';
import type { StorefrontSectionId, ThemeConfig } from '@/types/theme';

const STORAGE_KEY = 'qubegrid_theme_studio_v1';

interface StoredThemePayload {
  theme: ThemeConfig;
  savedAt: string;
}

const VALID_SECTIONS: StorefrontSectionId[] = [
  'header',
  'hero',
  'featuredProducts',
  'footer',
];

export function sanitizeThemeConfig(raw: Partial<ThemeConfig> | null): ThemeConfig {
  if (!raw || typeof raw !== 'object') {
    return structuredClone(DEFAULT_THEME_CONFIG);
  }

  const rawOrder = Array.isArray(raw.sectionOrder) ? raw.sectionOrder : [];
  const validOrder = rawOrder.filter((id): id is StorefrontSectionId =>
    VALID_SECTIONS.includes(id)
  );
  const missingSections = VALID_SECTIONS.filter((id) => !validOrder.includes(id));

  return {
    general: {
      ...DEFAULT_THEME_CONFIG.general,
      ...(raw.general ?? {}),
    },
    header: {
      ...DEFAULT_THEME_CONFIG.header,
      ...(raw.header ?? {}),
      navLinks: Array.isArray(raw.header?.navLinks)
        ? raw.header.navLinks
        : DEFAULT_THEME_CONFIG.header.navLinks,
    },
    hero: {
      ...DEFAULT_THEME_CONFIG.hero,
      ...(raw.hero ?? {}),
    },
    featuredProducts: {
      ...DEFAULT_THEME_CONFIG.featuredProducts,
      ...(raw.featuredProducts ?? {}),
      selectedProductIds: Array.isArray(raw.featuredProducts?.selectedProductIds)
        ? raw.featuredProducts.selectedProductIds
        : DEFAULT_THEME_CONFIG.featuredProducts.selectedProductIds,
    },
    footer: {
      ...DEFAULT_THEME_CONFIG.footer,
      ...(raw.footer ?? {}),
      socialLinks: Array.isArray(raw.footer?.socialLinks)
        ? raw.footer.socialLinks
        : DEFAULT_THEME_CONFIG.footer.socialLinks,
    },
    sectionOrder: [...validOrder, ...missingSections],
  };
}

export function loadThemeFromStorage(): StoredThemePayload | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredThemePayload>;
    if (!parsed.theme) return null;
    return {
      theme: sanitizeThemeConfig(parsed.theme),
      savedAt: parsed.savedAt ?? new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function saveThemeToStorage(theme: ThemeConfig): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const savedAt = new Date().toISOString();
    const payload: StoredThemePayload = { theme, savedAt };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    return savedAt;
  } catch {
    return null;
  }
}

export function slugifyStoreName(name: string): string {
  const slug = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return slug || 'my-store';
}
