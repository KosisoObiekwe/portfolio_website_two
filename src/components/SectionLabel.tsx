import { motion } from 'framer-motion';

interface SectionLabelProps {
  number: string;
  label: string;
}

export function SectionLabel({ number, label }: SectionLabelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="flex flex-col gap-1"
    >
      <span className="text-xs text-muted-foreground font-medium tracking-wider">
        ({number})
      </span>
      <span className="text-xs text-muted-foreground font-medium tracking-wider uppercase">
        {label}
      </span>
    </motion.div>
  );
}
