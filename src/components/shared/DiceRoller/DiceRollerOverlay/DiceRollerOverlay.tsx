import React, { useState } from 'react';

import EyeIcon from '@/assets/icons/eye.svg?react';
import EyeOffIcon from '@/assets/icons/eye-off.svg?react';
import XIcon from '@/assets/icons/x.svg?react';
import RefreshIcon from '@/assets/icons/refresh.svg?react';
import type { DiceRoll, DiceRollResult } from '@3d-dice/dice-box-typed';
import classNames from 'classnames';
import styles from './DiceRollerOverlay.module.scss';
import { Button } from '@/components/shared/ui/Button/Button';
import { DieTypeIcon } from '@/components/shared/DieTypeIcon/DieTypeIcon';
import type { BaseDieType } from '@/types/shared/dice/DiceType';

interface Props {
  rollNotation: DiceRoll[];
  rollResults: DiceRollResult[] | null;
  diceRolling: boolean;
  onRemoveRoll: (id: number | string) => void;
  onClearRollNotation: () => void;
  onGroupReroll: (diceGroup: DiceRollResult[]) => Promise<void>;
  onClearRollResults: () => void;
}

const DiceRollerOverlay: React.FC<Props> = ({
  rollNotation,
  rollResults,
  diceRolling,
  onRemoveRoll,
  onClearRollNotation,
  onGroupReroll,
  onClearRollResults,
}) => {
  const [hideResults, setHideResult] = useState<boolean>(false);

  const overlayContent = () => {
    if (diceRolling) return null;

    if (rollResults) {
      return (
        <div className={styles.diceList}>
          {rollResults.map((res, i) => (
            <React.Fragment key={res.rollId}>
              {i !== 0 && <span>+</span>}
              <div className={styles.dieRoll}>
                <DieTypeIcon type={res.dieType} className={styles.dieTypeIcon} />
                {res.value}
                <Button
                  size="sm"
                  variant="ghost"
                  padding="tight"
                  className={styles.dieRollAction}
                  onClick={() => onGroupReroll([res])}
                >
                  <RefreshIcon />
                </Button>
              </div>
            </React.Fragment>
          ))}
        </div>
      );
    }

    if (rollNotation.length) {
      return (
        <div className={styles.diceList}>
          {rollNotation.map((roll, i) => (
            <React.Fragment key={roll.dieId ?? i}>
              {i !== 0 && <span>+</span>}
              <div className={styles.dieRoll}>
                <DieTypeIcon type={roll.sides as BaseDieType} className={styles.dieTypeIcon} />
                {roll.dieId && (
                  <Button
                    className={classNames(styles.dieRollAction, styles.removeDieAction)}
                    variant="ghost"
                    size="icon"
                    onClick={() => onRemoveRoll(roll.dieId!)}
                  >
                    <XIcon />
                  </Button>
                )}
              </div>
            </React.Fragment>
          ))}
        </div>
      );
    }

    return null;
  };

  const overlayActions = () => {
    if (diceRolling) return null;

    if (rollResults) {
      return (
        <>
          <Button
            variant="ghost"
            size="icon-lg"
            padding="tight"
            className={styles.leftAction}
            onClick={() => setHideResult((prev) => !prev)}
          >
            {hideResults ? <EyeOffIcon /> : <EyeIcon />}
          </Button>
          <Button
            variant="ghost"
            size="icon-lg"
            padding="tight"
            className={styles.rightAction}
            onClick={onClearRollResults}
          >
            <XIcon />
          </Button>
        </>
      );
    }

    if (rollNotation.length) {
      return (
        <Button
          variant="ghost"
          size="icon-lg"
          padding="tight"
          className={styles.rightAction}
          onClick={onClearRollNotation}
        >
          <XIcon />
        </Button>
      );
    }

    return null;
  };

  return (
    <>
      <div
        className={classNames(styles.rollerOverlay, {
          [styles.hidden]: (!rollNotation.length && !rollResults) || diceRolling,
          [styles.hideFading]: rollResults && hideResults,
        })}
      >
        {overlayContent()}
      </div>
      {overlayActions()}
    </>
  );
};

export { DiceRollerOverlay };
