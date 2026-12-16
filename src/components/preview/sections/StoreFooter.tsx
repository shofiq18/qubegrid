'use client';

import React, { useState } from 'react';
import { ArrowRight, ArrowUp, ArrowUpRight, Check } from 'lucide-react';
import { useThemeStudio } from '@/context/ThemeStudioContext';

export function StoreFooter() {
  const { theme, previewMode, setActiveTab, setMobilePane } = useThemeStudio();
  const { description, socialLinks, copyrightText } = theme.footer;
  const storeName = theme.general.storeName.trim() || 'Roselle Beauty';

  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const isMobileForced = previewMode === 'mobile';

  const handleSubscribe = (event: React.FormEvent) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    window.setTimeout(() => setSubscribed(false), 3000);
  };

  const scrollToTop = () => {
    const container = document.getElementById('storefront-scroll-container');
    if (container) {
      container.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleEditFooter = () => {
    setActiveTab('footer');
    setMobilePane('editor');
  };

  return (
    <footer
      id="store-footer"
      onDoubleClick={handleEditFooter}
      className="w-full"
    >
      {/* Newsletter Signup Band */}
      <div
        className={`flex ${
          isMobileForced
            ? 'flex-col items-start gap-[16px] px-[20px] py-[23px]'
            : 'flex-col items-start gap-4 px-5 py-6 @2xl:flex-row @2xl:items-center @2xl:justify-between @2xl:gap-[28px] @2xl:px-[44px] @2xl:py-[24px]'
        }`}
        style={{ backgroundColor: 'var(--store-newsletter-bg)' }}
      >
        <div className="flex flex-col gap-[4px]">
          <span className="text-[9.5px] font-bold tracking-[1.55px] text-[#3d576d]">
            BEAUTY NOTES
          </span>
          <h3
            className={`leading-tight text-[#302330] ${
              isMobileForced ? 'text-[24px]' : 'text-[24px] @2xl:text-[28px]'
            }`}
            style={{ fontFamily: 'var(--store-font-display)' }}
          >
            A little beauty in your inbox.
          </h3>
          <p className="text-[12px] text-[#3d576d]">
            Salon tips, new beauty favorites, and studio updates.
          </p>
        </div>

        <form
          onSubmit={handleSubscribe}
          className={`flex overflow-hidden rounded-[6px] bg-white shadow-2xs ${
            isMobileForced ? 'w-full' : 'w-full @2xl:w-[345px] @2xl:shrink-0'
          }`}
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            aria-label="Newsletter email address"
            className="min-w-0 flex-1 px-[12px] py-[11px] text-[12px] font-medium text-[#302330] placeholder:text-[#3d576d] focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex shrink-0 cursor-pointer items-center gap-[6px] px-[14px] py-[11px] text-[12px] font-bold transition-opacity hover:opacity-90"
            style={{
              backgroundColor: 'var(--store-primary)',
              color: 'var(--store-primary-contrast)',
            }}
          >
            {subscribed ? (
              <>
                <Check className="size-3.5" />
                <span>Joined</span>
              </>
            ) : (
              <>
                <span>Subscribe</span>
                <ArrowRight className="size-3.5" />
              </>
            )}
          </button>
        </form>
      </div>

      {/* Main Footer Directory */}
      <div
        className={
          isMobileForced
            ? 'px-[20px] py-[27px]'
            : 'px-5 py-7 @2xl:px-[44px] @2xl:py-[32px]'
        }
        style={{ backgroundColor: 'var(--store-footer-bg)' }}
      >
        <div
          className={`flex ${
            isMobileForced
              ? 'flex-col gap-[24px]'
              : 'flex-col gap-6 @2xl:flex-row @2xl:items-start @2xl:gap-[36px]'
          }`}
        >
          <div
            className={
              isMobileForced ? 'w-full' : 'w-full @2xl:w-[240px] @2xl:shrink-0'
            }
          >
            <p
              className={`leading-tight text-[#fff7f5] ${
                isMobileForced ? 'text-[27px]' : 'text-[27px] @2xl:text-[31px]'
              }`}
              style={{ fontFamily: 'var(--store-font-display)' }}
            >
              {storeName}
            </p>
            <p className="mt-[8px] text-[13px] leading-[1.55] text-[#ecd8e0]">
              {description}
            </p>
          </div>

          <div
            className={`grid flex-1 gap-4 ${
              isMobileForced
                ? 'grid-cols-3 gap-3'
                : 'grid-cols-2 @sm:grid-cols-3'
            }`}
          >
            <div className="flex flex-col gap-[8px]">
              <span
                className="text-[9px] font-bold tracking-[1.55px]"
                style={{ color: 'var(--store-footer-muted)' }}
              >
                EXPLORE
              </span>
              <a
                href="#store-products"
                className="text-[11.5px] text-[#fff7f5]/90 hover:text-white @2xl:text-[12px]"
              >
                Shop all
              </a>
              <a
                href="#store-products"
                className="text-[11.5px] text-[#fff7f5]/90 hover:text-white @2xl:text-[12px]"
              >
                Beauty edit
              </a>
              <a
                href="#store-home"
                className="text-[11.5px] text-[#fff7f5]/90 hover:text-white @2xl:text-[12px]"
              >
                The salon
              </a>
            </div>

            <div className="flex flex-col gap-[8px]">
              <span
                className="text-[9px] font-bold tracking-[1.55px]"
                style={{ color: 'var(--store-footer-muted)' }}
              >
                CUSTOMER CARE
              </span>
              <span className="text-[11.5px] text-[#fff7f5]/90 @2xl:text-[12px]">
                Shipping &amp; returns
              </span>
              <span className="text-[11.5px] text-[#fff7f5]/90 @2xl:text-[12px]">
                Contact
              </span>
            </div>

            <div className="flex flex-col gap-[8px]">
              <span
                className="text-[9px] font-bold tracking-[1.55px]"
                style={{ color: 'var(--store-footer-muted)' }}
              >
                FOLLOW US
              </span>
              {socialLinks.length === 0 ? (
                <span className="text-[11px] text-[#ecd8e0]/60">
                  No social links
                </span>
              ) : (
                socialLinks.map((social) => (
                  <a
                    key={social.id}
                    href={social.url || '#'}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#fff7f5] hover:underline @2xl:text-[12px]"
                  >
                    <span className="truncate">{social.label}</span>
                    <ArrowUpRight className="size-3 shrink-0" />
                  </a>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div
        className={`flex flex-wrap items-center justify-between gap-2 text-[10.5px] @2xl:text-[11px] ${
          isMobileForced
            ? 'px-[20px] py-[13px]'
            : 'px-5 py-[12px] @2xl:px-[44px]'
        }`}
        style={{ backgroundColor: 'var(--store-footer-bottom)' }}
      >
        <p className="text-[#ecd8e0]">
          {copyrightText || `© 2026 ${storeName}. All rights reserved.`}
        </p>
        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex cursor-pointer items-center gap-1 font-medium transition-opacity hover:opacity-80"
          style={{ color: 'var(--store-footer-muted)' }}
        >
          <span>{isMobileForced ? 'Top' : 'Back to top'}</span>
          <ArrowUp className="size-3" />
        </button>
      </div>
    </footer>
  );
}
