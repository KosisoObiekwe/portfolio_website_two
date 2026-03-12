import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { SectionLabel } from "@/components/SectionLabel";
import { cn } from "@/lib/utils";

const categories = [
  "Landscape",
  "Wildlife",
  "Architectural",
  "Travel",
  "Portrait",
];

const categoryImages = {
  Landscape: [
    {
      src: "/images/asset_4.jpg",
      title: "Chasing Clouds at Mont Blanc's Pinnacle",
      subtitle: "Mont Blanc, France",
    },
    {
      src: "/images/asset_7.jpg",
      title: "Golden Hour in the Alps",
      subtitle: "Swiss Alps, Switzerland",
    },
    {
      src: "/images/asset_7.jpg",
      title: "Golden Hour in the Alps",
      subtitle: "Swiss Alps, Switzerland",
    },
    {
      src: "/images/asset_4.jpg",
      title: "Chasing Clouds at Mont Blanc's Pinnacle",
      subtitle: "Mont Blanc, France",
    },
  ],
  Wildlife: [
    {
      src: "/images/asset_8.jpg",
      title: "Majestic Lion at Dawn",
      subtitle: "Serengeti, Tanzania",
    },
    {
      src: "/images/asset_9.jpg",
      title: "Eagle in Flight",
      subtitle: "Patagonia, Argentina",
    },
    {
      src: "/images/asset_9.jpg",
      title: "Eagle in Flight",
      subtitle: "Patagonia, Argentina",
    },
    {
      src: "/images/asset_8.jpg",
      title: "Majestic Lion at Dawn",
      subtitle: "Serengeti, Tanzania",
    },
  ],
  Architectural: [
    {
      src: "/images/asset_10.jpg",
      title: "Gothic Cathedral Spires",
      subtitle: "Cologne, Germany",
    },
    {
      src: "/images/asset_9.jpg",
      title: "Eagle in Flight",
      subtitle: "Patagonia, Argentina",
    },
  ],
  Travel: [
    {
      src: "/images/asset_11.jpg",
      title: "Venice Canals at Sunset",
      subtitle: "Venice, Italy",
    },
    {
      src: "/images/asset_9.jpg",
      title: "Eagle in Flight",
      subtitle: "Patagonia, Argentina",
    },
  ],
  Portrait: [
    {
      src: "/images/asset_9.jpg",
      title: "Eagle in Flight",
      subtitle: "Patagonia, Argentina",
    },
    {
      src: "/images/asset_12.jpg",
      title: "Eyes of the Sahara",
      subtitle: "Morocco",
    },
  ],
};

export function ExpertiseSection() {
  const [activeCategory, setActiveCategory] = useState("Landscape");
  const [currentSlide, setCurrentSlide] = useState(0);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Get images for current category
  const currentImages =
    categoryImages[activeCategory as keyof typeof categoryImages] || [];

  const nextSlide = () => {
    const newIndex = (currentSlide + 1) % currentImages.length;
    setCurrentSlide(newIndex);
    slideRefs.current[newIndex]?.scrollIntoView({
      behavior: "smooth",
      inline: "start",
      block: "nearest",
    });
  };

  const prevSlide = () => {
    const newIndex =
      (currentSlide - 1 + currentImages.length) % currentImages.length;
    setCurrentSlide(newIndex);
    slideRefs.current[newIndex]?.scrollIntoView({
      behavior: "smooth",
      inline: "start",
      block: "nearest",
    });
  };

  // Reset slide when category changes
  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setCurrentSlide(0);
    // Scroll to first slide
    setTimeout(() => {
      slideRefs.current[0]?.scrollIntoView({
        behavior: "smooth",
        inline: "start",
        block: "nearest",
      });
    }, 0);
  };

  // Update current slide when user manually scrolls
  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const container = e.currentTarget;
    const slideWidth = container.children[0]?.clientWidth || 0;
    const gap = 16;
    const newIndex = Math.round(container.scrollLeft / (slideWidth + gap));
    if (
      newIndex !== currentSlide &&
      newIndex >= 0 &&
      newIndex < currentImages.length
    ) {
      setCurrentSlide(newIndex);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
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

  return (
    <section id="expertise" className="py-20 lg:py-32 bg-background">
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
              <SectionLabel number="02" label="Our Expertise" />
              <h2 className="mt-6 text-2xl sm:text-3xl lg:text-4xl font-medium text-foreground leading-[1.3]">
                When moments captured every dreams crafted into beautiful
                reality
              </h2>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="flex flex-col items-start lg:items-end justify-end"
            >
              <div className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => handleCategoryChange(category)}
                    className={cn(
                      "block text-sm transition-colors duration-200",
                      activeCategory === category
                        ? "text-foreground font-medium"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Carousel */}
          <motion.div variants={itemVariants} className="relative">
            <div
              onScroll={handleScroll}
              className="flex gap-4 overflow-x-auto hide-scrollbar snap-x snap-mandatory scroll-smooth"
            >
              {currentImages.map((image, index) => (
                <motion.div
                  key={image.src}
                  ref={(el) => {
                    slideRefs.current[index] = el;
                  }}
                  className="relative flex-shrink-0 w-full sm:w-[calc(70%-8px)] lg:w-[calc(60%-8px)] aspect-[16/10] rounded-xl overflow-hidden snap-start group"
                  whileHover={{ scale: 1.01 }}
                  transition={{ duration: 0.3 }}
                >
                  <img
                    src={image.src}
                    alt={image.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="text-lg font-semibold text-white">
                      {image.title}
                    </h3>
                    <p className="text-sm text-white/70 mt-1">
                      {image.subtitle}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Navigation */}
            <div className="flex items-center gap-4 mt-6">
              <div className="flex gap-2">
                <button
                  onClick={prevSlide}
                  className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-secondary hover:border-border-light transition-all duration-200"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextSlide}
                  className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-secondary hover:border-border-light transition-all duration-200"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
              <a
                href="#portfolio"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group"
              >
                <span>See all</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
