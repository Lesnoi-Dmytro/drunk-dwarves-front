import type { SelectOption } from '@/types/shared/ui/select';

export const languageNames: Record<string, string> = {
  en: 'English',
  ua: 'Українська',
};

export const languageOptions: SelectOption[] = [
  { value: 'en', label: languageNames.en },
  { value: 'ua', label: languageNames.ua },
];
