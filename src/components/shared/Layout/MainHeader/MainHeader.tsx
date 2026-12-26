import styles from './MainHeader.module.scss';

import Logo from '@/assets/dwarf.svg?react';
import DieIcon from '@/assets/icons/die.svg?react';
import LanguageIcon from '@/assets/icons/language.svg?react';
import LogoutIcon from '@/assets/icons/logout.svg?react';
import { DiceRoller } from '@/components/shared/DiceRoller/DiceRoller';
import { languageNames, languageOptions } from '@/components/shared/Layout/MainHeader/helpers';
import { ThemeSwitch } from '@/components/shared/Layout/MainHeader/ThemeSwitch/ThemeSwitch';
import { Avatar } from '@/components/shared/ui/Avatar/Avatar';
import { Button } from '@/components/shared/ui/Button/Button';
import {
  DropdownMenuContent,
  DropdownMenuIcon,
  DropdownMenuItem,
  DropdownMenuRoot,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '@/components/shared/ui/DropdownMenu/DropdownMenu';
import {
  PopoverContent,
  PopoverRoot,
  PopoverTrigger,
} from '@/components/shared/ui/Popover/Popover';
import { useTranslation } from 'react-i18next';

const MainHeader: React.FC = () => {
  const { i18n } = useTranslation();

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.logo}>
          <Logo />
          <h1>Drunk Dwarves</h1>
        </div>

        <div className={styles.actions}>
          <PopoverRoot>
            <PopoverTrigger asChild>
              <Button variant="outline" size="icon-lg" padding="dense">
                <DieIcon />
              </Button>
            </PopoverTrigger>
            <PopoverContent
              className={styles.diceRollerContainer}
              align="start"
              onInteractOutside={(event) => event.preventDefault()}
            >
              <DiceRoller
                theme={{ type: 'default', color: '#000000' }}
                optionsMenuPosition="right"
              />
            </PopoverContent>
          </PopoverRoot>
          <ThemeSwitch />
          <DropdownMenuRoot>
            <DropdownMenuTrigger asChild>
              <Avatar fallback="U" size="lg" className={styles.userAvatarButton} />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>
                  <DropdownMenuIcon>
                    <LanguageIcon />
                  </DropdownMenuIcon>
                  {languageNames[i18n.language] ?? 'Unknown'}
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  {languageOptions.map((option) => (
                    <DropdownMenuItem
                      key={option.value}
                      onClick={() => i18n.changeLanguage(option.value)}
                    >
                      {option.label}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuSubContent>
              </DropdownMenuSub>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <DropdownMenuIcon>
                  <LogoutIcon />
                </DropdownMenuIcon>
                <span>Logout</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenuRoot>
        </div>
      </div>
    </div>
  );
};

export default MainHeader;
