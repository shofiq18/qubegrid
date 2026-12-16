import type { FontOption, ThemeConfig } from '@/types/theme';

export const FONT_OPTIONS: FontOption[] = [
  {
    id: 'playfair',
    label: 'Playfair Display',
    cssVariable: 'var(--font-playfair)',
    fallbackStack: '"Playfair Display", Georgia, serif',
    category: 'Serif',
  },
  {
    id: 'cormorant',
    label: 'Cormorant Garamond',
    cssVariable: 'var(--font-cormorant)',
    fallbackStack: '"Cormorant Garamond", Georgia, serif',
    category: 'Serif',
  },
  {
    id: 'lora',
    label: 'Lora',
    cssVariable: 'var(--font-lora)',
    fallbackStack: '"Lora", Georgia, serif',
    category: 'Serif',
  },
  {
    id: 'dmSans',
    label: 'DM Sans',
    cssVariable: 'var(--font-dm-sans)',
    fallbackStack: '"DM Sans", system-ui, sans-serif',
    category: 'Sans-serif',
  },
  {
    id: 'plusJakarta',
    label: 'Plus Jakarta Sans',
    cssVariable: 'var(--font-plus-jakarta)',
    fallbackStack: '"Plus Jakarta Sans", system-ui, sans-serif',
    category: 'Sans-serif',
  },
  {
    id: 'inter',
    label: 'Inter',
    cssVariable: 'var(--font-inter)',
    fallbackStack: '"Inter", system-ui, sans-serif',
    category: 'Sans-serif',
  },
];

export const DEFAULT_THEME_CONFIG: ThemeConfig = {
  general: {
    storeName: 'Roselle Beauty',
    primaryColor: '#C21862',
    secondaryColor: '#FFF9FB',
    font: 'playfair',
  },
  header: {
    showAnnouncementBar: true,
    announcementText: 'Salon care & beauty essentials',
    logoUrl: '',
    navLinks: [
      { id: 'nav-home', label: 'Home', url: '#store-home' },
      { id: 'nav-shop', label: 'Shop', url: '#store-products' },
      { id: 'nav-salon', label: 'The Salon', url: '#store-footer' },
    ],
  },
  hero: {
    enabled: true,
    heading: 'Your moment\nto glow.',
    subheading: 'Salon care and beauty essentials, all in one place.',
    backgroundImageUrl: '/images/roselle-salon.png',
    buttonText: 'Shop the beauty edit',
    buttonUrl: '#store-products',
  },
  featuredProducts: {
    enabled: true,
    sectionHeading: 'Salon favorites',
    productsToDisplay: 3,
    selectedProductIds: [
      'restorative-hair-mask',
      'rose-body-wash',
      'everyday-makeup-kit',
    ],
  },
  footer: {
    description: 'Salon care and thoughtfully chosen beauty essentials.',
    socialLinks: [
      { id: 'social-ig', label: 'Instagram', url: 'https://www.instagram.com/' },
      { id: 'social-pin', label: 'Pinterest', url: 'https://www.pinterest.com/' },
    ],
    copyrightText: '© 2026 Roselle Beauty. All rights reserved.',
  },
  sectionOrder: ['header', 'hero', 'featuredProducts', 'footer'],
};

export interface ColorPreset {
  name: string;
  primary: string;
  secondary: string;
}

export const THEME_COLOR_PRESETS: ColorPreset[] = [
  { name: 'Roselle Rose', primary: '#C21862', secondary: '#FFF9FB' },
  { name: 'Botanical Sage', primary: '#2D6A4F', secondary: '#F7FBF8' },
  { name: 'Midnight Plum', primary: '#6B21A8', secondary: '#FAF7FF' },
  { name: 'Warm Terracotta', primary: '#B45309', secondary: '#FFFBF5' },
];
