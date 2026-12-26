import classNames from 'classnames';
import { Popover } from 'radix-ui';
import styles from './Popover.module.scss';

export const PopoverRoot = Popover.Root;
export const PopoverTrigger = Popover.Trigger;
export const PopoverClose = Popover.Close;

export const PopoverContent: React.FC<React.ComponentProps<typeof Popover.Content>> = ({
  className,
  sideOffset = 8,
  collisionPadding = 8,
  ...props
}) => (
  <Popover.Portal>
    <Popover.Content
      className={classNames(styles.content, className)}
      sideOffset={sideOffset}
      collisionPadding={collisionPadding}
      {...props}
    />
  </Popover.Portal>
);
