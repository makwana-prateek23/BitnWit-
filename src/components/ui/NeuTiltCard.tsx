'use client';

import React from 'react';

export interface NeuTiltCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  scale?: number;
  glare?: boolean;
  elevation?: 'raised' | 'raised-sm' | 'raised-lg';
  onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
}

export default function NeuTiltCard({
  children,
  className = '',
  elevation = 'raised',
  onClick,
  style,
  ...props
}: NeuTiltCardProps) {
  const elevationClass = {
    'raised-sm': 'neu-raised-sm',
    raised: 'neu-raised hover:border-navy/25 hover:shadow-neu-raised-lg transition-[border-color,box-shadow] duration-200',
    'raised-lg': 'neu-raised-lg',
  }[elevation];

  return (
    <div
      onClick={onClick}
      style={style}
      className={`rounded-2xl ${elevationClass} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
