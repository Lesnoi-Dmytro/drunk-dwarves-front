import ChevronRightIcon from '@/assets/icons/chevron-right.svg?react';
import classNames from 'classnames';
import { DropdownMenu } from 'radix-ui';
import styles from './DropdownMenu.module.scss';

export const DropdownMenuRoot = DropdownMenu.Root;
export const DropdownMenuTrigger = DropdownMenu.Trigger;
export const DropdownMenuGroup = DropdownMenu.Group;
export const DropdownMenuRadioGroup = DropdownMenu.RadioGroup;
export const DropdownMenuSub = DropdownMenu.Sub;

export const DropdownMenuContent: React.FC<React.ComponentProps<typeof DropdownMenu.Content>> = ({
  className,
  sideOffset = 4,
  collisionPadding = 8,
  ...props
}) => (
  <DropdownMenu.Portal>
    <DropdownMenu.Content
      className={classNames(styles.content, className)}
      sideOffset={sideOffset}
      collisionPadding={collisionPadding}
      {...props}
    />
  </DropdownMenu.Portal>
);

export const DropdownMenuSubContent: React.FC<
  React.ComponentProps<typeof DropdownMenu.SubContent>
> = ({ className, ...props }) => (
  <DropdownMenu.Portal>
    <DropdownMenu.SubContent className={classNames(styles.content, className)} {...props} />
  </DropdownMenu.Portal>
);

export const DropdownMenuLabel: React.FC<React.ComponentProps<typeof DropdownMenu.Label>> = ({
  className,
  ...props
}) => <DropdownMenu.Label className={classNames(styles.label, className)} {...props} />;

export const DropdownMenuItem: React.FC<React.ComponentProps<typeof DropdownMenu.Item>> = ({
  className,
  ...props
}) => <DropdownMenu.Item className={classNames(styles.item, className)} {...props} />;

export const DropdownMenuIcon: React.FC<React.ComponentProps<'span'>> = ({
  className,
  ...props
}) => <span aria-hidden className={classNames(styles.icon, className)} {...props} />;

export const DropdownMenuRadioItem: React.FC<
  React.ComponentProps<typeof DropdownMenu.RadioItem>
> = ({ className, children, ...props }) => (
  <DropdownMenu.RadioItem
    className={classNames(styles.item, styles.selectableItem, className)}
    {...props}
  >
    <DropdownMenu.ItemIndicator className={styles.indicator}>●</DropdownMenu.ItemIndicator>
    {children}
  </DropdownMenu.RadioItem>
);

export const DropdownMenuCheckboxItem: React.FC<
  React.ComponentProps<typeof DropdownMenu.CheckboxItem>
> = ({ className, children, ...props }) => (
  <DropdownMenu.CheckboxItem
    className={classNames(styles.item, styles.selectableItem, className)}
    {...props}
  >
    <DropdownMenu.ItemIndicator className={styles.indicator}>✓</DropdownMenu.ItemIndicator>
    {children}
  </DropdownMenu.CheckboxItem>
);

export const DropdownMenuSubTrigger: React.FC<
  React.ComponentProps<typeof DropdownMenu.SubTrigger>
> = ({ className, children, ...props }) => (
  <DropdownMenu.SubTrigger className={classNames(styles.item, className)} {...props}>
    {children}
    <ChevronRightIcon className={styles.chevron} />
  </DropdownMenu.SubTrigger>
);

export const DropdownMenuSeparator: React.FC<
  React.ComponentProps<typeof DropdownMenu.Separator>
> = ({ className, ...props }) => (
  <DropdownMenu.Separator className={classNames(styles.separator, className)} {...props} />
);
