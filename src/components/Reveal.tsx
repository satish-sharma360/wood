import type { CSSProperties, ReactNode } from 'react';
import { useReveal } from '../hooks/useReveal';

export interface RevealProps {
  as?: keyof JSX.IntrinsicElements;
  variant?: 'up' | 'left' | 'right' | 'scale';
  delay?: 0 | 1 | 2 | 3 | 4;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  [key: string]: any;
}

export default function Reveal({
  as = 'div',
  variant = 'up',
  delay = 0,
  className = '',
  children,
  ...rest
}: RevealProps) {
  const Tag = as as any;
  const ref = useReveal<HTMLElement>();
  return (
    <Tag
      ref={ref}
      className={`cs-reveal ${className}`}
      data-variant={variant}
      data-delay={delay || undefined}
      {...rest}
    >
      {children}
    </Tag>
  );
}
