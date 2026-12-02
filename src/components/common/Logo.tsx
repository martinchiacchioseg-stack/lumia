import React from 'react';
import { Logo as LogoJsx } from './Logo.jsx';

export interface LogoProps {
  variant?: 'full' | 'mini-brand' | 'mini-lumia' | 'mini-text' | 'icon-only' | 'white' | 'mono';
  background?: 'transparent' | 'white' | 'dark';
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  className?: string;
  alt?: string;
  priority?: boolean;
}

export const Logo: React.FC<LogoProps> = (props) => {
  return <LogoJsx {...props} />;
};

export default Logo;
