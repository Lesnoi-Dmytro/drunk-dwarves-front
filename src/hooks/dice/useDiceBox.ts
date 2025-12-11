import { DiceThemeType, type DiceTheme } from '@/utils/dice.utils';
import DiceBox, { type DiceBoxOptions, type DiceBoxTheme } from '@3d-dice/dice-box-typed';
import { useEffect, useMemo, useRef, useState } from 'react';

export async function initDiceBox(options?: Partial<DiceBoxOptions>): Promise<DiceBox> {
  const diceBox = new DiceBox({
    assetPath: '/dice-box/',
    container: '#dice-box',
    scale: 5,
    lightIntensity: 0.8,
    ...options,
  });

  await diceBox.init();

  return diceBox;
}

export function useDiceBox(diceTheme: DiceTheme): {
  diceBox: DiceBox | null;
  diceLoading: boolean;
} {
  const [diceBox, setDiceBox] = useState<DiceBox | null>(null);
  const [diceLoading, setDiceLoading] = useState<boolean>(false);
  const [loadedThemes, setLoadedThemes] = useState<string[]>([]);
  const themeLoading = useMemo(
    () => !loadedThemes.includes(diceTheme.type || DiceThemeType.DEFAULT),
    [loadedThemes, diceTheme.type],
  );
  const ref = useRef<number>(0);

  useEffect(() => {
    const init = async () => {
      setDiceLoading(true);

      const diceBox = await initDiceBox({
        themeColor: diceTheme.color,
        theme: diceTheme.type,
        onThemeLoaded: ({ theme }: DiceBoxTheme) =>
          setLoadedThemes((prev) => {
            if (prev.includes(theme)) {
              return prev;
            }
            return [...prev, theme];
          }),
      });

      setDiceBox(diceBox);
      setDiceLoading(false);
    };

    const load = async () => {
      setDiceLoading(true);
      await diceBox!.updateConfig({ themeColor: diceTheme.color, theme: diceTheme.type });
      setDiceLoading(false);
    };

    if (!diceLoading && !diceBox && !ref.current) {
      ref.current++;
      init();
    }
    if (diceBox) {
      load();
    }
  }, [diceTheme]);

  return { diceBox, diceLoading: diceLoading || themeLoading };
}
