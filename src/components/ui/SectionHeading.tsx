import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type SectionHeadingProps = {
  title: ReactNode;
  description?: ReactNode;
  align?: 'left' | 'center';
  className?: string;
  as?: 'h2' | 'h3';
};

const SectionHeading = ({
  title,
  description,
  align = 'left',
  className,
  as: Tag = 'h2',
}: SectionHeadingProps) => (
  <div
    className={cn(
      'mb-8 md:mb-10',
      align === 'center' && 'mx-auto max-w-2xl text-center',
      className,
    )}
  >
    <Tag className="text-2xl font-bold tracking-tight text-gray-900 md:text-3xl dark:text-gray-100">
      {title}
    </Tag>
    {description && (
      <p className="mt-3 text-base text-gray-600 md:text-lg dark:text-gray-400">
        {description}
      </p>
    )}
  </div>
);

export default SectionHeading;
