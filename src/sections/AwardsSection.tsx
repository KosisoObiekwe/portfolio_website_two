import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionLabel } from "@/components/SectionLabel";
import { cn } from "@/lib/utils";
import { useState } from "react"; // Add this

const awards = [
  {
    year: "2015",
    title: "Sony World Photography Awards",
    image: "/images/asset_9.jpg",
    caption: "A Quiet Afternoon in the Countryside",
    description:
      "As the sun gently descends on the western sky, casting a warm golden glow upon the rolling hills and meadows, the countryside settles into a tranquil serenity.",
  },
  {
    year: "2017",
    title: "Travel Photographer Of The Year",
    image: "/images/asset_9.jpg", // Different image for each award
    caption: "Mountain Peaks at Dawn",
    description:
      "The first light of day breaks over jagged mountain peaks, painting the snow-capped summits in hues of pink and gold.",
  },
  {
    year: "2022",
    title: "Magnum Photography Awards",
    image: "/images/asset_9.jpg",
    caption: "Urban Stories",
    description:
      "A candid moment captured in the bustling streets, where light and shadow dance across the weathered facades of the old city.",
  },
  {
    year: "2023",
    title: "International Photography Awards",
    image: "/images/asset_9.jpg",
    caption: "Ocean Whispers",
    description:
      "Waves crash against ancient cliffs under a stormy sky, capturing the raw power and eternal beauty of the sea.",
  },
];

export function AwardsSection() {
  const [activeIndex, setActiveIndex] = useState(0); // Track which award is hovered

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3, // Wait 300ms before starting
        staggerChildren: 0.15, // Then stagger every 150ms
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] as const },
    },
  };

  const currentAward = awards[activeIndex]; // Get currently hovered award data

  return (
    <section className="py-20 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Header */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 mb-12">
            <motion.div variants={itemVariants}>
              <SectionLabel number="04" label="Awards" />
            </motion.div>

            <motion.div variants={itemVariants}>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-medium text-foreground leading-[1.3]">
                <span className="font-semibold">Award</span> is a pixel that{" "}
                <span className="font-semibold">reflecting</span> our ongoing{" "}
                <span className="font-semibold">dedication</span> to innovation
                and excellence
              </h2>
            </motion.div>
          </div>

          {/* Awards List and Featured Image */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Awards Timeline */}
            <motion.div variants={itemVariants} className="space-y-0">
              {awards.map((award, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.1,
                    ease: [0.4, 0, 0.2, 1] as const,
                  }}
                  onMouseEnter={() => setActiveIndex(index)} // Change on hover
                  className={cn(
                    "group flex items-center justify-between py-4 border-b border-border cursor-pointer",
                    "hover:border-border-light transition-colors duration-200",
                    activeIndex === index && "border-border-light", // Highlight active
                  )}
                >
                  <div className="flex items-center gap-8">
                    <span className="text-sm text-muted-foreground w-12">
                      {award.year}
                    </span>
                    <span
                      className={cn(
                        "text-base transition-colors duration-200",
                        activeIndex === index
                          ? "text-primary"
                          : "text-foreground group-hover:text-primary",
                      )}
                    >
                      {award.title}
                    </span>
                  </div>
                  <motion.div
                    className={cn(
                      "w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-200",
                      activeIndex === index
                        ? "border-primary text-primary"
                        : "border-border text-muted-foreground group-hover:border-primary group-hover:text-primary",
                    )}
                    whileHover={{ scale: 1.1, rotate: 45 }}
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>

            {/* Featured Image - Now Dynamic */}
            <motion.div
              variants={itemVariants}
              className="relative rounded-xl overflow-hidden group"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <motion.img
                  key={currentAward.image} // Triggers animation on change
                  src={currentAward.image}
                  alt={currentAward.caption}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              {/* Caption - Now Dynamic */}
              <motion.div
                key={currentAward.caption}
                className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 via-black/40 to-transparent"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
              >
                <h4 className="text-lg font-semibold text-white">
                  {currentAward.caption}
                </h4>
                <p className="text-sm text-white/70 mt-2 leading-relaxed">
                  {currentAward.description}
                </p>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
