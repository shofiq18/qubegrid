'use client';

import React from 'react';
import { PanelTop, RotateCcw } from 'lucide-react';
import { SECTION_FORM_SCHEMAS } from '@/data/formSchemas';
import { useThemeStudio } from '@/context/ThemeStudioContext';
import { SectionTabs } from '@/components/editor/SectionTabs';
import { DynamicFormRenderer } from '@/components/editor/DynamicFormRenderer';

export function CustomizationPanel() {
  const {
    theme,
    activeTab,
    updateField,
    applyColors,
    isModifiedFromDefault,
    resetToDefault,
  } = useThemeStudio();

  const schema = SECTION_FORM_SCHEMAS[activeTab];
  const sectionValues = theme[activeTab] as unknown as Record<string, unknown>;

  return (
    <aside className="flex h-full w-full shrink-0 flex-col overflow-hidden bg-white md:w-[290px] md:border-r md:border-[#ede0e9] xl:w-[320px]">
      {/* Independent Scrollable Sidebar Content */}
      <div className="studio-scroll flex-1 overflow-y-auto">
        <SectionTabs />

        <div className="h-px w-full bg-[#ede0e9]" />

        <div className="flex flex-col gap-[14px] p-4 sm:p-[18px]">
          <div className="flex flex-col gap-[3px]">
            <h2 className="text-[17px] font-bold text-[#1e1a2c]">
              {schema.title}
            </h2>
            <p className="text-[12px] text-[#625c70]">{schema.subtitle}</p>
          </div>

          <DynamicFormRenderer
            fields={schema.fields}
            values={sectionValues}
            onFieldChange={(fieldName, value) =>
              updateField(activeTab, fieldName, value)
            }
            onApplyColorPreset={
              activeTab === 'general' ? applyColors : undefined
            }
          />

          {schema.infoNote && (
            <div className="flex flex-col gap-[4px] rounded-[8px] bg-[#fdf0f6] px-[10px] py-[9px]">
              <p className="text-[11px] font-bold text-[#a71151]">
                {schema.infoNote.title}
              </p>
              <div className="text-[10px] leading-relaxed text-[#625c70]">
                {schema.infoNote.lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Pinned Sidebar Footer */}
      <div className="flex shrink-0 items-center justify-between gap-2 border-t border-[#ede0e9] bg-white px-[16px] py-[10px]">
        <div className="flex items-center gap-[8px]">
          <div className="flex size-[28px] shrink-0 items-center justify-center rounded-[6px] bg-[#fbe5ef] text-[#c21862]">
            <PanelTop className="size-[14px]" />
          </div>
          <div className="flex flex-col">
            <span className="text-[12px] font-bold leading-tight text-[#1e1a2c]">
              Homepage
            </span>
            <span className="text-[10px] text-[#625c70]">
              Storefront template
            </span>
          </div>
        </div>

        {isModifiedFromDefault && (
          <button
            type="button"
            onClick={resetToDefault}
            className="inline-flex cursor-pointer items-center gap-1 rounded-[6px] border border-[#ede0e9] px-2 py-1 text-[10px] font-bold text-[#625c70] hover:bg-[#f9f5f8] hover:text-[#1e1a2c] lg:hidden"
          >
            <RotateCcw className="size-3" />
            <span>Reset</span>
          </button>
        )}
      </div>
    </aside>
  );
}
