"use client";

import { useTranslations } from "next-intl";
import Link from "next/link";
import { motion } from "framer-motion";

interface HeroProps {
  locale: string;
}

export function Hero({ locale }: HeroProps) {
  const t = useTranslations();
  const baseUrl = locale === "en" ? "" : `/${locale}`;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center py-20 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-96 h-96 bg-cyan opacity-5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-80 h-80 bg-amber opacity-5 rounded-full blur-3xl"></div>
      </div>

      <div className="container-base relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-4xl mx-auto"
        >
          {/* Subtitle badge */}
          <motion.div variants={itemVariants} className="mb-6">
            <span className="badge">Claude Code v2.1.88</span>
          </motion.div>

          {/* Main title */}
          <motion.h1
            variants={itemVariants}
            className="font-display text-5xl md:text-6xl font-bold mb-6 leading-tight"
          >
            <span className="gradient-cyan-white bg-clip-text text-transparent">
              {t("hero.mainTitle")}
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-text-secondary mb-12 leading-relaxed"
          >
            {t("hero.subtitle")}
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href={`${baseUrl}/architecture/`}
              className="btn-primary inline-block"
            >
              {t("hero.cta1")}
            </Link>
            <Link
              href={`${baseUrl}/tools/`}
              className="btn-secondary inline-block"
            >
              {t("hero.cta2")}
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan to-transparent opacity-30"></div>
    </section>
  );
}
