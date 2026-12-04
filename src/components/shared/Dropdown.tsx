import { useId } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface DropdownOption<T = string> {
  value: T;
  label: string;
}

interface DropdownProps<T = string> {
  options: DropdownOption<T>[];
  value: T;
  onChange: (value: T) => void;
  /** Accessible label. Rendered visually hidden. */
  label: string;
  placeholder?: string;
  className?: string;
}

/** A styled native <select>: keyboard, screen reader and mobile friendly. */
export const Dropdown = <T extends string = string>({
  options,
  value,
  onChange,
  label,
  placeholder,
  className,
}: DropdownProps<T>) => {
  const id = useId();

  return (
    <div className={cn('relative', className)}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        className="min-h-11 w-full cursor-pointer appearance-none rounded border border-gray-200 bg-white py-2 pr-10 pl-4 text-sm text-gray-900 transition-colors duration-150 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 dark:hover:bg-gray-600"
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-gray-900 dark:text-gray-100"
        aria-hidden="true"
      />
    </div>
  );
};
