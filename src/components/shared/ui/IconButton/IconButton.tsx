import { IconButton as RadixIconButton, type IconButtonProps } from '@radix-ui/themes';
import styles from './IconButton.module.scss';

interface Props extends IconButtonProps {
  children: React.ReactNode;
}

const IconButton: React.FC<Props> = ({ children, ...props }: Props) => {
  return (
    <RadixIconButton className={styles.container} {...props}>
      {children}
    </RadixIconButton>
  );
};

export default IconButton;
