"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";

const stats = [
  { key: "files", value: 1884 },
  { key: "tools", value: 39 },
  { key: "commands", value: 101 },
  { key: "lines", value: 512000 },
  { key: "services", value: 36 },
  { key: "skills", value: 17 },
];

export function Stats() {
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
          className="grid grid-2 md:grid-3 gap-6"
        >
          {stats.map((stat) => (
            <motion.div key={stat.key} variants={itemVariants}>
              <Card className="text-center">
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 1 }}
                  viewport={{ once: true }}
                  className="mb-2"
                >
                  <div className="text-3xl md:text-4xl font-bold text-cyan font-display">
                    {stat.value.toLocaleString()}
                    {stat.key === "lines" && "+"}
                  </div>
                </motion.div>
                <p className="text-sm text-text-secondary">
                  {t(`stats.${stat.key}`)}
                </p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
