import { ThemeContext } from '@/context/ThemeContext';
import { Theme } from '@radix-ui/themes';
import { useContext } from 'react';

interface Props {
  children: React.ReactNode;
}

const RadixConfig: React.FC<Props> = ({ children }: Props) => {
  const { computedTheme } = useContext(ThemeContext);

  return (
    <Theme accentColor="teal" grayColor="sage" radius="medium" appearance={computedTheme}>
      {children}
    </Theme>
  );
};

export default RadixConfig;
