'use client';

import React, { useEffect } from 'react';
import { AlertTriangle, X } from 'lucide-react';

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = 'Discard changes',
  cancelLabel = 'Keep editing',
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCancel();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1e1a2c]/45 p-4 backdrop-blur-[2px] animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
    >
      <div className="w-full max-w-md rounded-[14px] border border-[#ede0e9] bg-white p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-[#fbe5ef] text-[#c21862]">
              <AlertTriangle className="size-5" />
            </div>
            <div>
              <h2
                id="confirm-dialog-title"
                className="text-[16px] font-bold text-[#1e1a2c]"
              >
                {title}
              </h2>
              <p className="mt-1 text-[13px] leading-relaxed text-[#625c70]">
                {description}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close dialog"
            className="rounded-[6px] p-1 text-[#625c70] transition-colors hover:bg-[#f9f5f8] hover:text-[#1e1a2c]"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="cursor-pointer rounded-[8px] border border-[#ede0e9] bg-white px-4 py-2 text-[12px] font-bold text-[#1e1a2c] transition-colors hover:bg-[#f9f5f8]"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="cursor-pointer rounded-[8px] bg-[#c21862] px-4 py-2 text-[12px] font-bold text-white transition-colors hover:bg-[#a71151]"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
