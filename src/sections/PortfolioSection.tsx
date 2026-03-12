import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SectionLabel } from '@/components/SectionLabel';
import { ProjectCard } from '@/components/ProjectCard';

const projects = [
  {
    image: '/images/asset_6.jpg',
    title: 'Majestic Creatures of the African Savanna',
    description:
      "Capturing the Exquisite Patterns and Dynamic Energy of Africa's Most Iconic Big Cat",
    tags: ['Wildlife Portraits', 'Nature', 'Mammals', '#2023'],
  },
  {
    image: '/images/asset_7.jpg',
    title: "A Temple's Serene Silhouette",
    description: 'Traditional Japanese architecture amidst nature',
    tags: [],
  },
  {
    image: '/images/asset_8.jpg',
    title: 'Moments Framed in Portraits',
    description: 'Capturing human emotion in natural settings',
    tags: [],
  },
];

export function PortfolioSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
    <section id="portfolio" className="py-20 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* Header */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 mb-12">
            {/* Left - Label and Title */}
            <motion.div variants={itemVariants}>
              <SectionLabel number="03" label="Our Work" />
              <h2 className="mt-6 text-2xl sm:text-3xl lg:text-4xl font-medium text-foreground leading-[1.3]">
                <span className="font-semibold">Explore</span> the artistry and
                precision behind <span className="font-semibold">our</span>{' '}
                <span className="font-semibold">portfolio</span> of timeless
                photography
              </h2>
            </motion.div>

            {/* Right - Description and CTA */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col justify-end"
            >
              <p className="text-sm text-muted-foreground leading-relaxed max-w-md">
                Embark On A Visual Journey Through Our Cherished Moments Captured
                With Creativity And Precision. Each Image In Our Portfolio
                Reflects Our Dedication To Preserving Life's Beauty And
                Significance.
              </p>
              <motion.a
                href="#portfolio"
                className="inline-flex items-center gap-2 mt-6 px-6 py-3 bg-primary text-primary-foreground rounded-full text-sm font-medium hover:bg-[#16A34A] transition-colors duration-200 group w-fit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>EXPLORE MORE</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </motion.a>
            </motion.div>
          </div>

          {/* Projects Grid */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  ease: [0.4, 0, 0.2, 1] as const,
                }}
              >
                <ProjectCard
                  image={project.image}
                  title={project.title}
                  description={project.description}
                  tags={project.tags}
                />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
