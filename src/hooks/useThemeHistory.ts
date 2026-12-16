'use client';

import { useCallback, useEffect, useMemo, useReducer } from 'react';
import { DEFAULT_THEME_CONFIG } from '@/data/defaultTheme';
import type {
  EditorTabId,
  StorefrontSectionId,
  ThemeConfig,
  ThemeHistoryState,
} from '@/types/theme';
import {
  loadThemeFromStorage,
  saveThemeToStorage,
} from '@/utils/storage';

const MAX_HISTORY_SIZE = 40;

type ThemeAction =
  | { type: 'HYDRATE'; theme: ThemeConfig; savedAt: string }
  | {
      type: 'UPDATE_FIELD';
      section: EditorTabId;
      field: string;
      value: unknown;
    }
  | { type: 'APPLY_COLORS'; primaryColor: string; secondaryColor: string }
  | { type: 'REORDER_SECTIONS'; sectionOrder: StorefrontSectionId[] }
  | { type: 'UNDO' }
  | { type: 'REDO' }
  | { type: 'MARK_SAVED'; savedAt: string }
  | { type: 'DISCARD' }
  | { type: 'RESET_DEFAULT' };

function pushHistory(
  state: ThemeHistoryState,
  nextPresent: ThemeConfig
): ThemeHistoryState {
  const past = [...state.past, state.present].slice(-MAX_HISTORY_SIZE);
  return {
    ...state,
    past,
    present: nextPresent,
    future: [],
  };
}

function themeHistoryReducer(
  state: ThemeHistoryState,
  action: ThemeAction
): ThemeHistoryState {
  switch (action.type) {
    case 'HYDRATE':
      return {
        past: [],
        present: action.theme,
        future: [],
        savedSnapshot: action.theme,
        lastSavedAt: action.savedAt,
      };

    case 'UPDATE_FIELD': {
      const currentSection = state.present[action.section];
      const nextPresent: ThemeConfig = {
        ...state.present,
        [action.section]: {
          ...currentSection,
          [action.field]: action.value,
        },
      };
      return pushHistory(state, nextPresent);
    }

    case 'APPLY_COLORS': {
      const nextPresent: ThemeConfig = {
        ...state.present,
        general: {
          ...state.present.general,
          primaryColor: action.primaryColor,
          secondaryColor: action.secondaryColor,
        },
      };
      return pushHistory(state, nextPresent);
    }

    case 'REORDER_SECTIONS': {
      const nextPresent: ThemeConfig = {
        ...state.present,
        sectionOrder: action.sectionOrder,
      };
      return pushHistory(state, nextPresent);
    }

    case 'UNDO': {
      if (state.past.length === 0) return state;
      const previous = state.past[state.past.length - 1];
      const nextPast = state.past.slice(0, -1);
      return {
        ...state,
        past: nextPast,
        present: previous,
        future: [state.present, ...state.future],
      };
    }

    case 'REDO': {
      if (state.future.length === 0) return state;
      const next = state.future[0];
      const nextFuture = state.future.slice(1);
      return {
        ...state,
        past: [...state.past, state.present].slice(-MAX_HISTORY_SIZE),
        present: next,
        future: nextFuture,
      };
    }

    case 'MARK_SAVED':
      return {
        ...state,
        savedSnapshot: state.present,
        lastSavedAt: action.savedAt,
      };

    case 'DISCARD':
      return {
        ...state,
        past: [],
        present: state.savedSnapshot,
        future: [],
      };

    case 'RESET_DEFAULT': {
      const nextDefault = structuredClone(DEFAULT_THEME_CONFIG);
      return pushHistory(state, nextDefault);
    }

    default:
      return state;
  }
}

const initialState: ThemeHistoryState = {
  past: [],
  present: DEFAULT_THEME_CONFIG,
  future: [],
  savedSnapshot: DEFAULT_THEME_CONFIG,
  lastSavedAt: null,
};

export function useThemeHistory() {
  const [state, dispatch] = useReducer(themeHistoryReducer, initialState);

  useEffect(() => {
    const stored = loadThemeFromStorage();
    if (stored) {
      dispatch({
        type: 'HYDRATE',
        theme: stored.theme,
        savedAt: stored.savedAt,
      });
    }
  }, []);

  const isDirty = useMemo(
    () => JSON.stringify(state.present) !== JSON.stringify(state.savedSnapshot),
    [state.present, state.savedSnapshot]
  );

  const isModifiedFromDefault = useMemo(
    () => JSON.stringify(state.present) !== JSON.stringify(DEFAULT_THEME_CONFIG),
    [state.present]
  );

  const updateField = useCallback(
    (section: EditorTabId, field: string, value: unknown) => {
      dispatch({ type: 'UPDATE_FIELD', section, field, value });
    },
    []
  );

  const applyColors = useCallback(
    (primaryColor: string, secondaryColor: string) => {
      dispatch({ type: 'APPLY_COLORS', primaryColor, secondaryColor });
    },
    []
  );

  const reorderSections = useCallback((sectionOrder: StorefrontSectionId[]) => {
    dispatch({ type: 'REORDER_SECTIONS', sectionOrder });
  }, []);

  const undo = useCallback(() => dispatch({ type: 'UNDO' }), []);
  const redo = useCallback(() => dispatch({ type: 'REDO' }), []);

  const saveTheme = useCallback(() => {
    const savedAt = saveThemeToStorage(state.present);
    if (savedAt) {
      dispatch({ type: 'MARK_SAVED', savedAt });
      return true;
    }
    return false;
  }, [state.present]);

  const discardChanges = useCallback(() => {
    dispatch({ type: 'DISCARD' });
  }, []);

  const resetToDefault = useCallback(() => {
    dispatch({ type: 'RESET_DEFAULT' });
  }, []);

  return {
    theme: state.present,
    canUndo: state.past.length > 0,
    canRedo: state.future.length > 0,
    isDirty,
    isModifiedFromDefault,
    lastSavedAt: state.lastSavedAt,
    updateField,
    applyColors,
    reorderSections,
    undo,
    redo,
    saveTheme,
    discardChanges,
    resetToDefault,
  };
}
