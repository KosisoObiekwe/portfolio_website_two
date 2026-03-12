import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionLabel } from "@/components/SectionLabel";

const footerLinks = [
  { label: "About Us", href: "#about" },
  { label: "Project", href: "#portfolio" },
  { label: "Services", href: "#expertise" },
  { label: "Terms & Condition", href: "#" },
];

export function ContactSection() {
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.4, 0, 0.2, 1] as const,
      },
    },
  };

  return (
    <section id="contact" className="py-20 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Contact CTA */}
          <motion.div variants={itemVariants} className="mb-20">
            <SectionLabel number="05" label="Contact Us" />

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-16">
              {/* Main CTA */}
              <div className="lg:col-span-2">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium text-foreground leading-[1.2] flex flex-wrap items-center gap-x-4 gap-y-2">
                  <span>Let's</span>
                  <span className="font-semibold">discuss</span>
                  <span>your</span>
                  <motion.a
                    href="mailto:kxsi@hello.com"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full text-lg font-medium hover:bg-[#16A34A] transition-colors duration-200 group"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span>LET'S TALK</span>
                    <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
                  </motion.a>
                  <span>vision</span>
                  <span>with us</span>
                </h2>
              </div>

              {/* Contact Info */}
              <motion.div variants={itemVariants} className="lg:text-right">
                <address className="not-italic text-sm text-muted-foreground leading-relaxed">
                  456 Oak Avenue,
                  <br />
                  Cityville, MA 56789,
                  <br />
                  United States
                  <br />
                  <a
                    href="tel:+15551234567"
                    className="hover:text-foreground transition-colors"
                  >
                    +1 (555) 123-4567
                  </a>
                  <br />
                  <a
                    href="mailto:kxsi@hello.com"
                    className="hover:text-foreground transition-colors"
                  >
                    kxsi@hello.com
                  </a>
                </address>
              </motion.div>
            </div>
          </motion.div>

          {/* Footer */}
          <motion.footer
            variants={itemVariants}
            className="pt-8 border-t border-border"
          >
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              {/* Logo */}
              <a href="#home" className="flex items-center gap-2 group">
                <img
                  src="/images/favicon.ico"
                  alt="Logo"
                  className="w-8 h-8 object-contain transition-opacity group-hover:opacity-80"
                />
                <span className="text-lg font-semibold tracking-tight">
                  KXSI
                </span>
              </a>

              {/* Footer Links */}
              <nav className="flex flex-wrap items-center justify-center gap-6">
                {footerLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              {/* Copyright */}
              <p className="text-sm text-muted-foreground">
                ©Kxsi 2026. All Rights Reserved
              </p>
            </div>
          </motion.footer>
        </motion.div>
      </div>
    </section>
  );
}
