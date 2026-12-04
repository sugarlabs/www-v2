import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type ContainerProps = {
  children: ReactNode;
  className?: string;
  /** `prose` is the narrow reading width used for articles. */
  size?: 'default' | 'prose';
};

const Container = ({
  children,
  className,
  size = 'default',
}: ContainerProps) => (
  <div
    className={cn(
      'mx-auto w-full px-4 sm:px-6 lg:px-8',
      size === 'prose' ? 'max-w-3xl' : 'max-w-7xl',
      className,
    )}
  >
    {children}
  </div>
);

export default Container;
