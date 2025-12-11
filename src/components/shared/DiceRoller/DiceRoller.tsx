import { forwardRef, memo, useContext, useImperativeHandle, useState } from 'react';

import RefreshIcon from '@/assets/icons/refresh.svg?react';
import { DiceContext } from '@/context/DiceContext';
import { useDiceBox } from '@/hooks/dice/useDiceBox';
import type { DiceRoll, DiceRollResult } from '@3d-dice/dice-box-typed';
import { Button } from '@radix-ui/themes';
import { useTranslation } from 'react-i18next';
import styles from './DiceRoller.module.scss';

export interface DiceRollerRef {
  roll: (dice: DiceRoll[]) => Promise<DiceRollResult[]>;
}

const DiceRoller: React.FC = memo(
  forwardRef<DiceRollerRef>((_, ref) => {
    const { t } = useTranslation('dice');
    const { diceTheme } = useContext(DiceContext);

    const { diceBox, diceLoading } = useDiceBox(diceTheme);
    const [rollResults, setRollResults] = useState<number | null>(null);

    const onRoll = async () => {
      if (!diceBox) {
        return;
      }

      setRollResults(null);
      const results = await diceBox.roll([
        { qty: 2, sides: 100 },
        { qty: 1, sides: 6 },
      ]);

      await diceBox.clear();

      const parsed = results.reduce((acc, val) => {
        const { groupId, ...data } = val;
        // @ts-ignore
        acc.push(data);
        return acc;
      }, []);

      setTimeout(async () => {
        await diceBox.showResults(parsed, { newStartPoint: false });
      }, 1000);

      // const total = results.reduce((sum, roll) => sum + roll.value, 0);
      // setRollResults(total);
    };

    useImperativeHandle(ref, () => ({
      roll: async (dice: DiceRoll[]): Promise<DiceRollResult[]> => {
        if (!diceBox) {
          return [];
        }
        return diceBox.roll(dice);
      },
    }));

    return (
      <div className={styles.container}>
        <div id="dice-box" className={styles.diceBox}>
          {rollResults !== null && <div className={styles.resultsWrapper}>{rollResults}</div>}
        </div>

        <RefreshIcon className={styles.refreshIcon} onClick={onRoll} />

        <Button onClick={onRoll} disabled={diceLoading}>
          {diceLoading ? t('loading') : t('roll')}
        </Button>
      </div>
    );
  }),
);

DiceRoller.displayName = 'DiceRoller';

export default DiceRoller;
