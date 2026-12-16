'use client';

import React, { useState } from 'react';
import { ArrowRight, ImageIcon } from 'lucide-react';
import { useThemeStudio } from '@/context/ThemeStudioContext';

export function StoreHero() {
  const { theme, previewMode, setActiveTab, setMobilePane } = useThemeStudio();
  const {
    enabled,
    heading,
    subheading,
    backgroundImageUrl,
    buttonText,
    buttonUrl,
  } = theme.hero;

  const [failedImgUrl, setFailedImgUrl] = useState<string | null>(null);

  if (!enabled) return null;

  const isMobileForced = previewMode === 'mobile';
  const showImage =
    Boolean(backgroundImageUrl) && failedImgUrl !== backgroundImageUrl;
  const storeLabel = (
    theme.general.storeName.trim() || 'ROSELLE BEAUTY'
  ).toUpperCase();

  const headingLines = heading.split('\n').filter((line) => line.length > 0);
  const firstLine = headingLines[0] ?? 'Your moment';
  const restLines = headingLines.slice(1);

  const handleCtaClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (buttonUrl.startsWith('#')) {
      event.preventDefault();
      const target = document.getElementById(buttonUrl.slice(1));
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleEditHero = () => {
    setActiveTab('hero');
    setMobilePane('editor');
  };

  return (
    <section
      onDoubleClick={handleEditHero}
      className={
        isMobileForced
          ? 'px-[16px] py-[14px]'
          : 'px-4 py-4 @2xl:px-[23px] @2xl:py-[20px]'
      }
      style={{ backgroundColor: 'var(--store-secondary)' }}
    >
      <div
        className={`overflow-hidden ${
          isMobileForced
            ? 'flex flex-col gap-[22px] rounded-[13px] px-5 pb-5 pt-7'
            : 'grid grid-cols-1 gap-6 rounded-[14px] p-5 @2xl:grid-cols-12 @2xl:items-center @2xl:gap-[28px] @2xl:rounded-[16px] @2xl:p-[22px] @2xl:pl-[26px]'
        }`}
        style={{ backgroundColor: 'var(--store-primary-panel)' }}
      >
        <div
          className={`flex flex-col items-start ${
            isMobileForced
              ? 'gap-[14px]'
              : 'gap-[14px] @2xl:col-span-6 @2xl:gap-[16px] @2xl:py-[18px]'
          }`}
        >
          <div className="flex items-center gap-[8px]">
            <span
              className="h-px w-[16px]"
              style={{ backgroundColor: 'var(--store-primary)' }}
            />
            <span
              className="text-[9.5px] font-bold tracking-[1.5px]"
              style={{ color: 'var(--store-primary-deep)' }}
            >
              {storeLabel} STUDIO
            </span>
          </div>

          <h1
            className={`leading-[1.03] tracking-tight ${
              isMobileForced
                ? 'text-[38px] @xs:text-[42px]'
                : 'text-[34px] @sm:text-[42px] @3xl:text-[52px]'
            }`}
            style={{ fontFamily: 'var(--store-font-display)' }}
          >
            <span className="block text-[#302330]">{firstLine}</span>
            {restLines.map((line, idx) => (
              <span
                key={`${line}-${idx}`}
                className="block italic"
                style={{ color: 'var(--store-primary-deep)' }}
              >
                {line}
              </span>
            ))}
          </h1>

          {subheading && (
            <p className="max-w-[360px] text-[13.5px] leading-[1.48] text-[#6b4659] @2xl:text-[14px]">
              {subheading}
            </p>
          )}

          {buttonText && (
            <a
              href={buttonUrl || '#store-products'}
              onClick={handleCtaClick}
              className="inline-flex items-center gap-[11px] rounded-[7px] px-[15px] py-[10px] text-[12px] font-bold shadow-xs transition-transform hover:translate-y-[-1px]"
              style={{
                backgroundColor: 'var(--store-primary)',
                color: 'var(--store-primary-contrast)',
              }}
            >
              <span>{buttonText}</span>
              <ArrowRight className="size-[14px]" />
            </a>
          )}
        </div>

        <div className={isMobileForced ? 'w-full' : '@2xl:col-span-6'}>
          <div
            className={`relative w-full overflow-hidden rounded-[11px] bg-white/60 ${
              isMobileForced
                ? 'h-[210px]'
                : 'h-[220px] @sm:h-[260px] @2xl:h-[340px] @4xl:h-[360px]'
            }`}
          >
            {showImage ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={backgroundImageUrl}
                alt={heading || 'Hero featured visual'}
                onError={() => setFailedImgUrl(backgroundImageUrl)}
                className="size-full object-cover"
              />
            ) : (
              <div className="flex size-full flex-col items-center justify-center gap-2 text-[#6b4659]/70">
                <ImageIcon className="size-8" />
                <span className="text-[11px] font-medium">
                  Hero image preview
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
