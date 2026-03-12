import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SectionLabel } from '@/components/SectionLabel';

export function AboutSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.4, 0, 0.2, 1] as const,
      },
    },
  };

  return (
    <section className="py-20 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16"
        >
          {/* Left Column - Label and Description */}
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <SectionLabel number="01" label="About Us" />
            <p className="mt-6 text-sm text-muted-foreground leading-relaxed">
              We Ardently Strive To Encapsulate Life's Most Precious Moments,
              Weaving A Tapestry Of Artistry And A Hint Of Enchanting Magic,
              With The Timeless Essence Of The Human Experience.
            </p>
          </motion.div>

          {/* Right Column - Main Heading */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-medium text-foreground leading-[1.3]">
              <span className="font-semibold">Photography</span> is driven by a
              deep passion for{' '}
              <span className="font-semibold">capturing life's most</span>{' '}
              <span className="font-semibold">precious moments</span> with
              artistry and a touch of magic
            </h2>

            <motion.a
              href="#portfolio"
              className="inline-flex items-center gap-2 mt-8 px-6 py-3 bg-primary text-primary-foreground rounded-full text-sm font-medium hover:bg-[#16A34A] transition-colors duration-200 group"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>LEARN MORE</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
