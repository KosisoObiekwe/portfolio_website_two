import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface CategoryTagProps {
  label: string;
  active?: boolean;
  onClick?: () => void;
  className?: string;
}

export function CategoryTag({
  label,
  active = false,
  onClick,
  className,
}: CategoryTagProps) {
  return (
    <motion.button
      onClick={onClick}
      className={cn(
        'px-4 py-1.5 rounded-full text-xs font-medium border transition-all duration-200',
        active
          ? 'border-primary text-primary bg-primary/10'
          : 'border-border text-muted-foreground hover:border-border-light hover:text-foreground hover:bg-secondary',
        className
      )}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {label}
    </motion.button>
  );
}
