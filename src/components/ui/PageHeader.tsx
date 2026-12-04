import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import Container from '@/components/ui/Container';

type PageHeaderProps = {
  title: ReactNode;
  description?: ReactNode;
  /** Optional small label above the title, e.g. a breadcrumb or category. */
  eyebrow?: ReactNode;
  /** Optional actions (buttons, search) rendered under the description. */
  children?: ReactNode;
  className?: string;
};

/** The standard top-of-page header used by every inner page. */
const PageHeader = ({
  title,
  description,
  eyebrow,
  children,
  className,
}: PageHeaderProps) => (
  <header
    className={cn(
      'border-b border-gray-200 bg-gray-50 py-12 md:py-16 dark:border-gray-800 dark:bg-gray-900',
      className,
    )}
  >
    <Container>
      {eyebrow && (
        <p className="mb-3 text-sm font-semibold text-brand-600 dark:text-brand-300">
          {eyebrow}
        </p>
      )}
      <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-gray-900 md:text-4xl lg:text-5xl dark:text-gray-50">
        {title}
      </h1>
      {description && (
        <p className="mt-4 max-w-2xl text-base text-gray-600 md:text-lg dark:text-gray-400">
          {description}
        </p>
      )}
      {children && <div className="mt-6">{children}</div>}
    </Container>
  </header>
);

export default PageHeader;
