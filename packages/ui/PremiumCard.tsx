import React from 'react';

export type PremiumCardPadding = 'none' | 'sm' | 'md' | 'lg';

export interface PremiumCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  padding?: PremiumCardPadding;
  interactive?: boolean;
  elevated?: boolean;
}

const PADDING_CLASSES: Record<PremiumCardPadding, string> = {
  none: 'p-0',
  sm: 'p-5',
  md: 'p-6 sm:p-8',
  lg: 'p-8 sm:p-10',
};

export const PremiumCard = React.forwardRef<HTMLDivElement, PremiumCardProps>(
  (
    {
      children,
      padding = 'md',
      interactive = false,
      elevated = false,
      className = '',
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={[
          'relative rounded-xl bg-[#141414]/95 border border-[#2A2A2A] backdrop-blur-md',
          'shadow-[0_12px_36px_-16px_rgba(0,0,0,0.85)]',
          'transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]',
          elevated ? 'bg-[#171717]/95' : '',
          interactive
            ? 'hover:border-[#D4AF37]/45 focus-within:border-[#D4AF37]/60'
            : '',
          PADDING_CLASSES[padding],
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        {...props}
      >
        {children}
      </div>
    );
  }
);

PremiumCard.displayName = 'PremiumCard';
