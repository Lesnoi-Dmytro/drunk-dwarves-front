import React, { useMemo } from 'react';
import styles from './DiceOptionsMenu.module.scss';
import { Button } from '@/components/shared/ui/Button/Button';
import { BaseDieType } from '@/types/shared/dice/DiceType';
import { DieTypeIcon } from '@/components/shared/DieTypeIcon/DieTypeIcon';
import type { DieType } from '@3d-dice/dice-box-typed';

interface Props {
  usedDiceTypes: (number | DieType)[];
  onAddDie: (dieType: BaseDieType) => void;
}

const DiceOptionsMenu: React.FC<Props> = ({ usedDiceTypes, onAddDie }) => {
  const dieTypeUseCount = useMemo(() => {
    const count: Record<string, number> = {};

    for (const dieType of usedDiceTypes) {
      count[dieType] = (count[dieType] ?? 0) + 1;
    }

    return count;
  }, [usedDiceTypes]);

  return (
    <div className={styles.optionsBox}>
      {Object.values(BaseDieType).map((dieType) => (
        <Button
          key={dieType}
          size="icon-lg"
          variant="outline"
          padding="tight"
          className={styles.dieOption}
          onClick={() => onAddDie(dieType)}
        >
          {dieTypeUseCount[dieType] && (
            <span className={styles.useCount}>{dieTypeUseCount[dieType]}</span>
          )}
          <DieTypeIcon type={dieType} />
        </Button>
      ))}
    </div>
  );
};

export { DiceOptionsMenu };
