import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import Container from '@/components/ui/Container';

type SectionProps = {
  children: ReactNode;
  id?: string;
  className?: string;
  containerClassName?: string;
  /** `muted` gives the alternating light-gray band. */
  tone?: 'default' | 'muted';
};

const Section = ({
  children,
  id,
  className,
  containerClassName,
  tone = 'default',
}: SectionProps) => (
  <section
    id={id}
    className={cn(
      'py-12 md:py-16 lg:py-20',
      tone === 'muted' && 'bg-gray-50 dark:bg-gray-800/40',
      className,
    )}
  >
    <Container className={containerClassName}>{children}</Container>
  </section>
);

export default Section;
