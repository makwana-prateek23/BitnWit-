'use client';

import React from 'react';

export type NeuButtonVariant = 'default' | 'purple' | 'yellow' | 'maroon' | 'danger' | 'ghost';
export type NeuButtonSize = 'sm' | 'md' | 'lg';

interface NeuButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: NeuButtonVariant;
  size?: NeuButtonSize;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  loading?: boolean;
  active?: boolean;
  className?: string;
  children: React.ReactNode;
}

export default function NeuButton({
  variant = 'default',
  size = 'md',
  icon,
  iconPosition = 'left',
  loading = false,
  active = false,
  className = '',
  children,
  disabled,
  ...props
}: NeuButtonProps) {
  const sizeStyles = {
    sm: 'px-3 py-1.5 text-xs font-medium rounded-md gap-1.5',
    md: 'px-4 py-2.5 text-sm font-semibold rounded-lg gap-2',
    lg: 'px-6 py-3 text-base font-semibold rounded-lg gap-2.5',
  }[size];

  const variantStyles = {
    default: active
      ? 'bg-navy/10 text-navy border border-navy/20'
      : 'bg-white dark:bg-[#010313] text-navy dark:text-cream border border-navy/15 dark:border-cream/15 hover:border-navy/30 hover:bg-navy/5 shadow-sm active:bg-navy/10',
    purple: active
      ? 'bg-[#b30016] text-white shadow-inner'
      : 'bg-[#E5001C] text-white hover:bg-[#c70018] shadow-sm active:bg-[#b30016]',
    yellow: active
      ? 'bg-[#152a47] text-white shadow-inner'
      : 'bg-[#1E3C65] text-white hover:bg-[#152a47] shadow-sm active:bg-[#0f1e33]',
    maroon: active
      ? 'bg-[#152a47] text-white shadow-inner'
      : 'bg-[#1E3C65] text-white hover:bg-[#152a47] shadow-sm active:bg-[#0f1e33]',
    danger: active
      ? 'bg-[#b30016] text-white shadow-inner'
      : 'bg-[#E5001C] text-white hover:bg-[#c70018] shadow-sm active:bg-[#b30016]',
    ghost: active
      ? 'bg-navy/10 text-navy'
      : 'bg-transparent text-navy dark:text-cream hover:bg-navy/5 dark:hover:bg-cream/10 active:bg-navy/10',
  }[variant];

  return (
    <button
      className={`group relative inline-flex items-center justify-center transition-colors duration-150 select-none disabled:opacity-50 disabled:pointer-events-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${sizeStyles} ${variantStyles} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      ) : (
        <>
          {icon && iconPosition === 'left' && (
            <span className="shrink-0">
              {icon}
            </span>
          )}
          <span className="relative z-10">{children}</span>
          {icon && iconPosition === 'right' && (
            <span className="shrink-0">
              {icon}
            </span>
          )}
        </>
      )}
    </button>
  );
}
