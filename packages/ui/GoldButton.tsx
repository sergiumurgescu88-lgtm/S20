import React from 'react';

export type GoldButtonVariant = 'primary' | 'outline' | 'ghost';
export type GoldButtonSize = 'sm' | 'md' | 'lg' | 'xl';

export interface GoldButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: GoldButtonVariant;
  size?: GoldButtonSize;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  isLoading?: boolean;
  fullWidth?: boolean;
}

const SIZE_CLASSES: Record<GoldButtonSize, string> = {
  sm: 'h-9 px-4 text-xs gap-1.5',
  md: 'h-11 px-6 text-sm gap-2',
  lg: 'h-12 px-8 text-sm gap-2.5',
  xl: 'h-14 px-10 text-base gap-3',
};

const VARIANT_CLASSES: Record<GoldButtonVariant, string> = {
  primary:
    'bg-gradient-to-br from-[#E4C562] via-[#D4AF37] to-[#B5952F] text-[#0A0A0A] font-semibold shadow-[0_8px_24px_-6px_rgba(212,175,55,0.35)] hover:from-[#ECCF72] hover:via-[#DFBA45] hover:to-[#C09E36] hover:shadow-[0_12px_32px_-6px_rgba(212,175,55,0.48)] active:scale-[0.985] border border-[#E6C766]/40',
  outline:
    'bg-transparent text-[#D4AF37] font-medium border border-[#D4AF37]/50 hover:bg-[#D4AF37]/10 hover:border-[#D4AF37] active:scale-[0.985]',
  ghost:
    'bg-transparent text-[#F5F5F5] font-medium border border-transparent hover:bg-[#141414] hover:border-[#2A2A2A] active:scale-[0.985]',
};

export const GoldButton = React.forwardRef<HTMLButtonElement, GoldButtonProps>(
  (
    {
      children,
      variant = 'primary',
      size = 'md',
      icon,
      iconPosition = 'right',
      isLoading = false,
      fullWidth = false,
      className = '',
      disabled,
      type = 'button',
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || isLoading;

    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        className={[
          'inline-flex items-center justify-center rounded-lg whitespace-nowrap shrink-0 cursor-pointer',
          'transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]',
          'disabled:opacity-50 disabled:pointer-events-none',
          SIZE_CLASSES[size],
          VARIANT_CLASSES[variant],
          fullWidth ? 'w-full' : '',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        {...props}
      >
        {isLoading ? (
          <span
            aria-hidden="true"
            className="h-4 w-4 rounded-full border-2 border-current border-t-transparent animate-spin"
          />
        ) : (
          icon && iconPosition === 'left' && <span className="shrink-0">{icon}</span>
        )}
        <span className="truncate">{children}</span>
        {!isLoading && icon && iconPosition === 'right' && (
          <span className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
            {icon}
          </span>
        )}
      </button>
    );
  }
);

GoldButton.displayName = 'GoldButton';
