import React from 'react';
import clsx from 'clsx';
import { CardProps } from '@/types';

const Card: React.FC<CardProps> = ({ children, className, variant = 'elevated' }) => {
  const baseClasses = [
    'bg-gray-800',
    'backdrop-blur-lg',
    'border',
    'border-white/5',
    'transition-all',
    'duration-300'
  ];

  const variantClasses = {
    elevated: [
      'rounded-3xl',
      'shadow-[8px_8px_16px_rgba(0,0,0,0.5),-8px_-8px_16px_rgba(255,255,255,0.05)]',
      'hover:shadow-[12px_12px_24px_rgba(0,0,0,0.6),-12px_-12px_24px_rgba(255,255,255,0.08)]'
    ],
    inset: [
      'rounded-2xl',
      'shadow-[inset_4px_4px_8px_rgba(0,0,0,0.5),inset_-4px_-4px_8px_rgba(255,255,255,0.05)]'
    ]
  };

  const cardClasses = clsx(
    baseClasses,
    variantClasses[variant],
    className
  );

  return (
    <div className={cardClasses}>
      {children}
    </div>
  );
};

export default Card;