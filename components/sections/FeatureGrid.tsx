"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import {
  Zap,
  Shield,
  Bot,
  Plug,
  FolderOpen,
  Gauge,
} from "lucide-react";

const features = [
  {
    icon: Zap,
    titleKey: "features.toolSystem.title",
    descKey: "features.toolSystem.description",
  },
  {
    icon: Shield,
    titleKey: "features.security.title",
    descKey: "features.security.description",
  },
  {
    icon: Bot,
    titleKey: "features.multiAgent.title",
    descKey: "features.multiAgent.description",
  },
  {
    icon: Plug,
    titleKey: "features.mcp.title",
    descKey: "features.mcp.description",
  },
  {
    icon: FolderOpen,
    titleKey: "features.bridge.title",
    descKey: "features.bridge.description",
  },
  {
    icon: Gauge,
    titleKey: "features.performance.title",
    descKey: "features.performance.description",
  },
];

export function FeatureGrid() {
  const t = useTranslations();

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
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section className="py-20 border-t border-border">
      <div className="container-base">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-1 md:grid-3 gap-6"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div key={index} variants={itemVariants}>
                <Card>
                  <Icon className="w-10 h-10 text-cyan mb-4" />
                  <h3 className="font-display font-bold text-lg mb-3 text-text-primary">
                    {t(feature.titleKey)}
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    {t(feature.descKey)}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
