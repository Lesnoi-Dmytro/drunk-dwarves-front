import { DiceContextProvider } from '@/context/DiceContext';
import { ThemeContextProvider } from '@/context/ThemeContext';

interface Props {
  children: React.ReactNode;
}

export const AppContextProvider: React.FC<Props> = ({ children }) => {
  return (
    <ThemeContextProvider>
      <DiceContextProvider>{children}</DiceContextProvider>
    </ThemeContextProvider>
  );
};
