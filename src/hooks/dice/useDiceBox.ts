import { DiceThemeType, type DiceTheme } from '@/utils/dice.utils';
import DiceBox, { type DiceBoxOptions, type DiceBoxTheme } from '@3d-dice/dice-box-typed';
import { useEffect, useMemo, useRef, useState } from 'react';

export interface DiceBoxHookResponse {
  diceBox: DiceBox | null;
  diceLoading: boolean;
  diceInitError: boolean;
}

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

export function useDiceBox(diceTheme: DiceTheme): DiceBoxHookResponse {
  const [diceBox, setDiceBox] = useState<DiceBox | null>(null);
  const [diceLoading, setDiceLoading] = useState<boolean>(false);
  const [diceInitError, setDiceInitError] = useState<boolean>(false);
  const [loadedThemes, setLoadedThemes] = useState<string[]>([]);
  const themeLoading = useMemo(
    () => !loadedThemes.includes(diceTheme.type || DiceThemeType.DEFAULT),
    [loadedThemes, diceTheme.type],
  );
  const ref = useRef<number>(0);

  useEffect(() => {
    const init = async () => {
      setDiceLoading(true);
      setDiceInitError(false);

      try {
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
      } catch (err) {
        console.error(err);
        setDiceInitError(true);
      } finally {
        setDiceLoading(false);
      }
    };

    const load = async () => {
      setDiceLoading(true);

      try {
        await diceBox!.updateConfig({ themeColor: diceTheme.color, theme: diceTheme.type });
      } catch (err) {
        console.error(err);
      } finally {
        setDiceLoading(false);
      }
    };

    if (!diceLoading && !diceBox && !ref.current) {
      ref.current++;
      init();
    }
    if (diceBox) {
      load();
    }
  }, [diceTheme]);

  return { diceBox, diceLoading: diceLoading || themeLoading, diceInitError };
}
