'use client';

import React from 'react';
import { Check, Eye, Globe } from 'lucide-react';
import { useThemeStudio } from '@/context/ThemeStudioContext';
import { slugifyStoreName } from '@/utils/storage';
import { StorefrontPreview } from '@/components/preview/StorefrontPreview';

export function PreviewWorkspace() {
  const { theme, previewMode } = useThemeStudio();
  const isMobile = previewMode === 'mobile';
  const previewDomain = `${slugifyStoreName(theme.general.storeName)}.preview`;

  return (
    <section
      aria-label="Live storefront preview"
      className="flex h-full min-w-0 flex-1 flex-col overflow-hidden bg-[#f9f5f8]"
    >
      {/* Independent Scrollable Preview Canvas */}
      <div
        id="storefront-scroll-container"
        className="studio-scroll flex-1 overflow-y-auto px-3 py-3 sm:px-5 sm:py-4 lg:px-[24px] lg:py-[18px]"
      >
        <div className="mx-auto flex w-full max-w-[1040px] flex-col items-center">
          <div
            className={`flex flex-col overflow-hidden border border-[#ede0e9] bg-white shadow-sm transition-all duration-300 ease-out ${
              isMobile
                ? 'w-full max-w-[390px] rounded-[20px] ring-4 ring-[#ede0e9]/70'
                : 'w-full rounded-[10px]'
            }`}
          >
            {/* Browser Chrome */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-2 border-b border-[#f3e8ee] bg-white px-3 py-[7px]">
              <div className="flex shrink-0 items-center gap-[4px]">
                <span className="size-[6px] rounded-full bg-[#e7cddf]" />
                <span className="size-[6px] rounded-full bg-[#e7cddf]" />
                <span className="size-[6px] rounded-full bg-[#e7cddf]" />
              </div>

              <div className="flex min-w-0 items-center gap-[5px] rounded-[5px] bg-[#f8f1f7] px-3 py-[3px] sm:px-[32px]">
                <Globe className="size-[11px] shrink-0 text-[#625c70]" />
                <span className="truncate text-[10px] font-medium text-[#625c70]">
                  {previewDomain}
                </span>
              </div>

              <div className="hidden shrink-0 items-center gap-1 text-[10px] font-medium text-[#625c70] sm:flex">
                <Eye className="size-[11px] text-[#c21862]" />
                <span>Preview</span>
              </div>
            </div>

            {/* Live Storefront Content */}
            <StorefrontPreview />
          </div>
        </div>
      </div>

      {/* Pinned Preview Bottom Status Bar */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-[#ede0e9] bg-[#f9f5f8] px-3 py-[8px] text-[10px] text-[#625c70] sm:px-[24px] sm:text-[11px]">
        <div className="flex items-center gap-[6px]">
          <Check className="size-[12px] shrink-0 text-[#236748]" />
          <span className="sm:hidden">Preview only</span>
          <span className="hidden sm:inline">
            Preview only · Double-click any section to jump to its settings
          </span>
        </div>
        <span className="shrink-0 font-medium">
          {isMobile ? 'Mobile (390px)' : 'Desktop viewport'}
        </span>
      </div>
    </section>
  );
}
