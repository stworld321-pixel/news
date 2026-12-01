'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { ENGLISH_ARTICLES } from '@/lib/data/english-articles';
import { TAMIL_ARTICLES } from '@/lib/data/tamil-articles';
import { EditionLang, NewsArticle } from '@/lib/types';

interface NewsroomContextValue {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  savedIds: string[];
  toggleSaveArticle: (id: string) => void;
  isSaved: (id: string) => boolean;
  clearSaved: (idsToClear?: string[]) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  getEditionArticles: (lang: EditionLang) => NewsArticle[];
}

const NewsroomContext = createContext<NewsroomContextValue | undefined>(undefined);

const SAVED_STORAGE_KEY = 'media_for_news_saved_v1';
const THEME_STORAGE_KEY = 'media_for_news_theme_v1';

export function NewsroomProvider({
  children,
  initialEnglishArticles = ENGLISH_ARTICLES,
  initialTamilArticles = TAMIL_ARTICLES,
}: {
  children: React.ReactNode;
  initialEnglishArticles?: NewsArticle[];
  initialTamilArticles?: NewsArticle[];
}) {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    try {
      const storedTheme = localStorage.getItem(THEME_STORAGE_KEY);
      if (storedTheme === 'light' || storedTheme === 'dark') {
        setTheme(storedTheme);
        document.documentElement.classList.toggle('dark', storedTheme === 'dark');
      } else {
        document.documentElement.classList.add('dark');
      }

      const rawSaved = localStorage.getItem(SAVED_STORAGE_KEY);
      if (rawSaved) {
        const parsed = JSON.parse(rawSaved);
        if (Array.isArray(parsed)) {
          setSavedIds(parsed.filter((x) => typeof x === 'string'));
        }
      }
    } catch {
      // Ignore storage failures
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      document.documentElement.classList.toggle('dark', next === 'dark');
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Ignore storage failures
      }
      return next;
    });
  }, []);

  const toggleSaveArticle = useCallback((id: string) => {
    setSavedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage failures
      }
      return next;
    });
  }, []);

  const isSaved = useCallback((id: string) => savedIds.includes(id), [savedIds]);

  const clearSaved = useCallback((idsToClear?: string[]) => {
    setSavedIds((prev) => {
      const next = idsToClear ? prev.filter((id) => !idsToClear.includes(id)) : [];
      try {
        localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage failures
      }
      return next;
    });
  }, []);

  const getEditionArticles = useCallback(
    (lang: EditionLang) => (lang === 'ta' ? initialTamilArticles : initialEnglishArticles),
    [initialEnglishArticles, initialTamilArticles]
  );

  return (
    <NewsroomContext.Provider
      value={{
        theme,
        toggleTheme,
        savedIds,
        toggleSaveArticle,
        isSaved,
        clearSaved,
        isSearchOpen,
        setIsSearchOpen,
        getEditionArticles,
      }}
    >
      {children}
    </NewsroomContext.Provider>
  );
}

export function useNewsroom() {
  const ctx = useContext(NewsroomContext);
  if (!ctx) {
    throw new Error('useNewsroom must be used inside NewsroomProvider');
  }
  return ctx;
}
