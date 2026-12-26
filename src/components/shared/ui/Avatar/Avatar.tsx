import classNames from 'classnames';
import { Avatar as RadixAvatar } from 'radix-ui';
import styles from './Avatar.module.scss';

export type AvatarSize = 'lg' | 'md' | 'sm';

interface Props extends React.ComponentProps<typeof RadixAvatar.Root> {
  fallback: React.ReactNode;
  src?: string;
  alt?: string;
  size?: AvatarSize;
}

const Avatar: React.FC<Props> = ({
  fallback,
  src,
  alt,
  size = 'md',
  className,
  ...props
}: Props) => (
  <RadixAvatar.Root className={classNames(styles.avatar, styles[size], className)} {...props}>
    <RadixAvatar.Image className={styles.image} src={src} alt={alt} />
    <RadixAvatar.Fallback>{fallback}</RadixAvatar.Fallback>
  </RadixAvatar.Root>
);

export { Avatar };
