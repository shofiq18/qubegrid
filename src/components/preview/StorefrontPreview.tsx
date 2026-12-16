'use client';

import React, { useMemo } from 'react';
import { useThemeStudio } from '@/context/ThemeStudioContext';
import type { StorefrontSectionId } from '@/types/theme';
import { buildStorefrontCssVariables } from '@/utils/color';
import { StoreHeader } from '@/components/preview/sections/StoreHeader';
import { StoreHero } from '@/components/preview/sections/StoreHero';
import { StoreFeaturedProducts } from '@/components/preview/sections/StoreFeaturedProducts';
import { StoreFooter } from '@/components/preview/sections/StoreFooter';

const SECTION_COMPONENTS: Record<StorefrontSectionId, React.ComponentType> = {
  header: StoreHeader,
  hero: StoreHero,
  featuredProducts: StoreFeaturedProducts,
  footer: StoreFooter,
};

export function StorefrontPreview() {
  const { theme } = useThemeStudio();

  const cssVariables = useMemo(
    () => buildStorefrontCssVariables(theme),
    [theme]
  );

  return (
    <div
      style={{
        ...cssVariables,
        backgroundColor: 'var(--store-secondary)',
        fontFamily: 'var(--store-font-body)',
      }}
      className="@container flex w-full flex-col transition-colors duration-200"
    >
      {theme.sectionOrder.map((sectionId) => {
        const SectionComponent = SECTION_COMPONENTS[sectionId];
        return <SectionComponent key={sectionId} />;
      })}
    </div>
  );
}
