import { useState } from 'react';

export function useDebounce<T>(
  value: T,
  delay: number,
  onChange?: (newValue: T) => void,
): { data: T; setData: (newValue: T) => void } {
  const [data, setData] = useState<T>(value);
  const [currentTimeout, setCurrentTimeout] = useState<NodeJS.Timeout | null>(null);

  const onDataChange = (newValue: T) => {
    if (currentTimeout) {
      clearTimeout(currentTimeout);
    }

    const newTimeout = setTimeout(() => {
      if (onChange) {
        onChange(newValue);
      }
      setData(newValue);
    }, delay);
    setCurrentTimeout(newTimeout);
  };

  return { data, setData: onDataChange };
}
