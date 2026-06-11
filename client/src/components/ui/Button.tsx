import { ButtonHTMLAttributes } from 'react';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'ghost';
};

export default function Button({ variant = 'primary', className = '', ...props }: ButtonProps) {
  return <button className={`btn ${variant === 'primary' ? 'btn-primary' : 'btn-ghost'} ${className}`} {...props} />;
}
