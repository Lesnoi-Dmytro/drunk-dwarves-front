import React, { memo, useEffect, useImperativeHandle, useMemo, useState } from 'react';

import DieIcon from '@/assets/icons/die.svg?react';
import RefreshIcon from '@/assets/icons/refresh.svg?react';
import { useDiceBox } from '@/hooks/dice/useDiceBox';
import type { DiceRoll, DiceRollResult, DiceRollWithValue } from '@3d-dice/dice-box-typed';
import { Button } from '@/components/shared/ui/Button/Button';
import { useTranslation } from 'react-i18next';
import styles from './DiceRoller.module.scss';
import type { DiceTheme } from '@/utils/dice.utils';
import { BaseDieType } from '@/types/shared/dice/DiceType';
import { DiceRollerOverlay } from '@/components/shared/DiceRoller/DiceRollerOverlay/DiceRollerOverlay';
import { DiceOptionsMenu } from '@/components/shared/DiceRoller/DiceOptionsMenu/DiceOptionsMenu';

export interface DiceRollerRef {
  roll: (dice: DiceRoll[]) => Promise<DiceRollResult[]>;
}

interface Props {
  theme: DiceTheme;
  value?: DiceRollWithValue[];
  allowRolling?: boolean;
  optionsMenuPosition?: 'left' | 'right' | null;
  ref?: React.Ref<DiceRollerRef>;
}

const DiceRoller: React.FC<Props> = memo(
  ({ theme, value = null, allowRolling = true, optionsMenuPosition = null, ref }) => {
    const { t } = useTranslation('dice');

    const { diceBox, diceLoading, diceInitError } = useDiceBox(theme);

    const [rollNotation, setRollNotation] = useState<DiceRoll[]>([]);
    const [rollResults, setRollResults] = useState<DiceRollResult[] | null>(null);
    const [diceRolling, setDiceRolling] = useState<boolean>(false);

    const usedDiceTypes = useMemo(() => {
      return !rollResults ? rollNotation.map((roll) => roll.sides) : [];
    }, [rollResults, rollNotation]);

    const onAddDie = (dieType: BaseDieType) => {
      if (!rollNotation.length) {
        diceBox?.clear();
        setRollResults(null);
      }

      setRollNotation((prev) => [...prev, { dieId: crypto.randomUUID(), sides: dieType, qty: 1 }]);
    };

    const onRoll = async () => {
      if (!diceBox) {
        return;
      }

      setDiceRolling(true);
      setRollResults(null);

      try {
        diceBox.clear();

        const results = await diceBox.roll(rollNotation);

        setRollNotation([]);
        setRollResults(results);
      } catch (err) {
        console.error('Error during dice roll:', err);
      } finally {
        setDiceRolling(false);
      }
    };

    const onGroupReroll = async (diceGroup: DiceRollResult[]) => {
      if (!diceBox) return;

      setDiceRolling(true);

      try {
        const rerolled = await diceBox.reroll(
          diceGroup.map((val) => ({
            dieId: val.dieId,
            value: val.value,
            dieType: val.dieType,
            groupId: val.groupId,
            rollId: val.rollId,
            sides: val.sides,
            theme: val.theme,
            themeColor: val.themeColor,
          })),
          { remove: true },
        );

        setRollResults((prev) => {
          if (!prev) return prev;
          return prev.map(
            (die) => rerolled.find((rerolledDie) => rerolledDie.dieId === die.dieId) ?? die,
          );
        });
      } catch (err) {
        console.error('Error during dice reroll:', err);
      } finally {
        setDiceRolling(false);
      }
    };

    useImperativeHandle(ref, () => ({
      roll: async (dice: DiceRoll[]): Promise<DiceRollResult[]> => {
        if (!diceBox) {
          return [];
        }
        return diceBox.roll(dice);
      },
    }));

    useEffect(() => {
      if (!diceBox) return;

      let cancelled = false;
      const showValue = async () => {
        if (value && !cancelled) await diceBox.showResults(value);
      };

      showValue();

      return () => {
        cancelled = true;
        diceBox.clear();
      };
    }, [diceBox, value, theme]);

    return (
      <div className={styles.container}>
        {optionsMenuPosition === 'left' && (
          <DiceOptionsMenu usedDiceTypes={usedDiceTypes} onAddDie={onAddDie} />
        )}

        <div className={styles.rollerContainer}>
          <div id="dice-box" className={styles.diceBox}>
            {diceInitError ? (
              t('error')
            ) : (
              <DiceRollerOverlay
                rollNotation={rollNotation}
                rollResults={rollResults}
                diceRolling={diceRolling}
                onRemoveRoll={(id) =>
                  setRollNotation((prev) => prev.filter((roll) => roll.dieId !== id))
                }
                onClearRollNotation={() => setRollNotation([])}
                onGroupReroll={onGroupReroll}
                onClearRollResults={() => {
                  diceBox?.clear();
                  setRollResults(null);
                }}
              />
            )}
          </div>

          {allowRolling && (
            <div className={styles.actions}>
              <Button
                className={styles.rollButton}
                disabled={
                  (!rollNotation.length && !rollResults) ||
                  diceLoading ||
                  diceInitError ||
                  diceRolling
                }
                size="lg"
                onClick={rollResults ? () => onGroupReroll(rollResults) : onRoll}
              >
                {rollResults ? (
                  <>
                    <RefreshIcon className={styles.refreshIcon} />
                    <span>{t('reroll-dice')}</span>
                  </>
                ) : (
                  <>
                    <DieIcon className={styles.rollDiceIcon} />
                    <span>
                      {diceInitError ? t('error') : diceLoading ? t('loading') : t('roll-dice')}
                    </span>
                  </>
                )}
              </Button>
            </div>
          )}
        </div>

        {optionsMenuPosition === 'right' && (
          <DiceOptionsMenu usedDiceTypes={usedDiceTypes} onAddDie={onAddDie} />
        )}
      </div>
    );
  },
);

DiceRoller.displayName = 'DiceRoller';

export { DiceRoller };
