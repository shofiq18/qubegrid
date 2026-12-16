'use client';

import React from 'react';
import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';
import { useThemeStudio } from '@/context/ThemeStudioContext';

export function Toast() {
  const { toast, dismissToast } = useThemeStudio();

  if (!toast) return null;

  const icon =
    toast.tone === 'success' ? (
      <CheckCircle2 className="size-4 shrink-0 text-[#236748]" />
    ) : toast.tone === 'warning' ? (
      <AlertCircle className="size-4 shrink-0 text-[#b45309]" />
    ) : (
      <Info className="size-4 shrink-0 text-[#a71151]" />
    );

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 right-4 z-50 flex items-center justify-between gap-2.5 rounded-[10px] border border-[#ede0e9] bg-white px-4 py-2.5 shadow-lg transition-all sm:bottom-5 sm:left-auto sm:right-5"
    >
      <div className="flex items-center gap-2.5">
        {icon}
        <span className="text-[12px] font-medium text-[#1e1a2c]">
          {toast.message}
        </span>
      </div>
      <button
        type="button"
        onClick={dismissToast}
        aria-label="Dismiss notification"
        className="ml-1 rounded p-0.5 text-[#625c70] hover:bg-[#f9f5f8] hover:text-[#1e1a2c]"
      >
        <X className="size-3.5" />
      </button>
    </div>
  );
}
