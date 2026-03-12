import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ProjectCardProps {
  image: string;
  title: string;
  description?: string;
  tags?: string[];
  href?: string;
  className?: string;
}

export function ProjectCard({
  image,
  title,
  description,
  tags,
  href = '#',
  className,
}: ProjectCardProps) {
  return (
    <motion.a
      href={href}
      className={cn(
        'group block rounded-xl overflow-hidden bg-card border border-border hover:border-border-light transition-all duration-300',
        className
      )}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      {/* Image Container */}
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        
        {/* Tags Overlay */}
        {tags && tags.length > 0 && (
          <div className="absolute top-4 left-4 right-4 flex flex-wrap gap-2">
            {tags.map((tag, index) => (
              <span
                key={index}
                className="px-3 py-1 text-xs font-medium bg-black/60 backdrop-blur-sm text-white rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Content Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
          <h3 className="text-lg font-semibold text-white mb-1">{title}</h3>
          {description && (
            <p className="text-sm text-white/70 line-clamp-2 mb-3">
              {description}
            </p>
          )}
          <div className="flex items-center gap-2 text-sm font-medium text-white group-hover:text-primary transition-colors">
            <span>MORE DETAILS</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </div>
        </div>
      </div>
    </motion.a>
  );
}
