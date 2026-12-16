'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useThemeStudio } from '@/context/ThemeStudioContext';

export function StoreHeader() {
  const { theme, previewMode, bagCount, setActiveTab, setMobilePane } =
    useThemeStudio();
  const { showAnnouncementBar, announcementText, logoUrl, navLinks } =
    theme.header;
  const storeName = theme.general.storeName.trim() || 'Roselle Beauty';
  const monogram = storeName.charAt(0).toUpperCase();

  const [activeNavId, setActiveNavId] = useState<string>(
    navLinks[0]?.id ?? ''
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [failedLogoUrl, setFailedLogoUrl] = useState<string | null>(null);

  const isMobileForced = previewMode === 'mobile';
  const showLogoImage = Boolean(logoUrl) && failedLogoUrl !== logoUrl;

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string,
    url: string
  ) => {
    setActiveNavId(id);
    setMobileMenuOpen(false);
    if (url.startsWith('#')) {
      event.preventDefault();
      const target = document.getElementById(url.slice(1));
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleEditHeader = () => {
    setActiveTab('header');
    setMobilePane('editor');
  };

  return (
    <header
      id="store-home"
      onDoubleClick={handleEditHeader}
      className="w-full bg-white"
    >
      {showAnnouncementBar && (
        <div
          className="flex w-full items-center justify-center gap-[6px] px-3 py-[7px] text-center"
          style={{ backgroundColor: 'var(--store-primary-soft)' }}
        >
          <span
            className="text-[11px] @md:text-[12px]"
            style={{ color: 'var(--store-primary-deep)' }}
          >
            ✧
          </span>
          <p className="truncate text-[10px] font-medium tracking-[0.65px] text-[#302330] @md:text-[11px]">
            {announcementText || 'Salon care & beauty essentials'}
          </p>
        </div>
      )}

      {/* Compact / Mobile Header (always used in Mobile mode OR when preview container < 640px) */}
      <div
        className={`${
          isMobileForced ? 'block' : 'block @2xl:hidden'
        } relative border-b border-[#f3e8ee] bg-white px-4 py-[11px]`}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="w-[64px] shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle mobile menu"
              className="inline-flex cursor-pointer items-center justify-center rounded-[7px] border border-[#e7d6df] px-[9px] py-[6px] text-[#352330] transition-colors hover:bg-[#fdf5f9]"
            >
              {mobileMenuOpen ? (
                <X className="size-[16px]" />
              ) : (
                <Menu className="size-[16px]" />
              )}
            </button>
          </div>

          <div className="flex min-w-0 flex-1 flex-col items-center text-center">
            {showLogoImage ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={logoUrl}
                alt={storeName}
                onError={() => setFailedLogoUrl(logoUrl)}
                className="h-[30px] max-w-[140px] object-contain"
              />
            ) : (
              <>
                <span
                  className="max-w-full truncate text-[20px] leading-tight"
                  style={{
                    fontFamily: 'var(--store-font-display)',
                    color: 'var(--store-primary-deep)',
                  }}
                >
                  {storeName}
                </span>
                <span className="text-[8px] font-bold tracking-[1.15px] text-[#6b5263]">
                  SALON &amp; BEAUTY
                </span>
              </>
            )}
          </div>

          <div className="flex w-[64px] shrink-0 justify-end">
            <span
              className="inline-flex items-center whitespace-nowrap rounded-[7px] border px-[8px] py-[7px] text-[10px] font-bold"
              style={{
                backgroundColor: 'var(--store-primary-soft)',
                borderColor: 'var(--store-primary-border)',
                color: 'var(--store-primary-deep)',
              }}
            >
              Bag · {bagCount}
            </span>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="mt-3 flex flex-col gap-1.5 border-t border-[#f3e8ee] pt-3"
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.url}
                onClick={(e) => handleNavClick(e, link.id, link.url)}
                className="rounded-[6px] px-2 py-1.5 text-[12px] font-medium text-[#302330] transition-colors hover:bg-[#fdf5f9]"
                style={
                  activeNavId === link.id
                    ? { color: 'var(--store-primary-deep)', fontWeight: 700 }
                    : undefined
                }
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </div>

      {/* Wide / Desktop Header (only when container >= 672px and not forced Mobile) */}
      <div
        className={`${
          isMobileForced ? 'hidden' : 'hidden @2xl:flex'
        } w-full items-center justify-between gap-4 bg-white px-8 py-[13px] @4xl:px-[48px]`}
      >
        <div className="flex min-w-0 shrink-0 items-center gap-[10px]">
          {showLogoImage ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={logoUrl}
              alt={storeName}
              onError={() => setFailedLogoUrl(logoUrl)}
              className="h-[38px] max-w-[180px] object-contain"
            />
          ) : (
            <>
              <div
                className="flex shrink-0 items-center justify-center rounded-[7px] px-[10px] py-[5px]"
                style={{
                  backgroundColor: 'var(--store-primary)',
                  color: 'var(--store-primary-contrast)',
                }}
              >
                <span
                  className="text-[20px] leading-none"
                  style={{ fontFamily: 'var(--store-font-display)' }}
                >
                  {monogram}
                </span>
              </div>
              <div className="flex flex-col gap-px">
                <span
                  className="text-[22px] leading-tight"
                  style={{
                    fontFamily: 'var(--store-font-display)',
                    color: 'var(--store-primary-deep)',
                  }}
                >
                  {storeName}
                </span>
                <span className="text-[8px] font-bold tracking-[1.5px] text-[#6b5263]">
                  SALON &amp; BEAUTY
                </span>
              </div>
            </>
          )}
        </div>

        <nav
          aria-label="Storefront navigation"
          className="flex flex-1 flex-wrap items-center justify-center gap-5 @4xl:gap-[26px]"
        >
          {navLinks.map((link) => {
            const isActive = activeNavId === link.id;
            return (
              <a
                key={link.id}
                href={link.url}
                onClick={(e) => handleNavClick(e, link.id, link.url)}
                className="flex flex-col items-center gap-[4px] pt-[3px] text-[12px] font-medium transition-colors"
                style={{
                  color: isActive ? 'var(--store-primary-deep)' : '#6b5263',
                }}
              >
                <span>{link.label}</span>
                <span
                  className="h-[2px] w-[14px] rounded-full transition-opacity"
                  style={{
                    backgroundColor: 'var(--store-primary)',
                    opacity: isActive ? 1 : 0,
                  }}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 justify-end">
          <span
            className="inline-flex items-center whitespace-nowrap rounded-[7px] border px-[12px] py-[8px] text-[11px] font-bold"
            style={{
              backgroundColor: 'var(--store-primary-soft)',
              borderColor: 'var(--store-primary-border)',
              color: 'var(--store-primary-deep)',
            }}
          >
            Bag ({bagCount})
          </span>
        </div>
      </div>
    </header>
  );
}
