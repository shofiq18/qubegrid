'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useThemeHistory } from '@/hooks/useThemeHistory';
import type {
  EditorTabId,
  PreviewMode,
  ProductItem,
  StorefrontSectionId,
  ThemeConfig,
} from '@/types/theme';

export interface CartItem {
  product: ProductItem;
  quantity: number;
}

interface ToastState {
  id: number;
  message: string;
  tone: 'success' | 'info' | 'warning';
}

export type MobilePane = 'editor' | 'preview';

interface ThemeStudioContextValue {
  theme: ThemeConfig;
  activeTab: EditorTabId;
  setActiveTab: (tab: EditorTabId) => void;
  previewMode: PreviewMode;
  setPreviewMode: (mode: PreviewMode) => void;
  mobilePane: MobilePane;
  setMobilePane: (pane: MobilePane) => void;
  canUndo: boolean;
  canRedo: boolean;
  isDirty: boolean;
  isModifiedFromDefault: boolean;
  lastSavedAt: string | null;
  updateField: (section: EditorTabId, field: string, value: unknown) => void;
  applyColors: (primaryColor: string, secondaryColor: string) => void;
  reorderSections: (sectionOrder: StorefrontSectionId[]) => void;
  undo: () => void;
  redo: () => void;
  saveTheme: () => void;
  discardChanges: () => void;
  resetToDefault: () => void;
  cartItems: CartItem[];
  bagCount: number;
  addToBag: (product: ProductItem) => void;
  removeFromBag: (productId: string) => void;
  clearBag: () => void;
  toast: ToastState | null;
  showToast: (message: string, tone?: ToastState['tone']) => void;
  dismissToast: () => void;
}

const ThemeStudioContext = createContext<ThemeStudioContextValue | null>(null);

export function ThemeStudioProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const history = useThemeHistory();
  const [activeTab, setActiveTab] = useState<EditorTabId>('general');
  const [previewMode, setPreviewMode] = useState<PreviewMode>('desktop');
  const [mobilePane, setMobilePane] = useState<MobilePane>('preview');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [toast, setToast] = useState<ToastState | null>(null);

  const bagCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const showToast = useCallback(
    (message: string, tone: ToastState['tone'] = 'success') => {
      setToast({ id: Date.now(), message, tone });
    },
    []
  );

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => {
      setToast(null);
    }, 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const handleSaveTheme = useCallback(() => {
    const ok = history.saveTheme();
    if (ok) {
      showToast('Theme saved to browser storage.', 'success');
    } else {
      showToast('Could not write to localStorage.', 'warning');
    }
  }, [history, showToast]);

  const handleDiscardChanges = useCallback(() => {
    history.discardChanges();
    showToast('Unsaved changes discarded.', 'info');
  }, [history, showToast]);

  const handleResetToDefault = useCallback(() => {
    history.resetToDefault();
    showToast('Restored default Roselle Beauty theme.', 'info');
  }, [history, showToast]);

  const addToBag = useCallback(
    (product: ProductItem) => {
      setCartItems((prev) => {
        const existing = prev.find((item) => item.product.id === product.id);
        if (existing) {
          return prev.map((item) =>
            item.product.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        }
        return [...prev, { product, quantity: 1 }];
      });
      showToast(`Added "${product.name}" to cart.`, 'success');
    },
    [showToast]
  );

  const removeFromBag = useCallback((productId: string) => {
    setCartItems((prev) =>
      prev.filter((item) => item.product.id !== productId)
    );
  }, []);

  const clearBag = useCallback(() => {
    setCartItems([]);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isEditable =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT' ||
        target?.isContentEditable;

      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's') {
        event.preventDefault();
        handleSaveTheme();
        return;
      }

      if (isEditable) return;

      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'z') {
        event.preventDefault();
        if (event.shiftKey) {
          history.redo();
        } else {
          history.undo();
        }
      } else if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === 'y'
      ) {
        event.preventDefault();
        history.redo();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleSaveTheme, history]);

  const value = useMemo<ThemeStudioContextValue>(
    () => ({
      theme: history.theme,
      activeTab,
      setActiveTab,
      previewMode,
      setPreviewMode,
      mobilePane,
      setMobilePane,
      canUndo: history.canUndo,
      canRedo: history.canRedo,
      isDirty: history.isDirty,
      isModifiedFromDefault: history.isModifiedFromDefault,
      lastSavedAt: history.lastSavedAt,
      updateField: history.updateField,
      applyColors: history.applyColors,
      reorderSections: history.reorderSections,
      undo: history.undo,
      redo: history.redo,
      saveTheme: handleSaveTheme,
      discardChanges: handleDiscardChanges,
      resetToDefault: handleResetToDefault,
      cartItems,
      bagCount,
      addToBag,
      removeFromBag,
      clearBag,
      toast,
      showToast,
      dismissToast,
    }),
    [
      history,
      activeTab,
      previewMode,
      mobilePane,
      handleSaveTheme,
      handleDiscardChanges,
      handleResetToDefault,
      cartItems,
      bagCount,
      addToBag,
      removeFromBag,
      clearBag,
      toast,
      showToast,
      dismissToast,
    ]
  );

  return (
    <ThemeStudioContext.Provider value={value}>
      {children}
    </ThemeStudioContext.Provider>
  );
}

export function useThemeStudio(): ThemeStudioContextValue {
  const ctx = useContext(ThemeStudioContext);
  if (!ctx) {
    throw new Error('useThemeStudio must be used inside ThemeStudioProvider');
  }
  return ctx;
}
