# QubeGrid — Theme Customization Interface

An interactive ecommerce storefront theme customization studio built with **Next.js (App Router)**, **React**, **TypeScript**, and **Tailwind CSS**. Designed around the **Roselle Beauty** storefront concept, it lets merchants customize global branding, header, hero, featured products, and footer sections with an instant live Desktop and Mobile preview.

---

## Features Implemented

### Core Requirements
- **Two-Pane Customization Dashboard**
  - **Left Panel**: Tabbed customization controls (`General`, `Header`, `Hero Section`, `Featured Products`, `Footer`).
  - **Right Workspace**: Live storefront preview inside a browser/device frame with instant updates (no page refresh).
- **Section Customization**
  - **General**: Store name, Primary & Secondary color pickers + hex inputs + curated presets, Storefront font selector (`Playfair Display`, `Cormorant Garamond`, `Lora`, `DM Sans`, `Plus Jakarta Sans`, `Inter`).
  - **Header**: Logo URL + local image upload (with styled monogram fallback), editable navigation menu items (add/edit/remove), announcement bar show/hide toggle & text.
  - **Hero Section**: Enable/disable section toggle, multi-line heading (second line in accent italic), subheading, background image URL + local image upload, CTA button text & URL.
  - **Featured Products**: Enable/disable section toggle, section heading, number of products to display (`1–5`), product checklist from predefined catalog (`Restorative Hair Mask`, `Rose Body Wash`, `Everyday Makeup Kit`, `Hydrating Face Serum`, `Soft Finish Lip Balm`).
  - **Footer**: Footer description, dynamic social media links (add/edit/remove), copyright text.
- **Live Preview & Dynamic CSS Variables**
  - Scoped CSS variables (`--store-primary`, `--store-secondary`, `--store-primary-soft`, `--store-primary-panel`, `--store-footer-bg`, `--store-font-display`, etc.) update the storefront theme dynamically without affecting the editor UI.
  - **Desktop & Mobile (`390px`)** viewport switching, interactive mobile navigation drawer, interactive bag counter, and newsletter form feedback.
  - Disabled sections (`Hero Section`, `Featured Products`) disappear cleanly from the preview.

### Bonus Challenges Implemented
- **Undo / Redo History**: Reducer-backed history stack (`past`, `present`, `future`) with toolbar controls and keyboard shortcuts (`Ctrl/Cmd + Z`, `Ctrl/Cmd + Y`, `Ctrl/Cmd + Shift + Z`).
- **Drag-and-Drop Section Reordering**: Reorder storefront sections (`Header`, `Hero Section`, `Featured Products`, `Footer`) directly from the sidebar tabs.
- **Local Image Upload Preview**: Choose local images for Header Logo and Hero Background using `FileReader` (`readAsDataURL`) with instant preview and `localStorage` persistence.
- **Reusable Dynamic Form Renderer**: Declarative schema-driven `<DynamicFormRenderer />` (`src/data/formSchemas.ts`) rendering `text`, `textarea`, `color`, `select`, `toggle`, `image`, `link-list`, and `product-checklist` controls.
- **Smooth Viewport Transitions**: Animated width, border-radius, and device frame transition when toggling between Desktop and Mobile preview modes.
- **Confirmation Dialogs**: Accessible modal confirmation before discarding unsaved edits or resetting to the default theme.

---

## Component Architecture & State Management

```text
src/
├── types/theme.ts                 # Domain models, FormFieldSchema unions, History state types
├── data/
│   ├── defaultTheme.ts            # Initial Roselle Beauty config, font options, color presets
│   ├── mockProducts.ts            # Predefined 5-product catalog
│   └── formSchemas.ts             # Declarative UI schemas per section tab
├── utils/
│   ├── color.ts                   # Hex normalization, color mixing, CSS variable generator
│   └── storage.ts                 # Safe localStorage read/write/sanitization & slug helper
├── hooks/
│   └── useThemeHistory.ts         # useReducer state machine (undo/redo, save, discard, reorder)
├── context/
│   └── ThemeStudioContext.tsx     # Studio context (activeTab, previewMode, bagCount, shortcuts, toast)
└── components/
    ├── ui/                        # Reusable Switch, ConfirmDialog, Toast
    ├── editor/                    # StudioToolbar, CustomizationPanel, SectionTabs, DynamicFormRenderer
    └── preview/                   # PreviewWorkspace, StorefrontPreview + sections (Header, Hero, FeaturedProducts, Footer)
```

### How State Management Works
1. **Single Source of Truth (`useThemeHistory`)**: All storefront configuration lives in a typed `ThemeConfig` object managed by a `useReducer` history machine (`past`, `present`, `future`, `savedSnapshot`).
2. **Dirty Tracking & Persistence**: Comparing `present` against `savedSnapshot` drives the toolbar status badge (`Default theme` / `Saved locally` / `Unsaved changes`) and enables `Discard`. Clicking **Save theme** (or `Ctrl/Cmd + S`) persists the state to `localStorage` (`qubegrid_theme_studio_v1`), and hydrates safely on mount via `useEffect` to prevent SSR hydration mismatches.
3. **Scoped Dynamic Theming**: `buildStorefrontCssVariables(theme)` computes harmonious surface, panel, border, contrast, and footer shades from `primaryColor` and `secondaryColor`, injecting them as inline CSS variables on `<StorefrontPreview />` so every storefront section responds instantly without re-theming the editor chrome.

---

## Getting Started

### Prerequisites
- Node.js `>= 20`
- npm `>= 10`

### Setup & Run Locally
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build & Checks
```bash
npx tsc --noEmit
npm run lint
npm run build
```
