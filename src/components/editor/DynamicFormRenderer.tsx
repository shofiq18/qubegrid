'use client';

import React, { useRef, useState } from 'react';
import { Check, ChevronDown, Plus, Trash2, Upload, X } from 'lucide-react';
import { THEME_COLOR_PRESETS } from '@/data/defaultTheme';
import { PREDEFINED_PRODUCTS } from '@/data/mockProducts';
import type {
  ColorFieldSchema,
  FormFieldSchema,
  LinkListFieldSchema,
  NavLinkItem,
  ProductChecklistFieldSchema,
} from '@/types/theme';
import { Switch } from '@/components/ui/Switch';

interface DynamicFormRendererProps {
  fields: FormFieldSchema[];
  values: Record<string, unknown>;
  onFieldChange: (fieldName: string, value: unknown) => void;
  onApplyColorPreset?: (primary: string, secondary: string) => void;
}

function ImageFieldControl({
  id,
  label,
  value,
  placeholder,
  uploadLabel,
  helperText,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  placeholder?: string;
  uploadLabel?: string;
  helperText?: string;
  onChange: (nextUrl: string) => void;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setUploadError('Please select a valid image file.');
      return;
    }

    if (file.size > 3 * 1024 * 1024) {
      setUploadError('Image exceeds 3MB local preview limit.');
      return;
    }

    setUploadError(null);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChange(reader.result);
      }
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  return (
    <div className="flex flex-col gap-[6px]">
      <div className="flex items-center justify-between">
        <label htmlFor={id} className="text-[11px] font-bold text-[#201a2d]">
          {label}
        </label>
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            className="cursor-pointer text-[10px] font-semibold text-[#625c70] hover:text-[#c21862]"
          >
            Clear
          </button>
        )}
      </div>

      <input
        id={id}
        type="text"
        value={value.startsWith('data:image/') ? 'Local image uploaded' : value}
        onChange={(e) => {
          setUploadError(null);
          onChange(e.target.value);
        }}
        placeholder={placeholder}
        className="w-full rounded-[6px] border border-[#ede0e9] bg-white px-[9px] py-[7px] text-[11px] font-medium text-[#201a2d] placeholder:text-[#8d8299] focus:border-[#c21862] focus:outline-none focus:ring-2 focus:ring-[#c21862]/15"
      />

      <div className="flex items-center gap-2">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-[6px] bg-[#fbe5ef] px-[9px] py-[6px] text-[10px] font-bold text-[#c21862] transition-colors hover:bg-[#f7d3e4]"
        >
          <Upload className="size-3" />
          <span>{uploadLabel ?? 'Choose local image'}</span>
        </button>

        {value && (
          <div className="h-[26px] w-[38px] overflow-hidden rounded-[4px] border border-[#ede0e9] bg-[#f9f5f8]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={value}
              alt={label}
              className="size-full object-cover"
            />
          </div>
        )}
      </div>

      {uploadError && (
        <p className="text-[10px] font-medium text-[#b91c1c]">{uploadError}</p>
      )}
      {helperText && (
        <p className="text-[10px] text-[#625b70]">{helperText}</p>
      )}
    </div>
  );
}

function LinkListControl({
  field,
  links,
  onChange,
}: {
  field: LinkListFieldSchema;
  links: NavLinkItem[];
  onChange: (nextLinks: NavLinkItem[]) => void;
}) {
  const [isAdding, setIsAdding] = useState(false);
  const [newLabel, setNewLabel] = useState('');
  const [newUrl, setNewUrl] = useState('');

  const handleAdd = (event: React.FormEvent) => {
    event.preventDefault();
    const label = newLabel.trim() || field.defaultLabel;
    const url = newUrl.trim() || field.defaultUrl;
    onChange([
      ...links,
      {
        id: `link-${Date.now()}`,
        label,
        url,
      },
    ]);
    setNewLabel('');
    setNewUrl('');
    setIsAdding(false);
  };

  const handleUpdateItem = (
    id: string,
    key: 'label' | 'url',
    value: string
  ) => {
    onChange(
      links.map((item) => (item.id === id ? { ...item, [key]: value } : item))
    );
  };

  const handleRemoveItem = (id: string) => {
    onChange(links.filter((item) => item.id !== id));
  };

  return (
    <div className="flex flex-col gap-[6px]">
      <span className="text-[11px] font-bold text-[#201a2d]">
        {field.label}
      </span>

      <div className="flex flex-col gap-[6px]">
        {links.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-[7px] rounded-[6px] border border-[#ede0e9] bg-white px-[8px] py-[6px]"
          >
            <div className="flex min-w-0 flex-1 flex-col gap-[2px]">
              <input
                type="text"
                aria-label={`${field.label} label`}
                value={item.label}
                onChange={(e) =>
                  handleUpdateItem(item.id, 'label', e.target.value)
                }
                className="w-full truncate bg-transparent text-[11px] font-bold text-[#201a2d] focus:outline-none"
              />
              <input
                type="text"
                aria-label={`${field.label} URL`}
                value={item.url}
                onChange={(e) =>
                  handleUpdateItem(item.id, 'url', e.target.value)
                }
                className="w-full truncate bg-transparent text-[10px] text-[#625b70] focus:outline-none"
              />
            </div>
            <button
              type="button"
              onClick={() => handleRemoveItem(item.id)}
              aria-label={`Remove ${item.label}`}
              className="flex size-5 shrink-0 cursor-pointer items-center justify-center rounded text-[#625b70] transition-colors hover:bg-[#fbe5ef] hover:text-[#c21862]"
            >
              {links.length > 1 ? (
                <X className="size-3.5" />
              ) : (
                <Trash2 className="size-3" />
              )}
            </button>
          </div>
        ))}
      </div>

      {isAdding ? (
        <form
          onSubmit={handleAdd}
          className="flex flex-col gap-1.5 rounded-[7px] border border-[#ede0e9] bg-[#fff9fc] p-2"
        >
          <input
            type="text"
            value={newLabel}
            onChange={(e) => setNewLabel(e.target.value)}
            placeholder={`Label (e.g. ${field.defaultLabel})`}
            autoFocus
            className="rounded-[5px] border border-[#ede0e9] bg-white px-2 py-1 text-[11px] text-[#201a2d] focus:border-[#c21862] focus:outline-none"
          />
          <input
            type="text"
            value={newUrl}
            onChange={(e) => setNewUrl(e.target.value)}
            placeholder={`URL (e.g. ${field.defaultUrl})`}
            className="rounded-[5px] border border-[#ede0e9] bg-white px-2 py-1 text-[11px] text-[#201a2d] focus:border-[#c21862] focus:outline-none"
          />
          <div className="flex items-center justify-end gap-1.5 pt-0.5">
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="cursor-pointer rounded px-2 py-1 text-[10px] font-semibold text-[#625b70] hover:bg-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="cursor-pointer rounded bg-[#c21862] px-2.5 py-1 text-[10px] font-bold text-white hover:bg-[#a71151]"
            >
              Add
            </button>
          </div>
        </form>
      ) : (
        <div>
          <button
            type="button"
            onClick={() => setIsAdding(true)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-[6px] bg-[#fbe5ef] px-[9px] py-[6px] text-[10px] font-bold text-[#c21862] transition-colors hover:bg-[#f7d3e4]"
          >
            <Plus className="size-3" />
            <span>{field.addButtonLabel}</span>
          </button>
        </div>
      )}
    </div>
  );
}

function ProductChecklistControl({
  field,
  selectedIds,
  maxDisplayCount,
  onChange,
}: {
  field: ProductChecklistFieldSchema;
  selectedIds: string[];
  maxDisplayCount: number;
  onChange: (nextIds: string[]) => void;
}) {
  const toggleProduct = (productId: string) => {
    if (selectedIds.includes(productId)) {
      onChange(selectedIds.filter((id) => id !== productId));
    } else {
      onChange([...selectedIds, productId]);
    }
  };

  const displayedCount = Math.min(selectedIds.length, maxDisplayCount);

  return (
    <div className="flex flex-col gap-[6px]">
      <span className="text-[11px] font-bold text-[#201a2d]">
        {field.label}
      </span>
      <span className="text-[10px] text-[#625b70]">
        {selectedIds.length} selected · {displayedCount} displayed
      </span>

      <div className="flex flex-col gap-[6px]">
        {PREDEFINED_PRODUCTS.map((product) => {
          const isChecked = selectedIds.includes(product.id);
          return (
            <button
              key={product.id}
              type="button"
              onClick={() => toggleProduct(product.id)}
              className={`flex w-full cursor-pointer items-center gap-[8px] rounded-[6px] border px-[8px] py-[6px] text-left transition-colors ${
                isChecked
                  ? 'border-[#e6c4d5] bg-[#fff9fc]'
                  : 'border-[#ede0e9] bg-white hover:bg-[#fcf9fb]'
              }`}
            >
              <span
                className={`flex size-[15px] shrink-0 items-center justify-center rounded-[3px] border transition-colors ${
                  isChecked
                    ? 'border-[#c21862] bg-[#c21862] text-white'
                    : 'border-[#d9cbd5] bg-white'
                }`}
              >
                {isChecked && <Check className="size-2.5" strokeWidth={3} />}
              </span>
              <span className="flex-1 truncate text-[11px] font-medium text-[#201a2d]">
                {product.name}
              </span>
              <span className="text-[10px] font-semibold text-[#625b70]">
                ${product.price}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ColorInput({
  field,
  value,
  onChange,
}: {
  field: ColorFieldSchema;
  value: string;
  onChange: (val: string) => void;
}) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-[5px]">
      <label
        htmlFor={field.id}
        className="text-[12px] font-bold text-[#1e1a2c]"
      >
        {field.label}
      </label>
      <div className="flex items-center gap-[7px] rounded-[7px] border border-[#ede0e9] bg-white p-[7px] focus-within:border-[#c21862] focus-within:ring-2 focus-within:ring-[#c21862]/15">
        <label className="relative flex size-[19px] shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-[4px] border border-[#ede0e9]">
          <span
            className="size-full"
            style={{ backgroundColor: value }}
          />
          <input
            type="color"
            value={/^#[0-9A-Fa-f]{6}$/.test(value) ? value : '#C21862'}
            onChange={(e) => onChange(e.target.value.toUpperCase())}
            aria-label={`${field.label} picker`}
            className="absolute inset-0 cursor-pointer opacity-0"
          />
        </label>
        <input
          id={field.id}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          maxLength={7}
          className="w-full min-w-0 bg-transparent font-mono text-[11px] font-medium uppercase text-[#1e1a2c] focus:outline-none"
        />
      </div>
    </div>
  );
}

export function DynamicFormRenderer({
  fields,
  values,
  onFieldChange,
  onApplyColorPreset,
}: DynamicFormRendererProps) {
  const renderedIds = new Set<string>();

  return (
    <div className="flex flex-col gap-[13px]">
      {fields.map((field) => {
        if (renderedIds.has(field.id)) return null;

        if (field.type === 'color' && field.groupWith) {
          const companion = fields.find(
            (f): f is ColorFieldSchema =>
              f.name === field.groupWith && f.type === 'color'
          );
          if (companion) {
            renderedIds.add(field.id);
            renderedIds.add(companion.id);

            return (
              <div key={field.id} className="flex flex-col gap-2">
                <div className="flex items-center gap-[8px]">
                  <ColorInput
                    field={field}
                    value={String(values[field.name] ?? '#C21862')}
                    onChange={(val) => onFieldChange(field.name, val)}
                  />
                  <ColorInput
                    field={companion}
                    value={String(values[companion.name] ?? '#FFF9FB')}
                    onChange={(val) => onFieldChange(companion.name, val)}
                  />
                </div>

                {onApplyColorPreset && (
                  <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                    {THEME_COLOR_PRESETS.map((preset) => (
                      <button
                        key={preset.name}
                        type="button"
                        onClick={() =>
                          onApplyColorPreset(preset.primary, preset.secondary)
                        }
                        title={`${preset.name} (${preset.primary})`}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#ede0e9] bg-white px-2 py-0.5 text-[10px] font-medium text-[#625c70] transition-colors hover:border-[#c21862]/40 hover:text-[#1e1a2c]"
                      >
                        <span
                          className="size-2.5 rounded-full border border-black/10"
                          style={{ backgroundColor: preset.primary }}
                        />
                        <span>{preset.name}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          }
        }

        renderedIds.add(field.id);

        switch (field.type) {
          case 'color':
            return (
              <ColorInput
                key={field.id}
                field={field}
                value={String(values[field.name] ?? '#C21862')}
                onChange={(val) => onFieldChange(field.name, val)}
              />
            );

          case 'text':
            return (
              <div key={field.id} className="flex flex-col gap-[5px]">
                <label
                  htmlFor={field.id}
                  className="text-[11px] font-bold text-[#1e1a2c]"
                >
                  {field.label}
                </label>
                <input
                  id={field.id}
                  type="text"
                  value={String(values[field.name] ?? '')}
                  onChange={(e) => onFieldChange(field.name, e.target.value)}
                  placeholder={field.placeholder}
                  className="w-full rounded-[7px] border border-[#ede0e9] bg-white px-[9px] py-[8px] text-[12px] font-medium text-[#1e1a2c] placeholder:text-[#8d8299] focus:border-[#c21862] focus:outline-none focus:ring-2 focus:ring-[#c21862]/15"
                />
                {field.helperText && (
                  <p className="text-[10px] text-[#625b70]">{field.helperText}</p>
                )}
              </div>
            );

          case 'textarea':
            return (
              <div key={field.id} className="flex flex-col gap-[5px]">
                <label
                  htmlFor={field.id}
                  className="text-[11px] font-bold text-[#1e1a2c]"
                >
                  {field.label}
                </label>
                <textarea
                  id={field.id}
                  rows={field.rows ?? 2}
                  value={String(values[field.name] ?? '')}
                  onChange={(e) => onFieldChange(field.name, e.target.value)}
                  placeholder={field.placeholder}
                  className="w-full resize-none rounded-[7px] border border-[#ede0e9] bg-white px-[9px] py-[7px] text-[11px] font-medium leading-relaxed text-[#1e1a2c] placeholder:text-[#8d8299] focus:border-[#c21862] focus:outline-none focus:ring-2 focus:ring-[#c21862]/15"
                />
                {field.helperText && (
                  <p className="text-[10px] text-[#625b70]">{field.helperText}</p>
                )}
              </div>
            );

          case 'select':
            return (
              <div key={field.id} className="flex flex-col gap-[5px]">
                <label
                  htmlFor={field.id}
                  className="text-[11px] font-bold text-[#1e1a2c]"
                >
                  {field.label}
                </label>
                <div className="relative">
                  <select
                    id={field.id}
                    value={String(values[field.name] ?? '')}
                    onChange={(e) => {
                      const nextValue =
                        field.valueType === 'number'
                          ? Number(e.target.value)
                          : e.target.value;
                      onFieldChange(field.name, nextValue);
                    }}
                    className="w-full cursor-pointer appearance-none rounded-[7px] border border-[#ede0e9] bg-white py-[8px] pl-[10px] pr-[30px] text-[12px] font-medium text-[#1e1a2c] focus:border-[#c21862] focus:outline-none focus:ring-2 focus:ring-[#c21862]/15"
                  >
                    {field.options.map((opt) => (
                      <option key={String(opt.value)} value={String(opt.value)}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-[10px] top-1/2 size-[13px] -translate-y-1/2 text-[#625c70]" />
                </div>
              </div>
            );

          case 'toggle':
            return (
              <div
                key={field.id}
                className="flex items-center gap-[8px] rounded-[7px] border border-[#ede0e9] bg-[#fff9fc] px-[9px] py-[9px]"
              >
                <div className="flex flex-1 flex-col gap-[2px]">
                  <label
                    htmlFor={field.id}
                    className="cursor-pointer text-[11px] font-bold text-[#201a2d]"
                  >
                    {field.label}
                  </label>
                  <span className="text-[10px] text-[#625b70]">
                    {field.description}
                  </span>
                </div>
                <Switch
                  id={field.id}
                  checked={Boolean(values[field.name])}
                  onChange={(checked) => onFieldChange(field.name, checked)}
                  ariaLabel={field.label}
                />
              </div>
            );

          case 'image':
            return (
              <ImageFieldControl
                key={field.id}
                id={field.id}
                label={field.label}
                value={String(values[field.name] ?? '')}
                placeholder={field.placeholder}
                uploadLabel={field.uploadLabel}
                helperText={field.helperText}
                onChange={(nextUrl) => onFieldChange(field.name, nextUrl)}
              />
            );

          case 'link-list':
            return (
              <LinkListControl
                key={field.id}
                field={field}
                links={(values[field.name] as NavLinkItem[]) ?? []}
                onChange={(nextLinks) => onFieldChange(field.name, nextLinks)}
              />
            );

          case 'product-checklist':
            return (
              <ProductChecklistControl
                key={field.id}
                field={field}
                selectedIds={(values[field.name] as string[]) ?? []}
                maxDisplayCount={Number(values[field.maxCountFieldName] ?? 3)}
                onChange={(nextIds) => onFieldChange(field.name, nextIds)}
              />
            );

          default:
            return null;
        }
      })}
    </div>
  );
}
