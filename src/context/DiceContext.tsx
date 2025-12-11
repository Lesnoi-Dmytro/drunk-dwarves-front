import type { DiceTheme } from '@/utils/dice.utils';
import { createContext, useMemo, useState } from 'react';

export interface DiceContextContent {
  diceTheme: DiceTheme;
  showDiceRoller: boolean;
  setShowDiceRoller: (show: boolean) => void;
  setUserDiceTheme?: (theme: DiceTheme) => void;
  setCharacterDiceTheme?: (theme: DiceTheme) => void;
}

const defaultDiceTheme: DiceTheme = {
  color: '#000000',
  type: 'default',
};

export const DiceContext = createContext<DiceContextContent>({
  diceTheme: defaultDiceTheme,
  showDiceRoller: false,
  setShowDiceRoller: () => {},
  setUserDiceTheme: () => {},
  setCharacterDiceTheme: () => {},
});

interface Props {
  children: React.ReactNode;
}

export const DiceContextProvider: React.FC<Props> = ({ children }) => {
  const [showDiceRoller, setShowDiceRoller] = useState<boolean>(false);

  const [userDiceTheme, setUserDiceTheme] = useState<DiceTheme>({});
  const [characterDiceTheme, setCharacterDiceTheme] = useState<DiceTheme>({});

  const diceTheme = useMemo<DiceTheme>(() => {
    return {
      ...defaultDiceTheme,
      ...userDiceTheme,
      ...characterDiceTheme,
    };
  }, [userDiceTheme, characterDiceTheme]);

  return (
    <DiceContext.Provider
      value={{
        diceTheme,
        showDiceRoller,
        setShowDiceRoller,
        setUserDiceTheme,
        setCharacterDiceTheme,
      }}
    >
      {children}
    </DiceContext.Provider>
  );
};
