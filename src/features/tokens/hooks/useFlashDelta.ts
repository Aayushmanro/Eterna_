import { useEffect, useRef, useState } from 'react';

export const useFlashDelta = (value: number | undefined) => {
  const prev = useRef<number | undefined>(value);
  const [flashClass, setFlashClass] = useState('');

  useEffect(() => {
    if (value === undefined || prev.current === undefined) {
      prev.current = value;
      return;
    }

    if (value !== prev.current) {
      const direction = value > prev.current ? 'flash-up' : 'flash-down';
      const raf = requestAnimationFrame(() => setFlashClass(direction));
      const timeout = setTimeout(() => setFlashClass(''), 1200);
      prev.current = value;
      return () => {
        cancelAnimationFrame(raf);
        clearTimeout(timeout);
      };
    }

    prev.current = value;
  }, [value]);

  return flashClass;
};
