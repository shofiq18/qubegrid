'use client';

import React from 'react';
import { Eye, Monitor, SlidersHorizontal, Smartphone } from 'lucide-react';
import { useThemeStudio } from '@/context/ThemeStudioContext';
import { StudioToolbar } from '@/components/editor/StudioToolbar';
import { CustomizationPanel } from '@/components/editor/CustomizationPanel';
import { PreviewWorkspace } from '@/components/preview/PreviewWorkspace';
import { Toast } from '@/components/ui/Toast';

export function ThemeStudioShell() {
  const { mobilePane, setMobilePane, previewMode, setPreviewMode } =
    useThemeStudio();

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-white text-[#1e1a2c]">
      <StudioToolbar />

      {/* Mobile / Small-Tablet Pane Switcher (< md) */}
      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-[#ede0e9] bg-[#fdf9fc] px-3 py-2 md:hidden">
        <div
          role="tablist"
          aria-label="Studio workspace view"
          className="flex flex-1 items-center gap-1 rounded-[8px] bg-[#f1e6ef] p-[3px]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mobilePane === 'preview'}
            onClick={() => setMobilePane('preview')}
            className={`flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-[6px] px-3 py-1.5 text-[12px] font-bold transition-all ${
              mobilePane === 'preview'
                ? 'bg-white text-[#a71151] shadow-2xs'
                : 'text-[#625c70]'
            }`}
          >
            <Eye className="size-3.5" />
            <span>Preview</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={mobilePane === 'editor'}
            onClick={() => setMobilePane('editor')}
            className={`flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-[6px] px-3 py-1.5 text-[12px] font-bold transition-all ${
              mobilePane === 'editor'
                ? 'bg-white text-[#a71151] shadow-2xs'
                : 'text-[#625c70]'
            }`}
          >
            <SlidersHorizontal className="size-3.5" />
            <span>Customize</span>
          </button>
        </div>

        {mobilePane === 'preview' && (
          <div className="flex items-center gap-1 rounded-[8px] bg-[#f1e6ef] p-[3px]">
            <button
              type="button"
              onClick={() => setPreviewMode('desktop')}
              aria-label="Desktop preview"
              className={`cursor-pointer rounded-[6px] p-1.5 transition-all ${
                previewMode === 'desktop'
                  ? 'bg-white text-[#a71151] shadow-2xs'
                  : 'text-[#625c70]'
              }`}
            >
              <Monitor className="size-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setPreviewMode('mobile')}
              aria-label="Mobile preview"
              className={`cursor-pointer rounded-[6px] p-1.5 transition-all ${
                previewMode === 'mobile'
                  ? 'bg-white text-[#a71151] shadow-2xs'
                  : 'text-[#625c70]'
              }`}
            >
              <Smartphone className="size-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Main Dashboard Body: Single pane switch on < md, side-by-side on md+ */}
      <main className="flex min-h-0 flex-1 flex-col overflow-hidden md:flex-row">
        <div
          className={`${
            mobilePane === 'editor' ? 'flex' : 'hidden'
          } min-h-0 flex-1 flex-col md:flex md:flex-none`}
        >
          <CustomizationPanel />
        </div>

        <div
          className={`${
            mobilePane === 'preview' ? 'flex' : 'hidden'
          } min-h-0 min-w-0 flex-1 flex-col md:flex`}
        >
          <PreviewWorkspace />
        </div>
      </main>

      <Toast />
    </div>
  );
}
