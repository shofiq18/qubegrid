'use client';

import React, { useState } from 'react';
import {
  ChevronRight,
  GripVertical,
  Image as ImageIcon,
  LayoutGrid,
  PanelBottom,
  PanelTop,
  Settings,
} from 'lucide-react';
import { useThemeStudio } from '@/context/ThemeStudioContext';
import type { EditorTabId, StorefrontSectionId } from '@/types/theme';

const SECTION_META: Record<
  StorefrontSectionId,
  { label: string; icon: React.ComponentType<{ className?: string }> }
> = {
  header: { label: 'Header', icon: PanelTop },
  hero: { label: 'Hero Section', icon: ImageIcon },
  featuredProducts: { label: 'Featured Products', icon: LayoutGrid },
  footer: { label: 'Footer', icon: PanelBottom },
};

export function SectionTabs() {
  const { theme, activeTab, setActiveTab, reorderSections } = useThemeStudio();
  const [draggedId, setDraggedId] = useState<StorefrontSectionId | null>(null);
  const [dragOverId, setDragOverId] = useState<StorefrontSectionId | null>(null);

  const isSectionHidden = (id: StorefrontSectionId): boolean => {
    if (id === 'hero') return !theme.hero.enabled;
    if (id === 'featuredProducts') return !theme.featuredProducts.enabled;
    return false;
  };

  const handleDragStart = (
    event: React.DragEvent<HTMLDivElement>,
    id: StorefrontSectionId
  ) => {
    setDraggedId(id);
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', id);
  };

  const handleDragOver = (
    event: React.DragEvent<HTMLDivElement>,
    id: StorefrontSectionId
  ) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
    if (dragOverId !== id) {
      setDragOverId(id);
    }
  };

  const handleDrop = (
    event: React.DragEvent<HTMLDivElement>,
    targetId: StorefrontSectionId
  ) => {
    event.preventDefault();
    const sourceId =
      draggedId || (event.dataTransfer.getData('text/plain') as StorefrontSectionId);
    setDraggedId(null);
    setDragOverId(null);

    if (!sourceId || sourceId === targetId) return;

    const nextOrder = [...theme.sectionOrder];
    const fromIndex = nextOrder.indexOf(sourceId);
    const toIndex = nextOrder.indexOf(targetId);
    if (fromIndex === -1 || toIndex === -1) return;

    const [moved] = nextOrder.splice(fromIndex, 1);
    nextOrder.splice(toIndex, 0, moved);
    reorderSections(nextOrder);
  };

  const renderTabButton = (
    id: EditorTabId,
    label: string,
    Icon: React.ComponentType<{ className?: string }>,
    options?: {
      draggable?: boolean;
      hidden?: boolean;
      sectionId?: StorefrontSectionId;
    }
  ) => {
    const isActive = activeTab === id;
    const isBeingDragged = options?.sectionId === draggedId;
    const isDropTarget =
      options?.sectionId &&
      options.sectionId === dragOverId &&
      draggedId !== options.sectionId;

    return (
      <div
        key={id}
        draggable={options?.draggable}
        onDragStart={
          options?.sectionId
            ? (e) => handleDragStart(e, options.sectionId!)
            : undefined
        }
        onDragOver={
          options?.sectionId
            ? (e) => handleDragOver(e, options.sectionId!)
            : undefined
        }
        onDragLeave={() => setDragOverId(null)}
        onDrop={
          options?.sectionId
            ? (e) => handleDrop(e, options.sectionId!)
            : undefined
        }
        onDragEnd={() => {
          setDraggedId(null);
          setDragOverId(null);
        }}
        className={`group flex w-full items-center gap-1.5 rounded-[7px] transition-all ${
          isActive
            ? 'bg-[#fbe5ef] text-[#a71151]'
            : 'text-[#1e1a2c] hover:bg-[#f9f5f8]'
        } ${isBeingDragged ? 'opacity-45' : ''} ${
          isDropTarget ? 'ring-2 ring-[#c21862]/45 bg-[#fdf0f6]' : ''
        }`}
      >
        {options?.draggable && (
          <span
            title="Drag to reorder section"
            className="flex cursor-grab items-center pl-1.5 text-[#b3a4b0] opacity-70 transition-opacity group-hover:opacity-100 active:cursor-grabbing"
          >
            <GripVertical className="size-3.5" />
          </span>
        )}
        <button
          type="button"
          onClick={() => setActiveTab(id)}
          className={`flex flex-1 cursor-pointer items-center gap-[9px] py-[8.5px] pr-[9px] text-left ${
            options?.draggable ? 'pl-0.5' : 'pl-[9px]'
          }`}
        >
          <Icon
            className={`size-[16px] shrink-0 ${
              isActive ? 'text-[#a71151]' : 'text-[#625c70]'
            }`}
          />
          <span
            className={`flex-1 truncate text-[13px] ${
              isActive ? 'font-bold text-[#a71151]' : 'font-medium text-[#1e1a2c]'
            }`}
          >
            {label}
          </span>
          {options?.hidden && (
            <span className="rounded-full bg-[#f1e6ef] px-1.5 py-0.5 text-[9px] font-bold text-[#625c70]">
              Hidden
            </span>
          )}
          {isActive && (
            <ChevronRight className="size-[14px] shrink-0 text-[#a71151]" />
          )}
        </button>
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-[14px] px-[16px] py-[18px]">
      <div className="flex flex-col gap-[3px]">
        <h1 className="text-[22px] font-bold leading-tight text-[#1e1a2c]">
          Theme settings
        </h1>
        <p className="text-[12px] text-[#625c70]">
          Make this storefront yours.
        </p>
      </div>

      <nav aria-label="Theme sections" className="flex flex-col gap-[3px]">
        <div className="mb-1 flex items-center justify-between">
          <span className="text-[10px] font-bold tracking-[1.2px] text-[#625c70]">
            STOREFRONT SECTIONS
          </span>
          <span className="text-[10px] text-[#8d8299]">Drag to reorder</span>
        </div>

        {renderTabButton('general', 'General', Settings)}

        {theme.sectionOrder.map((sectionId) => {
          const meta = SECTION_META[sectionId];
          return renderTabButton(sectionId, meta.label, meta.icon, {
            draggable: true,
            hidden: isSectionHidden(sectionId),
            sectionId,
          });
        })}
      </nav>
    </div>
  );
}
