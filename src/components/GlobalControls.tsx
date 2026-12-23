import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Language } from '../types';
import type { TranslationPack } from '../data/translations';

export type ThemeMode = 'light' | 'dark';

const THEME_STORAGE_KEY = 'safedrop_theme_mode';

function readInitialTheme(): ThemeMode {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted sandboxes
  }
  return 'light';
}

interface ThemeContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'light',
  toggleTheme: () => {},
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>(readInitialTheme);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage write errors
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function ThemeToggle() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={isDark}
      title={isDark ? 'Light mode' : 'Dark mode'}
      className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-outline-variant bg-surface-container-low text-on-surface shrink-0 hover:bg-surface-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
        {isDark ? 'light_mode' : 'dark_mode'}
      </span>
    </button>
  );
}

interface RoleToggleProps {
  activeRole: 'caregiver' | 'operator';
  onSwitchRole: (role: 'caregiver' | 'operator') => void;
  t: TranslationPack;
  compact?: boolean;
}

export function RoleToggle({ activeRole, onSwitchRole, t, compact = false }: RoleToggleProps) {
  const padClass = compact ? 'px-2 py-[5px] text-[11.5px]' : 'px-2.5 py-[5px] text-[12px]';
  return (
    <nav
      aria-label="Role switcher"
      className="inline-flex items-center gap-[2px] rounded-full bg-surface-container p-[3px] border border-outline-variant shrink-0 max-w-full"
    >
      <button
        type="button"
        onClick={() => onSwitchRole('caregiver')}
        aria-pressed={activeRole === 'caregiver'}
        className={`inline-flex items-center justify-center gap-1 rounded-full ${padClass} leading-none font-label whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
          activeRole === 'caregiver'
            ? 'bg-primary text-on-primary shadow-sm'
            : 'text-on-surface-variant hover:text-on-surface'
        }`}
      >
        <span className="material-symbols-outlined text-[13px] shrink-0" aria-hidden="true">
          person
        </span>
        <span>{t.caregiver}</span>
      </button>
      <button
        type="button"
        onClick={() => onSwitchRole('operator')}
        aria-pressed={activeRole === 'operator'}
        className={`inline-flex items-center justify-center gap-1 rounded-full ${padClass} leading-none font-label whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
          activeRole === 'operator'
            ? 'bg-primary text-on-primary shadow-sm'
            : 'text-on-surface-variant hover:text-on-surface'
        }`}
      >
        <span className="material-symbols-outlined text-[13px] shrink-0" aria-hidden="true">
          storefront
        </span>
        <span>{t.operator}</span>
      </button>
    </nav>
  );
}

interface LanguageToggleProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  compact?: boolean;
}

const LANG_OPTIONS: Array<{ code: Language; label: string }> = [
  { code: 'en', label: 'EN' },
  { code: 'bn', label: 'বাংলা' },
  { code: 'hi', label: 'हिंदी' },
];

export function LanguageToggle({ language, onChangeLanguage, compact = false }: LanguageToggleProps) {
  const padClass = compact ? 'px-[7px] py-[5px] text-[11px]' : 'px-2 py-[5px] text-[11.5px]';
  return (
    <div
      role="group"
      aria-label="Language selection"
      className="inline-flex items-center gap-[2px] rounded-full border border-outline-variant bg-surface-container-low p-[3px] shrink-0"
    >
      {LANG_OPTIONS.map((opt) => {
        const isActive = language === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => onChangeLanguage(opt.code)}
            aria-pressed={isActive}
            className={`${padClass} leading-none rounded-full font-label whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
              isActive
                ? 'bg-primary-container text-on-primary-container'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
