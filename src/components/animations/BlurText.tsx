import { useEffect, useState } from 'react';
import { cn } from '@/src/lib/utils';

interface BlurTextProps {
  text: string;
  className?: string;
  delayStepMs?: number;
}

/**
 * React Bits-inspired staggered word reveal using compositor-only filter & opacity.
 */
export function BlurText({ text, className, delayStepMs = 35 }: BlurTextProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const words = text.split(' ');

  return (
    <span className={cn('inline-block', className)}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          style={{ transitionDelay: `${index * delayStepMs}ms` }}
          className={cn(
            'motion-reduce-visible inline-block transition-[opacity,transform,filter] duration-350 ease-[cubic-bezier(0.16,1,0.3,1)]',
            mounted
              ? 'opacity-100 translate-y-0 blur-0'
              : 'opacity-0 translate-y-1.5 blur-[2px]'
          )}
        >
          {word}
          {index < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </span>
  );
}
