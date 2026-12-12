import React, { useId, useState } from 'react';
import { AlertCircle } from 'lucide-react';

export interface StudioInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label: string;
  error?: string;
  hint?: string;
  leftIcon?: React.ReactNode;
}

export const StudioInput = React.forwardRef<HTMLInputElement, StudioInputProps>(
  (
    {
      label,
      error,
      hint,
      leftIcon,
      id,
      value,
      defaultValue,
      onFocus,
      onBlur,
      onChange,
      className = '',
      required,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const inputId = id || generatedId;
    const errorId = `${inputId}-error`;
    const hintId = `${inputId}-hint`;

    const [isFocused, setIsFocused] = useState(false);
    const [uncontrolledHasValue, setUncontrolledHasValue] = useState(
      Boolean(defaultValue && String(defaultValue).length > 0)
    );

    const hasValue =
      value !== undefined ? String(value).length > 0 : uncontrolledHasValue;
    const isFloating = isFocused || hasValue;

    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(true);
      onFocus?.(e);
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(false);
      onBlur?.(e);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (value === undefined) {
        setUncontrolledHasValue(e.target.value.length > 0);
      }
      onChange?.(e);
    };

    return (
      <div className={`w-full ${className}`}>
        <div className="relative">
          {leftIcon && (
            <span
              aria-hidden="true"
              className={[
                'pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 transition-colors duration-200',
                error
                  ? 'text-[#EF4444]'
                  : isFocused
                    ? 'text-[#D4AF37]'
                    : 'text-[#A3A3A3]',
              ].join(' ')}
            >
              {leftIcon}
            </span>
          )}

          <input
            ref={ref}
            id={inputId}
            value={value}
            defaultValue={defaultValue}
            required={required}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : hint ? hintId : undefined}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onChange={handleChange}
            placeholder=" "
            className={[
              'peer w-full h-14 rounded-lg bg-[#0F0F0F] text-[#F5F5F5] text-sm',
              'border transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]',
              'pt-5 pb-1.5',
              leftIcon ? 'pl-11 pr-4' : 'px-4',
              'focus:outline-none',
              error
                ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-2 focus:ring-[#EF4444]/25'
                : 'border-[#2A2A2A] hover:border-[#3A3A3A] focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/25',
              'disabled:opacity-50 disabled:cursor-not-allowed',
            ].join(' ')}
            {...props}
          />

          <label
            htmlFor={inputId}
            className={[
              'pointer-events-none absolute transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] origin-left select-none',
              leftIcon ? 'left-11' : 'left-4',
              isFloating
                ? 'top-2 text-[11px] font-medium tracking-wide'
                : 'top-1/2 -translate-y-1/2 text-sm font-normal',
              error
                ? 'text-[#EF4444]'
                : isFocused
                  ? 'text-[#D4AF37]'
                  : 'text-[#A3A3A3]',
            ].join(' ')}
          >
            {label}
            {required && (
              <span aria-hidden="true" className="ml-0.5 text-[#D4AF37]">
                *
              </span>
            )}
          </label>
        </div>

        {error && (
          <p
            id={errorId}
            role="alert"
            className="mt-1.5 flex items-center gap-1.5 text-xs text-[#EF4444]"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </p>
        )}

        {!error && hint && (
          <p id={hintId} className="mt-1.5 text-xs text-[#A3A3A3]">
            {hint}
          </p>
        )}
      </div>
    );
  }
);

StudioInput.displayName = 'StudioInput';
