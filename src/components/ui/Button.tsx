import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils'; // We'll need a utils file or just inline it if simple. I'll inline for simplicity in this agent flow or create it.
// Simple utility for class merging since we don't have the full lib setup
function classNames(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(' ');
}
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}
export function Button({
  className,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  children,
  ...props
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center rounded-full font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none';
  const variants = {
    primary: 'bg-stone-900 text-white hover:bg-stone-800 focus:ring-stone-900',
    secondary: 'bg-[#FFB6C1] text-stone-900 hover:bg-[#ffc1cb] focus:ring-[#FFB6C1]',
    outline: 'border-2 border-stone-900 text-stone-900 hover:bg-stone-50 focus:ring-stone-900'
  };
  const sizes = {
    sm: 'h-9 px-4 text-sm',
    md: 'h-11 px-8 text-base',
    lg: 'h-14 px-10 text-lg'
  };
  return <motion.button whileHover={{
    scale: 1.02
  }} whileTap={{
    scale: 0.98
  }} className={classNames(baseStyles, variants[variant], sizes[size], fullWidth ? 'w-full' : '', className)} {...props}>
      {children}
    </motion.button>;
}