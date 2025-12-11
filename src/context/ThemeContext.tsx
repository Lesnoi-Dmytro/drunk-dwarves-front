import { createContext, useEffect, useState } from 'react';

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

// function setDarkDocumentTheme() {
//   document.body.classList.add('dark');
// }

// function removeDarkDocumentTheme() {
//   document.body.classList.remove('dark');
// }

const darkPreferedMatcher = window.matchMedia('(prefers-color-scheme: dark)');

// function preferedThemeEventListener(event: MediaQueryListEvent) {
//   if (event.matches) {
//     setDarkDocumentTheme();
//   } else {
//     removeDarkDocumentTheme();
//   }
// }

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
