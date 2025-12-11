import { themeOptions } from '@/components/shared/Layout/MainHeader/ThemeSwitch/helpers';
import IconButton from '@/components/shared/ui/IconButton/IconButton';
import { ThemeContext } from '@/context/ThemeContext';
import { DropdownMenu } from '@radix-ui/themes';
import React, { useContext, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import styles from './ThemeSwitch.module.scss';

const ThemeSwitch = React.memo(() => {
  const { t } = useTranslation('common');
  const { theme, setTheme } = useContext(ThemeContext);
  const selectedTheme = useMemo(
    () => themeOptions.find((option) => option.value === theme)!,
    [theme],
  );

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        <IconButton variant="outline" style={{ height: 40, width: 40 }}>
          {selectedTheme.Icon ? <selectedTheme.Icon /> : t(selectedTheme.label)}
        </IconButton>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content>
        {themeOptions.map((option) => (
          <DropdownMenu.Item key={option.value} onClick={() => setTheme(option.value)}>
            <div className={styles.menuOption}>
              {option.Icon && <option.Icon />}
              {t(option.label)}
            </div>
          </DropdownMenu.Item>
        ))}
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
});

ThemeSwitch.displayName = 'ThemeSwitch';

export default ThemeSwitch;
