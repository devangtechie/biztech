'use client';

import React from 'react';
import { BrandLogo } from '@/components/brand-logo';

export interface LogoProps {
  className?: string;
  iconOnly?: boolean;
  height?: number;
  width?: number;
  variant?: 'horizontal' | 'stacked' | 'icon';
  priority?: boolean;
}

export function Logo({
  className = '',
  iconOnly = false,
  height = 36,
}: LogoProps) {
  return (
    <div className={className}>
      <BrandLogo size="md" showTagline={!iconOnly} />
    </div>
  );
}
