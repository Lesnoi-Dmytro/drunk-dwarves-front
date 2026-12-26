import { themeOptions } from '@/components/shared/Layout/MainHeader/ThemeSwitch/helpers';
import { Button } from '@/components/shared/ui/Button/Button';
import { ThemeContext } from '@/context/ThemeContext';
import React, { useContext, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import styles from './ThemeSwitch.module.scss';
import {
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRoot,
  DropdownMenuTrigger,
} from '@/components/shared/ui/DropdownMenu/DropdownMenu';

const ThemeSwitch = React.memo(() => {
  const { t } = useTranslation('common');
  const { theme, setTheme } = useContext(ThemeContext);
  const selectedTheme = useMemo(
    () => themeOptions.find((option) => option.value === theme)!,
    [theme],
  );

  return (
    <DropdownMenuRoot>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon-lg" padding="dense">
          {selectedTheme.Icon ? <selectedTheme.Icon /> : t(selectedTheme.label)}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {themeOptions.map((option) => (
          <DropdownMenuItem key={option.value} onClick={() => setTheme(option.value)}>
            <div className={styles.menuOption}>
              {option.Icon && <option.Icon />}
              {t(option.label)}
            </div>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenuRoot>
  );
});

ThemeSwitch.displayName = 'ThemeSwitch';

export { ThemeSwitch };
