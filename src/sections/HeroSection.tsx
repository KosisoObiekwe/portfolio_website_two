import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react"; // Add useState
import { CategoryTag } from "@/components/CategoryTag";

const categories = [
  "Landscape",
  "Wildlife",
  "Architectural",
  "Travel",
  "Portrait",
];

// Hero images for each category
const heroImages: Record<string, string> = {
  Landscape: "/images/asset_1.jpg",
  Wildlife: "/images/asset_2.jpg", // Add your wildlife hero image
  Architectural: "/images/asset_3.jpg", // Add your architectural hero image
  Travel: "/images/asset_4.jpg", // Add your travel hero image
  Portrait: "/images/asset_5.jpg", // Add your portrait hero image
};

const floatingCards = [
  {
    image: "/images/asset_2.jpg",
    title: "Lonely Life at the Baltimore",
    subtitle: "Shoot with Sony a6400",
  },
  {
    image: "/images/asset_3.jpg",
    title: "A Style of Seas",
    subtitle: "Shoot with Sony a6400",
  },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState("Landscape"); // Track active category

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.4, 0, 0.2, 1] as const,
      },
    },
  };

  // Get current hero image based on category
  const currentHeroImage = heroImages[activeCategory] || heroImages.Landscape;

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background Image with Parallax - NOW DYNAMIC */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y: backgroundY }}
        key={activeCategory} // Forces re-render/animation on change
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
      >
        <img
          src={currentHeroImage}
          alt={`${activeCategory} background`}
          className="w-full h-[130%] object-cover"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/60" />
      </motion.div>

      {/* Content */}
      <motion.div
        className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 pt-[72px]"
        style={{ opacity: contentOpacity }}
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="py-16 lg:py-24"
        >
          {/* Main Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-white max-w-2xl leading-[1.1] tracking-tight"
          >
            Capturing beautiful moment inside lens and shutterspeed
          </motion.h1>

          {/* Bottom Section */}
          <div className="mt-12 lg:mt-20 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            {/* Category Tags - NOW CLICKABLE */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-2"
            >
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className="cursor-pointer"
                >
                  <CategoryTag
                    label={category}
                    className={`border-white/30 transition-all duration-300 ${
                      activeCategory === category
                        ? "bg-white text-black border-white" // Active state
                        : "text-white/80 hover:bg-white/10 hover:text-white hover:border-white/50"
                    }`}
                  />
                </button>
              ))}
            </motion.div>

            {/* Floating Cards */}
            <motion.div variants={itemVariants} className="flex gap-4">
              {floatingCards.map((card, index) => (
                <motion.div
                  key={index}
                  className="group relative w-40 sm:w-48 bg-black/40 backdrop-blur-sm rounded-lg overflow-hidden border border-white/10 hover:border-white/30 transition-all duration-300"
                  animate={{
                    y: [0, -8, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.5,
                  }}
                >
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-3">
                    <p className="text-xs text-white font-medium line-clamp-1">
                      {card.title}
                    </p>
                    <p className="text-[10px] text-white/60 mt-0.5">
                      {card.subtitle}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.5 }}
      >
        <motion.div
          className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2"
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <motion.div className="w-1.5 h-1.5 bg-white/60 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
