import classNames from 'classnames';
import { useRef } from 'react';
import styles from './Input.module.scss';

const interactiveSelector = 'input, button, a, select, textarea, label, [tabindex]';

interface Props extends React.ComponentProps<'input'> {
  leftSlot?: React.ReactNode;
  rightSlot?: React.ReactNode;
}

const Input: React.FC<Props> = ({ leftSlot, rightSlot, className, ...props }: Props) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Pressing the padding or a decorative icon should behave like pressing the input itself.
  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if ((event.target as Element).closest(interactiveSelector)) return;

    event.preventDefault();
    containerRef.current?.querySelector('input')?.focus();
  };

  return (
    <div
      ref={containerRef}
      className={classNames(styles.container, className)}
      onPointerDown={onPointerDown}
    >
      {leftSlot && <div className={styles.slot}>{leftSlot}</div>}
      <input className={styles.input} {...props} />
      {rightSlot && <div className={styles.slot}>{rightSlot}</div>}
    </div>
  );
};

export { Input };
