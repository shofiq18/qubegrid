'use client';

import React from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import { PREDEFINED_PRODUCTS } from '@/data/mockProducts';
import { useThemeStudio } from '@/context/ThemeStudioContext';
import type { ProductItem } from '@/types/theme';

export function StoreFeaturedProducts() {
  const { theme, previewMode, addToBag, setActiveTab, setMobilePane } =
    useThemeStudio();
  const { enabled, sectionHeading, productsToDisplay, selectedProductIds } =
    theme.featuredProducts;

  if (!enabled) return null;

  const isMobileForced = previewMode === 'mobile';
  const visibleProducts = PREDEFINED_PRODUCTS.filter((product) =>
    selectedProductIds.includes(product.id)
  ).slice(0, Math.max(1, productsToDisplay));

  // On 2-column small-device grids, fill an odd trailing slot (>= 3 items) with the next catalog product.
  const visibleIds = new Set(visibleProducts.map((p) => p.id));
  const mobileFillerProduct =
    visibleProducts.length >= 3 && visibleProducts.length % 2 === 1
      ? PREDEFINED_PRODUCTS.find((product) => !visibleIds.has(product.id)) ?? null
      : null;

  const handleEditProducts = () => {
    setActiveTab('featuredProducts');
    setMobilePane('editor');
  };

  const gridColumnsClass = isMobileForced
    ? 'grid-cols-2 gap-[12px]'
    : visibleProducts.length === 1
      ? 'grid-cols-1 max-w-[320px]'
      : visibleProducts.length === 2
        ? 'grid-cols-1 @sm:grid-cols-2'
        : 'grid-cols-1 @xs:grid-cols-2 @2xl:grid-cols-3';

  const renderProductCard = (
    product: ProductItem,
    visibilityClass = 'flex'
  ) => (
    <article
      key={product.id}
      className={`group flex-col gap-[7px] ${visibilityClass}`}
    >
      <div
        className={`relative w-full overflow-hidden rounded-[6px] bg-white ${
          isMobileForced
            ? 'h-[115px]'
            : 'h-[140px] @sm:h-[160px] @2xl:h-[172px]'
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.imageUrl}
          alt={product.name}
          className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <button
          type="button"
          onClick={() => addToBag(product.name)}
          aria-label={`Add ${product.name} to bag`}
          className="absolute bottom-2 right-2 inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold opacity-95 shadow-sm transition-all @2xl:opacity-0 @2xl:group-hover:opacity-100"
          style={{
            backgroundColor: 'var(--store-primary)',
            color: 'var(--store-primary-contrast)',
          }}
        >
          <Plus className="size-3" />
          <span>Add</span>
        </button>
      </div>

      <span
        className="text-[9.5px] font-bold tracking-[1.4px]"
        style={{ color: 'var(--store-primary-deep)' }}
      >
        {product.category}
      </span>

      <div className="flex items-baseline justify-between gap-2 text-[#392332]">
        <h3
          className={`truncate ${
            isMobileForced ? 'text-[13px]' : 'text-[15px] @2xl:text-[18px]'
          }`}
          style={{ fontFamily: 'var(--store-font-display)' }}
        >
          {product.name}
        </h3>
        <span
          className={`shrink-0 font-bold ${
            isMobileForced ? 'text-[10px]' : 'text-[11px]'
          }`}
        >
          ${product.price}
        </span>
      </div>
    </article>
  );

  return (
    <section
      id="store-products"
      onDoubleClick={handleEditProducts}
      className={
        isMobileForced
          ? 'px-[20px] py-[26px]'
          : 'px-5 py-7 @2xl:px-[44px] @2xl:py-[36px]'
      }
      style={{ backgroundColor: 'var(--store-secondary)' }}
    >
      <div
        className={`flex ${
          isMobileForced
            ? 'flex-col items-start gap-[7px]'
            : 'flex-col items-start gap-2 @lg:flex-row @lg:items-end @lg:justify-between'
        }`}
      >
        <div className="flex flex-col gap-[4px]">
          <span
            className="text-[9.5px] font-bold tracking-[1.5px]"
            style={{ color: 'var(--store-primary-deep)' }}
          >
            THE BEAUTY EDIT
          </span>
          <h2
            className={`leading-tight text-[#392332] ${
              isMobileForced
                ? 'text-[28px]'
                : 'text-[28px] @2xl:text-[38px]'
            }`}
            style={{ fontFamily: 'var(--store-font-display)' }}
          >
            {sectionHeading || 'Salon favorites'}
          </h2>
        </div>

        <a
          href="#store-products"
          onClick={(e) => e.preventDefault()}
          className="inline-flex items-center gap-1 text-[11px] font-bold transition-opacity hover:opacity-80"
          style={{ color: 'var(--store-primary-deep)' }}
        >
          <span>View collection</span>
          <ArrowUpRight className="size-[13px]" />
        </a>
      </div>

      {visibleProducts.length === 0 ? (
        <div className="mt-[20px] rounded-[10px] border border-dashed border-[#e5d2dc] bg-white/70 px-6 py-10 text-center">
          <p className="text-[13px] font-semibold text-[#392332]">
            No products selected
          </p>
          <p className="mt-1 text-[11px] text-[#6b5263]">
            Select products in the Featured Products tab to display them here.
          </p>
        </div>
      ) : (
        <div className={`mt-[20px] grid gap-[15px] ${gridColumnsClass}`}>
          {visibleProducts.map((product) => renderProductCard(product))}
          {mobileFillerProduct &&
            renderProductCard(
              mobileFillerProduct,
              isMobileForced ? 'flex' : 'hidden @xs:flex @2xl:hidden'
            )}
        </div>
      )}
    </section>
  );
}
