import { createContext, useEffect, useLayoutEffect, useState } from 'react';

export const ThemeOption = {
  LIGHT: 'light',
  DARK: 'dark',
} as const;

export type ThemeOptionType = (typeof ThemeOption)[keyof typeof ThemeOption];

export const ExtendedThemeOption = {
  ...ThemeOption,
  SYSTEM: 'system',
} as const;

export type ExtendedThemeOptionType =
  (typeof ExtendedThemeOption)[keyof typeof ExtendedThemeOption];

export interface ThemeContextContent {
  theme: ExtendedThemeOptionType;
  computedTheme: ThemeOptionType;
  setTheme: (theme: ExtendedThemeOptionType) => void;
}

const defaultTheme = ExtendedThemeOption.SYSTEM;
const defaultComputedTheme = ThemeOption.DARK;

export const ThemeContext = createContext<ThemeContextContent>({
  theme: defaultTheme,
  computedTheme: defaultComputedTheme,
  setTheme: () => {},
});

interface Props {
  children: React.ReactNode;
}

const darkPreferedMatcher = window.matchMedia('(prefers-color-scheme: dark)');

const themeKey = 'theme_type';

function computeTheme(theme: ExtendedThemeOptionType): ThemeOptionType {
  if (theme === 'system') {
    if (darkPreferedMatcher.matches) {
      return ThemeOption.DARK;
    } else {
      return ThemeOption.LIGHT;
    }
  }

  return theme;
}

export const ThemeContextProvider: React.FC<Props> = ({ children }) => {
  const [theme, setTheme] = useState<ExtendedThemeOptionType>(
    (localStorage.getItem(themeKey) || defaultTheme) as ExtendedThemeOptionType,
  );
  const [computedTheme, setComputedTheme] = useState<ThemeOptionType>(computeTheme(theme));

  const onThemeChange = (theme: ExtendedThemeOptionType) => {
    localStorage.setItem(themeKey, theme);
    setTheme(theme);
    setComputedTheme(computeTheme(theme));
  };

  // On <html> so that portaled content (popovers, menus) picks up the theme too.
  useLayoutEffect(() => {
    const { classList } = document.documentElement;

    classList.toggle(ThemeOption.LIGHT, computedTheme === ThemeOption.LIGHT);
    classList.toggle(ThemeOption.DARK, computedTheme === ThemeOption.DARK);
  }, [computedTheme]);

  useEffect(() => {
    if (theme === 'system') {
      const onPreferedChanged = (e: MediaQueryListEvent): void => {
        setComputedTheme(e.matches ? ThemeOption.DARK : ThemeOption.LIGHT);
      };

      darkPreferedMatcher.addEventListener('change', onPreferedChanged);

      return () => {
        darkPreferedMatcher.removeEventListener('change', onPreferedChanged);
      };
    }
  }, [theme]);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        computedTheme,
        setTheme: onThemeChange,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};
