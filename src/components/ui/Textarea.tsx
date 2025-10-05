import React, { forwardRef } from 'react';
import clsx from 'clsx';
import { TextareaProps } from '@/types';

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, error, ...props }, ref) => {
    const baseClasses = [
      'w-full',
      'bg-gray-800',
      'text-gray-100',
      'placeholder-gray-500',
      'rounded-2xl',
      'px-4',
      'py-3',
      'min-h-[120px]',
      'resize-none',
      'transition-all',
      'duration-300',
      'focus:outline-none',
      'shadow-[inset_4px_4px_8px_rgba(0,0,0,0.5),inset_-4px_-4px_8px_rgba(255,255,255,0.05)]',
      'focus:shadow-[inset_2px_2px_6px_rgba(0,0,0,0.6),inset_-2px_-2px_6px_rgba(255,255,255,0.08),0_0_12px_rgba(138,43,226,0.4)]',
      'focus:border-purple-500/50',
      'border',
      'border-gray-700/50'
    ];

    const errorClasses = error
      ? [
          'border-red-500/50',
          'focus:shadow-[inset_2px_2px_6px_rgba(0,0,0,0.6),inset_-2px_-2px_6px_rgba(255,255,255,0.08),0_0_12px_rgba(239,68,68,0.4)]'
        ]
      : [];

    const textareaClasses = clsx(baseClasses, errorClasses, className);

    return (
      <div className="space-y-2">
        <textarea
          ref={ref}
          className={textareaClasses}
          {...props}
        />
        {error && (
          <p className="text-red-400 text-sm px-1">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';

export default Textarea;