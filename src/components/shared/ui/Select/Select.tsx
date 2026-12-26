import ChevronDownIcon from '@/assets/icons/chevron-down.svg?react';
import classNames from 'classnames';
import { Select } from 'radix-ui';
import styles from './Select.module.scss';

export const SelectRoot = Select.Root;

export const SelectTrigger: React.FC<React.ComponentProps<typeof Select.Trigger>> = ({
  className,
  children,
  ...props
}) => (
  <Select.Trigger className={classNames(styles.trigger, className)} {...props}>
    {children ?? <Select.Value />}
    <Select.Icon asChild>
      <ChevronDownIcon className={styles.chevron} />
    </Select.Icon>
  </Select.Trigger>
);

export const SelectContent: React.FC<React.ComponentProps<typeof Select.Content>> = ({
  className,
  children,
  position = 'popper',
  sideOffset = 4,
  ...props
}) => (
  <Select.Portal>
    <Select.Content
      className={classNames(styles.content, className)}
      position={position}
      sideOffset={sideOffset}
      {...props}
    >
      <Select.Viewport className={styles.viewport}>{children}</Select.Viewport>
    </Select.Content>
  </Select.Portal>
);

export const SelectItem: React.FC<React.ComponentProps<typeof Select.Item>> = ({
  className,
  children,
  ...props
}) => (
  <Select.Item className={classNames(styles.item, className)} {...props}>
    <Select.ItemIndicator className={styles.indicator}>✓</Select.ItemIndicator>
    <Select.ItemText>{children}</Select.ItemText>
  </Select.Item>
);
