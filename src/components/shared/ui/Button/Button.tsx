import classNames from 'classnames';
import { Slot } from 'radix-ui';
import styles from './Button.module.scss';

export type ButtonVariant = 'classic' | 'solid' | 'soft' | 'surface' | 'outline' | 'ghost';
export type ButtonSize = 'lg' | 'md' | 'sm' | 'icon' | 'icon-sm' | 'icon-lg';

export type ButtonPadding = 'tight' | 'dense' | 'sparse';

export interface ButtonProps extends React.ComponentProps<'button'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  padding?: ButtonPadding;
  asChild?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  variant = 'solid',
  size = 'md',
  padding = 'sparse',
  asChild = false,
  type = 'button',
  className,
  ...props
}: ButtonProps) => {
  const Component = asChild ? Slot.Root : 'button';

  return (
    <Component
      type={asChild ? undefined : type}
      className={classNames(
        styles.button,
        styles[variant],
        styles[size],
        styles[padding],
        className,
      )}
      {...props}
    />
  );
};

export { Button };
