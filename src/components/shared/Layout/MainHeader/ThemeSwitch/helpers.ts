import DarkIcon from '@/assets/icons/moon.svg?react';
import SystemIcon from '@/assets/icons/sun-moon.svg?react';
import LightIcon from '@/assets/icons/sun.svg?react';
import type { ExtendedThemeOptionType } from '@/context/ThemeContext';
import type { SelectOption } from '@/types/shared/ui/select';

export const themeOptions: SelectOption<ExtendedThemeOptionType>[] = [
  {
    label: 'themes.light',
    value: 'light',
    Icon: LightIcon,
  },
  {
    label: 'themes.dark',
    value: 'dark',
    Icon: DarkIcon,
  },
  {
    label: 'themes.system',
    value: 'system',
    Icon: SystemIcon,
  },
];
