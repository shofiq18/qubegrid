export type EditorTabId =
  | 'general'
  | 'header'
  | 'hero'
  | 'featuredProducts'
  | 'footer';

export type StorefrontSectionId =
  | 'header'
  | 'hero'
  | 'featuredProducts'
  | 'footer';

export type PreviewMode = 'desktop' | 'mobile';

export type FontOptionId =
  | 'playfair'
  | 'cormorant'
  | 'lora'
  | 'dmSans'
  | 'plusJakarta'
  | 'inter';

export interface FontOption {
  id: FontOptionId;
  label: string;
  cssVariable: string;
  fallbackStack: string;
  category: 'Serif' | 'Sans-serif';
}

export interface NavLinkItem {
  id: string;
  label: string;
  url: string;
}

export interface SocialLinkItem {
  id: string;
  label: string;
  url: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  price: number;
  imageUrl: string;
  description: string;
}

export interface GeneralSettings {
  storeName: string;
  primaryColor: string;
  secondaryColor: string;
  font: FontOptionId;
}

export interface HeaderSettings {
  showAnnouncementBar: boolean;
  announcementText: string;
  logoUrl: string;
  navLinks: NavLinkItem[];
}

export interface HeroSettings {
  enabled: boolean;
  heading: string;
  subheading: string;
  backgroundImageUrl: string;
  buttonText: string;
  buttonUrl: string;
}

export interface FeaturedProductsSettings {
  enabled: boolean;
  sectionHeading: string;
  productsToDisplay: number;
  selectedProductIds: string[];
}

export interface FooterSettings {
  description: string;
  socialLinks: SocialLinkItem[];
  copyrightText: string;
}

export interface ThemeConfig {
  general: GeneralSettings;
  header: HeaderSettings;
  hero: HeroSettings;
  featuredProducts: FeaturedProductsSettings;
  footer: FooterSettings;
  sectionOrder: StorefrontSectionId[];
}

export interface ThemeHistoryState {
  past: ThemeConfig[];
  present: ThemeConfig;
  future: ThemeConfig[];
  savedSnapshot: ThemeConfig;
  lastSavedAt: string | null;
}

export interface SelectOption {
  label: string;
  value: string | number;
}

export type FieldType =
  | 'text'
  | 'textarea'
  | 'color'
  | 'select'
  | 'toggle'
  | 'image'
  | 'link-list'
  | 'product-checklist';

export interface BaseFieldSchema {
  id: string;
  name: string;
  label: string;
  type: FieldType;
  helperText?: string;
  placeholder?: string;
}

export interface TextFieldSchema extends BaseFieldSchema {
  type: 'text' | 'textarea';
  rows?: number;
}

export interface ColorFieldSchema extends BaseFieldSchema {
  type: 'color';
  groupWith?: string;
}

export interface SelectFieldSchema extends BaseFieldSchema {
  type: 'select';
  options: SelectOption[];
  valueType?: 'string' | 'number';
}

export interface ToggleFieldSchema extends BaseFieldSchema {
  type: 'toggle';
  description: string;
}

export interface ImageFieldSchema extends BaseFieldSchema {
  type: 'image';
  uploadLabel?: string;
}

export interface LinkListFieldSchema extends BaseFieldSchema {
  type: 'link-list';
  addButtonLabel: string;
  defaultLabel: string;
  defaultUrl: string;
}

export interface ProductChecklistFieldSchema extends BaseFieldSchema {
  type: 'product-checklist';
  maxCountFieldName: string;
}

export type FormFieldSchema =
  | TextFieldSchema
  | ColorFieldSchema
  | SelectFieldSchema
  | ToggleFieldSchema
  | ImageFieldSchema
  | LinkListFieldSchema
  | ProductChecklistFieldSchema;

export interface SectionFormSchema {
  tabId: EditorTabId;
  title: string;
  subtitle: string;
  fields: FormFieldSchema[];
  infoNote?: {
    title: string;
    lines: string[];
  };
}
