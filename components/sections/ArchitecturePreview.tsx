"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";

export function ArchitecturePreview() {
  const t = useTranslations();

  const layers = [
    {
      label: t("architecture.layers.entry"),
      desc: t("architecture.layers.entryDesc"),
      width: "w-full",
      color: "border-cyan",
    },
    {
      label: t("architecture.layers.query"),
      desc: t("architecture.layers.queryDesc"),
      width: "w-11/12",
      color: "border-amber",
    },
    {
      label: t("architecture.layers.tool"),
      desc: t("architecture.layers.toolDesc"),
      width: "w-10/12",
      color: "border-green",
    },
    {
      label: t("architecture.layers.ui"),
      desc: t("architecture.layers.uiDesc"),
      width: "w-9/12",
      color: "border-cyan",
    },
  ];

  return (
    <section className="py-20 border-t border-border">
      <div className="container-base max-w-2xl">
        <h2 className="font-display text-3xl font-bold mb-12 text-center">
          {t("architecture.layers.title")}
        </h2>

        <div className="space-y-6">
          {layers.map((layer, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`${layer.width} mx-auto`}
            >
              <div
                className={`bg-card border-2 ${layer.color} border-opacity-30 rounded-lg p-4 transition-all hover:border-opacity-100`}
              >
                <h3 className={`font-bold text-lg ${layer.color.replace("border", "text")} mb-1`}>
                  {layer.label}
                </h3>
                <p className="text-text-secondary text-sm">{layer.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bootstrap flow */}
        <div className="mt-16 pt-12 border-t border-border">
          <h3 className="font-display text-2xl font-bold mb-8 text-center">
            {t("architecture.bootstrap.title")}
          </h3>
          <div className="space-y-3">
            {[
              "bootstrap.step1",
              "bootstrap.step2",
              "bootstrap.step3",
              "bootstrap.step4",
              "bootstrap.step5",
              "bootstrap.step6",
            ].map((step, index) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="flex items-start gap-3"
              >
                <span className="text-cyan font-bold text-sm pt-0.5">
                  {index + 1}.
                </span>
                <span className="text-text-secondary text-sm">
                  {t(`architecture.${step}`)}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
