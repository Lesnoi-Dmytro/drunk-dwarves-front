import styles from './MainHeader.module.scss';

import Logo from '@/assets/dwarf.svg?react';
import DieIcon from '@/assets/icons/dice-6.svg?react';
import ThemeSwitch from '@/components/shared/Layout/MainHeader/ThemeSwitch/ThemeSwitch';
import IconButton from '@/components/shared/ui/IconButton/IconButton';
import { DiceContext } from '@/context/DiceContext';
import { Avatar } from '@radix-ui/themes';
import { useContext } from 'react';

const MainHeader: React.FC = () => {
  const { setShowDiceRoller } = useContext(DiceContext);

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.logo}>
          <Logo />
          <h1>Drunk Dwarves</h1>
        </div>

        <div className={styles.actions}>
          <IconButton
            onClick={() => setShowDiceRoller(true)}
            variant="outline"
            style={{ height: 40, width: 40 }}
          >
            <DieIcon />
          </IconButton>
          <ThemeSwitch />
          <Avatar radius="full" fallback="U" />
        </div>
      </div>
    </div>
  );
};

export default MainHeader;
