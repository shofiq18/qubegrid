'use client';

import { useState } from 'react';
import {
  Box,
  Monitor,
  Redo2,
  RotateCcw,
  Save,
  Smartphone,
  Undo2,
} from 'lucide-react';
import { useThemeStudio } from '@/context/ThemeStudioContext';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';

export function StudioToolbar() {
  const {
    previewMode,
    setPreviewMode,
    canUndo,
    canRedo,
    isDirty,
    isModifiedFromDefault,
    lastSavedAt,
    undo,
    redo,
    saveTheme,
    discardChanges,
    resetToDefault,
  } = useThemeStudio();

  const [confirmMode, setConfirmMode] = useState<'discard' | 'reset' | null>(
    null
  );

  const isMobile = previewMode === 'mobile';

  const statusBadge = isDirty
    ? {
        bg: 'bg-[#fef3c7]',
        dot: 'bg-[#b45309]',
        text: 'text-[#92400e]',
        label: 'Unsaved changes',
      }
    : {
        bg: 'bg-[#edf6f1]',
        dot: 'bg-[#236748]',
        text: 'text-[#236748]',
        label: lastSavedAt ? 'Saved locally' : 'Default theme',
      };

  return (
    <>
      <header className="z-30 flex h-[56px] w-full shrink-0 items-center justify-between gap-2 border-b border-[#ede0e9] bg-white px-3 sm:h-[58px] sm:gap-3 sm:px-[20px]">
        {/* Left: Brand & Persistence Status */}
        <div className="flex min-w-0 items-center gap-2 sm:gap-[12px]">
          <div className="flex items-center gap-2">
            <div className="flex size-[30px] shrink-0 items-center justify-center rounded-[8px] bg-[#c21862] text-white shadow-xs sm:size-[32px]">
              <Box className="size-[16px] sm:size-[17px]" strokeWidth={2.2} />
            </div>
            <span className="truncate text-[15px] font-bold tracking-tight text-[#1e1a2c] sm:text-[18px]">
              QubeGrid
            </span>
          </div>

          <div className="hidden h-[20px] w-px bg-[#ede0e9] md:block" />

          <span className="hidden text-[13px] font-bold text-[#1e1a2c] md:inline">
            Theme Studio
          </span>

          <div
            className={`hidden items-center gap-[6px] rounded-[20px] px-[9px] py-[4px] xl:flex ${statusBadge.bg}`}
          >
            <span className={`size-[6px] rounded-full ${statusBadge.dot}`} />
            <span className={`text-[11px] font-bold ${statusBadge.text}`}>
              {statusBadge.label}
            </span>
          </div>

          {/* Compact status dot on tablet/mobile */}
          <span
            title={statusBadge.label}
            className={`size-[7px] shrink-0 rounded-full xl:hidden ${statusBadge.dot}`}
          />
        </div>

        {/* Center: Live Indicator + Viewport Switcher (visible on md+ where sidebar & preview are side-by-side) */}
        <div className="hidden items-center gap-2.5 md:flex">
          <div className="hidden items-center gap-[5px] rounded-[20px] bg-[#e7f5ed] px-[9px] py-[4px] lg:flex">
            <span className="size-[6px] animate-pulse rounded-full bg-[#236748]" />
            <span className="text-[11px] font-bold text-[#236748]">Live</span>
          </div>

          <div
            role="group"
            aria-label="Preview viewport mode"
            className="flex items-center gap-[3px] rounded-[8px] bg-[#f1e6ef] p-[3px]"
          >
            <button
              type="button"
              onClick={() => setPreviewMode('desktop')}
              className={`flex cursor-pointer items-center gap-[5px] rounded-[6px] px-[9px] py-[4.5px] text-[11px] font-bold transition-all duration-200 ${
                !isMobile
                  ? 'bg-white text-[#a71151] shadow-2xs'
                  : 'text-[#625c70] hover:text-[#1e1a2c]'
              }`}
            >
              <Monitor className="size-[13px]" />
              <span>Desktop</span>
            </button>

            <button
              type="button"
              onClick={() => setPreviewMode('mobile')}
              className={`flex cursor-pointer items-center gap-[5px] rounded-[6px] px-[9px] py-[4.5px] text-[11px] font-bold transition-all duration-200 ${
                isMobile
                  ? 'bg-white text-[#a71151] shadow-2xs'
                  : 'text-[#625c70] hover:text-[#1e1a2c]'
              }`}
            >
              <Smartphone className="size-[13px]" />
              <span>Mobile</span>
            </button>
          </div>
        </div>

        {/* Right: History & Theme Actions */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-[8px]">
          <button
            type="button"
            onClick={undo}
            disabled={!canUndo}
            title="Undo (Ctrl+Z)"
            aria-label="Undo"
            className="flex size-[28px] cursor-pointer items-center justify-center rounded-[7px] text-[#1e1a2c] transition-colors hover:bg-[#f9f5f8] disabled:cursor-not-allowed disabled:opacity-35 sm:size-[30px]"
          >
            <Undo2 className="size-[15px] sm:size-[16px]" />
          </button>

          <button
            type="button"
            onClick={redo}
            disabled={!canRedo}
            title="Redo (Ctrl+Y)"
            aria-label="Redo"
            className="flex size-[28px] cursor-pointer items-center justify-center rounded-[7px] text-[#1e1a2c] transition-colors hover:bg-[#f9f5f8] disabled:cursor-not-allowed disabled:opacity-35 sm:size-[30px]"
          >
            <Redo2 className="size-[15px] sm:size-[16px]" />
          </button>

          <div className="mx-0.5 h-[18px] w-px bg-[#ede0e9] sm:h-[20px]" />

          {isModifiedFromDefault && (
            <button
              type="button"
              onClick={() => setConfirmMode('reset')}
              title="Reset to default Roselle Beauty theme"
              aria-label="Reset to default theme"
              className="hidden cursor-pointer items-center gap-1.5 rounded-[7px] border border-[#ede0e9] bg-white px-[10px] py-[6.5px] text-[12px] font-bold text-[#625c70] transition-colors hover:bg-[#f9f5f8] hover:text-[#1e1a2c] lg:flex"
            >
              <RotateCcw className="size-[13px]" />
              <span>Reset</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setConfirmMode('discard')}
            disabled={!isDirty}
            className="cursor-pointer rounded-[7px] border border-[#ede0e9] bg-white px-2.5 py-[5.5px] text-[11px] font-bold text-[#1e1a2c] transition-colors hover:bg-[#f9f5f8] disabled:cursor-not-allowed disabled:opacity-45 sm:px-[11px] sm:py-[6.5px] sm:text-[12px]"
          >
            Discard
          </button>

          <button
            type="button"
            onClick={saveTheme}
            className="flex cursor-pointer items-center gap-1.5 rounded-[7px] bg-[#c21862] px-2.5 py-[5.5px] text-[11px] font-bold text-white shadow-xs transition-colors hover:bg-[#a71151] sm:px-[12px] sm:py-[6.5px] sm:text-[12px]"
          >
            <Save className="size-[13px] sm:size-[14px]" />
            <span className="sm:hidden">Save</span>
            <span className="hidden sm:inline">Save theme</span>
          </button>
        </div>
      </header>

      <ConfirmDialog
        open={confirmMode === 'discard'}
        title="Discard unsaved changes?"
        description="Your recent customizations have not been saved yet. Discarding will revert the storefront preview back to the last saved theme."
        confirmLabel="Discard changes"
        onConfirm={() => {
          discardChanges();
          setConfirmMode(null);
        }}
        onCancel={() => setConfirmMode(null)}
      />

      <ConfirmDialog
        open={confirmMode === 'reset'}
        title="Reset to default theme?"
        description="This will restore the original Roselle Beauty storefront colors, copy, and section order. You can undo this action if needed."
        confirmLabel="Reset to default"
        onConfirm={() => {
          resetToDefault();
          setConfirmMode(null);
        }}
        onCancel={() => setConfirmMode(null)}
      />
    </>
  );
}
