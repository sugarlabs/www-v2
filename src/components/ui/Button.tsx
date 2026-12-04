import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  buttonClasses,
  type ButtonSize,
  type ButtonVariant,
} from '@/components/ui/styles';

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
};

export const Button = ({
  variant,
  size,
  className,
  type = 'button',
  ...rest
}: CommonProps & ComponentPropsWithoutRef<'button'>) => (
  <button
    type={type}
    className={buttonClasses(variant, size, className)}
    {...rest}
  />
);

/**
 * Internal paths (starting with "/") use the router; anything else is a
 * normal anchor opened in a new tab.
 */
export const ButtonLink = ({
  href,
  variant,
  size,
  className,
  children,
}: CommonProps & { href: string }) => {
  const classes = buttonClasses(variant, size, className);
  if (href.startsWith('/')) {
    return (
      <Link to={href} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={classes}
    >
      {children}
    </a>
  );
};
