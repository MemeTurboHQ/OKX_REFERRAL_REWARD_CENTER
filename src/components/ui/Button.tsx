import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';
import { ButtonProps } from '@/types';

const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  icon,
  className,
  onClick,
  ...props
}) => {
  const baseClasses = [
    'relative',
    'font-semibold',
    'transition-all',
    'duration-300',
    'ease-out',
    'focus:outline-none',
    'focus:ring-2',
    'focus:ring-purple-500/50',
    'active:scale-95',
    'disabled:cursor-not-allowed',
    'disabled:opacity-50',
    'flex',
    'items-center',
    'justify-center',
    'gap-2'
  ];

  const variantClasses = {
    primary: [
      'bg-gradient-to-br',
      'from-purple-600',
      'to-blue-600',
      'text-white',
      'shadow-[8px_8px_16px_rgba(0,0,0,0.4),-8px_-8px_16px_rgba(255,255,255,0.08)]',
      'hover:shadow-[4px_4px_12px_rgba(138,43,226,0.4),-4px_-4px_12px_rgba(255,255,255,0.1)]',
      'hover:scale-105',
      'active:shadow-[inset_2px_2px_4px_rgba(0,0,0,0.5)]',
      'active:bg-gradient-to-br',
      'active:from-blue-600',
      'active:to-purple-600'
    ],
    secondary: [
      'bg-gray-800',
      'text-gray-300',
      'shadow-[4px_4px_8px_rgba(0,0,0,0.5),-4px_-4px_8px_rgba(255,255,255,0.05)]',
      'hover:bg-gray-700',
      'hover:text-white',
      'hover:shadow-[2px_2px_6px_rgba(0,0,0,0.6),-2px_-2px_6px_rgba(255,255,255,0.08)]',
      'active:shadow-[inset_1px_1px_3px_rgba(0,0,0,0.5)]'
    ],
    ghost: [
      'bg-transparent',
      'text-gray-400',
      'border',
      'border-gray-700',
      'hover:bg-gray-800/50',
      'hover:text-gray-200',
      'hover:border-gray-600'
    ]
  };

  const sizeClasses = {
    sm: ['px-3', 'py-2', 'text-sm', 'rounded-lg'],
    md: ['px-6', 'py-3', 'text-base', 'rounded-xl'],
    lg: ['px-8', 'py-4', 'text-lg', 'rounded-2xl']
  };

  const buttonClasses = clsx(
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    className
  );

  return (
    <motion.button
      className={buttonClasses}
      onClick={onClick}
      disabled={disabled || loading}
      whileHover={{ scale: disabled || loading ? 1 : 1.02 }}
      whileTap={{ scale: disabled || loading ? 1 : 0.98 }}
      {...props}
    >
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        </div>
      )}
      <div className={clsx('flex items-center gap-2', loading && 'opacity-0')}>
        {icon && <span className="flex-shrink-0">{icon}</span>}
        {children}
      </div>
    </motion.button>
  );
};

export default Button;