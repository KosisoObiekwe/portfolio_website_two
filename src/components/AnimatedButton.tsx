import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AnimatedButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  href?: string;
  onClick?: () => void;
  className?: string;
  showArrow?: boolean;
}

export function AnimatedButton({
  children,
  variant = 'primary',
  href,
  onClick,
  className,
  showArrow = true,
}: AnimatedButtonProps) {
  const baseStyles =
    'inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium text-sm transition-all duration-200 group';

  const variants = {
    primary:
      'bg-primary text-primary-foreground hover:bg-[#16A34A] hover:scale-[1.02]',
    secondary:
      'bg-transparent border border-border text-foreground hover:border-border-light hover:bg-secondary',
    ghost: 'bg-transparent text-foreground hover:text-primary',
  };

  const Component = href ? motion.a : motion.button;

  return (
    <Component
      href={href}
      onClick={onClick}
      className={cn(baseStyles, variants[variant], className)}
      whileTap={{ scale: 0.98 }}
    >
      {children}
      {showArrow && (
        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
      )}
    </Component>
  );
}
