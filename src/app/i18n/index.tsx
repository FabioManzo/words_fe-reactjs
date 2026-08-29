import React, { createContext, useContext, useState } from 'react';

// ---------------------------------------------------------------------------
// Translations
// ---------------------------------------------------------------------------

const en = {
  // Home screen
  'home.categories': 'Categories',
  'home.search.placeholder': 'Search categories…',
  'home.noResults': 'No categories found.',

  // Category page
  'category.words': '{n} words',
  'category.skillsToPractice': 'Skills to practice',
  'category.levelsToPractice': 'Levels to practice',
  'category.languagesToPractice': 'Languages to practice',
  'category.words.section': 'Words',
  'category.words.showAll': 'Show All ({n})',
  'category.words.showLess': 'Show Less',
  'category.play': 'PLAY',

  // Skill names (UI labels, not DB data)
  'skill.select': 'Select',
  'skill.listening': 'Listening',
  'skill.speaking': 'Speaking',
  'skill.writing': 'Writing',

  // Level names (UI labels)
  'level.easy': 'Easy',
  'level.medium': 'Medium',
  'level.advanced': 'Advanced',

  // Game results
  'results.correct': 'Correct',
  'results.incorrect': 'Incorrect',
  'results.backHome': 'Back Home',

  // Stats page
  'stats.title': 'Review',
  'stats.streak': 'day streak',
  'stats.practiceTime': 'Practice Time',
  'stats.today': 'Today',
  'stats.thisWeek': 'This Week',
  'stats.thisMonth': 'This Month',

  // Profile
  'profile.title': 'Profile',
  'profile.motherTongue': 'Mother Tongue',
  'profile.learningLanguages': 'Learning Languages',
  'profile.addLanguage': 'Add Language',

  // Auth
  'auth.login': 'Log In',
  'auth.register': 'Create Account',
  'auth.email': 'Email',
  'auth.password': 'Password',
  'auth.forgotPassword': 'Forgot password?',
  'auth.continueWith': 'Or continue with',

  // Navigation
  'nav.home': 'Home',
  'nav.review': 'Review',
  'nav.practice': 'Practice',
  'nav.profile': 'Profile',
} as const;

export type TranslationKey = keyof typeof en;
type Translations = typeof en;

const locales: Record<string, Partial<Translations>> = { en };

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

interface I18nContextValue {
  locale: string;
  setLocale: (locale: string) => void;
  t: (key: TranslationKey, params?: Record<string, string | number>) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState('en');

  const t = (key: TranslationKey, params?: Record<string, string | number>): string => {
    const translations = locales[locale] ?? locales['en'];
    let str: string = (translations[key] ?? en[key] ?? key) as string;
    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        str = str.replace(`{${k}}`, String(v));
      });
    }
    return str;
  };

  return (
    <I18nContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useTranslation() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useTranslation must be used inside I18nProvider');
  return ctx;
}
