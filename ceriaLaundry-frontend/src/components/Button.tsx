import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
}

/** Tombol standar aplikasi dengan varian primary atau secondary. */
export function Button({
  children,
  variant = 'primary',
  type = 'button',
  className = '',
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`btn ${variant} ${className}`.trim()}
      {...rest}
    >
      {children}
    </button>
  );
}
